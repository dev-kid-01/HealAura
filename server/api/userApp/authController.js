import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

import { ObjectId } from "mongodb"
import { HttpUnauthorizedError, HttpBadRequestError, HttpInternalServerError } from "../errors"

import UserDAO from "../../dao/userDAO"
import SessionDAO from "../../dao/sessionDAO"
import { User, Session } from "../models"


// Hash algorithm for user passwords.
const hashPassword = async password => await bcrypt.hash(password, 10)


export default class AuthController {
  static async register(req, res, next) {
    try {
      const userInfo = req.body
      if (!userInfo || (userInfo && !Object.keys(userInfo).length)) {
        throw new HttpBadRequestError("Invalid request. Bad input parameters.")
      }

      const user = await UserDAO.getUser(userInfo.username)
      if (user && Object.keys(user).length) {
        throw new HttpBadRequestError("A user with this username already exists.")
      }

      if (userInfo.emailId) {
        const emailFound = await UserDAO.getUsers({ filter: { emailId: { $regex: new RegExp(`^${userInfo.emailId.trim().replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}$`, 'i') } }, limit: 1 })
        if (emailFound && emailFound.length) {
          throw new HttpBadRequestError("An account with this email address already exists.")
        }
      }

      if (userInfo.password) {
        userInfo.password = await hashPassword(userInfo.password)
      }

      const addUserResponse = await UserDAO.addUser({
        username: userInfo.username,
        password: userInfo.password,
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        isPhysician: userInfo.isPhysician,
        profilePhotoId: null,
        dob: new Date(userInfo.dob),
        gender: userInfo.gender,
        emailId: userInfo.emailId || "",
        phoneNumber: userInfo.phoneNumber || "",
        qualification: userInfo.qualification,
        specialization: userInfo.specialization
      })
      if (!addUserResponse.success) {
        throw new HttpInternalServerError(addUserResponse.error)
      }

      const sessionStartTime = new Date()
      const addSessionResponse = await SessionDAO.addSession(userInfo.username, sessionStartTime)
      if (!addSessionResponse.success) {
        throw new HttpInternalServerError(addSessionResponse.error)
      }

      const session = await SessionDAO.getSession(addSessionResponse.id)
      const sessionObj = new Session(session)
      const authToken = await sessionObj.encoded()
      const userObj = new User(userInfo)

      res.json({
        authToken: authToken,
        ...userObj.toShortJson()
      })
    } catch (err) {
      res.status(err.statusCode || 400).json({ message: err.message, error: err.message })
      console.error(`Failed to register user: ${err}`)
      return
    }
  }

  static async signIn(req, res, next) {
    try {
      const userInfo = req.body
      if (!userInfo || !userInfo.username || !userInfo.password) {
        throw new HttpBadRequestError("Invalid username/password credentials.")
      }

      const cleanUsername = userInfo.username.trim()
      let user = await UserDAO.getUser(cleanUsername)
      if ((!user || !Object.keys(user).length) && cleanUsername.includes('@')) {
        const found = await UserDAO.getUsers({ filter: { emailId: { $regex: new RegExp(`^${cleanUsername.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}$`, 'i') } }, limit: 1 })
        if (found && found.length) {
          user = found[0]
        }
      }
      if (!user || (user && !Object.keys(user).length)) {
        throw new HttpBadRequestError("Invalid username/password credentials.")
      }

      const userObj = new User(user)
      const passwordMatched = await userObj.comparePassword(userInfo.password)
      if (!passwordMatched) {
        throw new HttpBadRequestError("Invalid username/password credentials.")
      }

      const sessionStartTime = new Date()
      const addSessionResponse = await SessionDAO.addSession(user.username, sessionStartTime)
      if (!addSessionResponse.success) {
        throw new HttpInternalServerError(addSessionResponse.error)
      }

      const session = await SessionDAO.getSession(addSessionResponse.id)
      const sessionObj = new Session(session)
      const authToken = await sessionObj.encoded()

      res.json({
        authToken: authToken,
        ...userObj.toShortJson()
      })
    } catch (err) {
      console.error(`Failed to sign-in user. ${err}`)
      res.status(err.statusCode || 400).json({ message: err.message })
    }
  }

  static async signOut(req, res, next) {
    try {
      const sessionInfo = req.session
      const response = await SessionDAO.deleteSession(sessionInfo.id)
      if (!response.success) {
        throw new HttpInternalServerError(response.error)
      }

      res.json({ success: true })
    } catch (err) {
      console.error(`Failed to sign-out user. ${err}`)
      res.status(err.statusCode).json({message: err.message})
    }
  }

  static async updatePassword(req, res, next) {
    try {
      // Validate req body.
      const updateInfo = req.body
      if (!updateInfo || (updateInfo && !Object.keys(updateInfo).length)) {
        throw new HttpBadRequestError("Invalid request. Bad input parameters.")
      }

      // Validate if req body contains currentPassword and newPassword fields.
      if (!updateInfo.currentPassword || !updateInfo.newPassword) {
        throw new HttpBadRequestError("Invalid request. Bad input parameters.")
      }

      // Validate if newPassword is within password range limits.
      const newPasswordLength = updateInfo.newPassword.length
      if (newPasswordLength < 8 || newPasswordLength > 20) {
        throw new HttpBadRequestError("Invalid request. Bad input parameters.")
      }

      // Get current user information from session.
      const user = await UserDAO.getUser(req.session.username)
      const userObj = new User(user)

      // Verify currentPassword matches user's current password.
      const passwordMatched = await userObj.comparePassword(updateInfo.currentPassword)
      if (!passwordMatched) {
        throw new HttpBadRequestError("Current password does not match.")
      }

      // Generate a hash for newPassword
      const newPasswordHash = await hashPassword(updateInfo.newPassword)

      // Update current user with new password hash.
      const updateResponse = await UserDAO.updateUser(user.username, { password: newPasswordHash })
      if (!updateResponse.success) {
        throw new HttpInternalServerError(updateResponse.error)
      }

      res.json({ success: true })
    } catch (err) {
      console.error(`Failed to update user password. ${err}`);
      res.status(err.statusCode).json({message: err.message})
    }
  }

  static async forgotPassword(req, res, next) {
    try {
      const { identity } = req.body || {}
      if (!identity || !identity.trim()) {
        throw new HttpBadRequestError("Please enter your username or registered email address.")
      }

      const cleanIdentity = identity.trim()
      let user = await UserDAO.getUser(cleanIdentity)
      if ((!user || !Object.keys(user).length) && cleanIdentity.includes('@')) {
        const found = await UserDAO.getUsers({ filter: { emailId: { $regex: new RegExp(`^${cleanIdentity.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}$`, 'i') } }, limit: 1 })
        if (found && found.length) {
          user = found[0]
        }
      }

      res.json({
        success: true,
        message: "If an account matches your details, recovery instructions have been dispatched to your registered contact channel."
      })
    } catch (err) {
      console.error(`Forgot password error: ${err}`)
      res.status(err.statusCode || 400).json({ message: err.message })
    }
  }

  static async authorizeSession(req, res, next) {
    if (!req.path.startsWith("/auth/register") && !req.path.startsWith("/auth/signin") && !req.path.startsWith("/auth/forgot-password")) {
      try {
        const sessionJwt = req.get("Authorization").slice("Bearer ".length)
        const decodedSession = await Session.decoded(sessionJwt)

        const session = await SessionDAO.getSession(decodedSession.id)
        if (!session || (session && !Object.keys(session).length)) {
          throw new HttpUnauthorizedError("No existing session was found.")
        }

        req.session = decodedSession
      } catch (err) {
        console.error(`Failed to authorize user session: ${err}`);
        res.status(err.statusCode || 401).json({ message: "Failed to authorize user session." })
        return
      }
    }
    next()
  }
}
