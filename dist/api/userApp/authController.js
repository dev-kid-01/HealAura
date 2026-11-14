"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));

var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));

var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));

var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));

var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));

var _bcryptjs = _interopRequireDefault(require("bcryptjs"));

var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));

var _mongodb = require("mongodb");

var _errors = require("../errors");

var _userDAO = _interopRequireDefault(require("../../dao/userDAO"));

var _sessionDAO = _interopRequireDefault(require("../../dao/sessionDAO"));

var _models = require("../models");

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

// Hash algorithm for user passwords.
var hashPassword = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee(password) {
    return _regenerator.default.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.next = 2;
            return _bcryptjs.default.hash(password, 10);

          case 2:
            return _context.abrupt("return", _context.sent);

          case 3:
          case "end":
            return _context.stop();
        }
      }
    }, _callee);
  }));

  return function hashPassword(_x) {
    return _ref.apply(this, arguments);
  };
}();

var AuthController = /*#__PURE__*/function () {
  function AuthController() {
    (0, _classCallCheck2.default)(this, AuthController);
  }

  (0, _createClass2.default)(AuthController, null, [{
    key: "register",
    value: function () {
      var _register = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2(req, res, next) {
        var userInfo, user, emailFound, addUserResponse, sessionStartTime, addSessionResponse, session, sessionObj, authToken, userObj;
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                _context2.prev = 0;
                userInfo = req.body;

                if (!(!userInfo || userInfo && !Object.keys(userInfo).length)) {
                  _context2.next = 4;
                  break;
                }

                throw new _errors.HttpBadRequestError("Invalid request. Bad input parameters.");

              case 4:
                _context2.next = 6;
                return _userDAO.default.getUser(userInfo.username);

              case 6:
                user = _context2.sent;

                if (!(user && Object.keys(user).length)) {
                  _context2.next = 9;
                  break;
                }

                throw new _errors.HttpBadRequestError("A user with this username already exists.");

              case 9:
                if (!userInfo.emailId) {
                  _context2.next = 15;
                  break;
                }

                _context2.next = 12;
                return _userDAO.default.getUsers({
                  filter: {
                    emailId: {
                      $regex: new RegExp("^".concat(userInfo.emailId.trim().replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'), "$"), 'i')
                    }
                  },
                  limit: 1
                });

              case 12:
                emailFound = _context2.sent;

                if (!(emailFound && emailFound.length)) {
                  _context2.next = 15;
                  break;
                }

                throw new _errors.HttpBadRequestError("An account with this email address already exists.");

              case 15:
                if (!userInfo.password) {
                  _context2.next = 19;
                  break;
                }

                _context2.next = 18;
                return hashPassword(userInfo.password);

              case 18:
                userInfo.password = _context2.sent;

              case 19:
                _context2.next = 21;
                return _userDAO.default.addUser({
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
                });

              case 21:
                addUserResponse = _context2.sent;

                if (addUserResponse.success) {
                  _context2.next = 24;
                  break;
                }

                throw new _errors.HttpInternalServerError(addUserResponse.error);

              case 24:
                sessionStartTime = new Date();
                _context2.next = 27;
                return _sessionDAO.default.addSession(userInfo.username, sessionStartTime);

              case 27:
                addSessionResponse = _context2.sent;

                if (addSessionResponse.success) {
                  _context2.next = 30;
                  break;
                }

                throw new _errors.HttpInternalServerError(addSessionResponse.error);

              case 30:
                _context2.next = 32;
                return _sessionDAO.default.getSession(addSessionResponse.id);

              case 32:
                session = _context2.sent;
                sessionObj = new _models.Session(session);
                _context2.next = 36;
                return sessionObj.encoded();

              case 36:
                authToken = _context2.sent;
                userObj = new _models.User(userInfo);
                res.json(_objectSpread({
                  authToken: authToken
                }, userObj.toShortJson()));
                _context2.next = 46;
                break;

              case 41:
                _context2.prev = 41;
                _context2.t0 = _context2["catch"](0);
                res.status(_context2.t0.statusCode || 400).json({
                  message: _context2.t0.message,
                  error: _context2.t0.message
                });
                console.error("Failed to register user: ".concat(_context2.t0));
                return _context2.abrupt("return");

              case 46:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, null, [[0, 41]]);
      }));

      function register(_x2, _x3, _x4) {
        return _register.apply(this, arguments);
      }

      return register;
    }()
  }, {
    key: "signIn",
    value: function () {
      var _signIn = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3(req, res, next) {
        var userInfo, cleanUsername, user, found, userObj, passwordMatched, sessionStartTime, addSessionResponse, session, sessionObj, authToken;
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                _context3.prev = 0;
                userInfo = req.body;

                if (!(!userInfo || !userInfo.username || !userInfo.password)) {
                  _context3.next = 4;
                  break;
                }

                throw new _errors.HttpBadRequestError("Invalid username/password credentials.");

              case 4:
                cleanUsername = userInfo.username.trim();
                _context3.next = 7;
                return _userDAO.default.getUser(cleanUsername);

              case 7:
                user = _context3.sent;

                if (!((!user || !Object.keys(user).length) && cleanUsername.includes('@'))) {
                  _context3.next = 13;
                  break;
                }

                _context3.next = 11;
                return _userDAO.default.getUsers({
                  filter: {
                    emailId: {
                      $regex: new RegExp("^".concat(cleanUsername.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'), "$"), 'i')
                    }
                  },
                  limit: 1
                });

              case 11:
                found = _context3.sent;

                if (found && found.length) {
                  user = found[0];
                }

              case 13:
                if (!(!user || user && !Object.keys(user).length)) {
                  _context3.next = 15;
                  break;
                }

                throw new _errors.HttpBadRequestError("Invalid username/password credentials.");

              case 15:
                userObj = new _models.User(user);
                _context3.next = 18;
                return userObj.comparePassword(userInfo.password);

              case 18:
                passwordMatched = _context3.sent;

                if (passwordMatched) {
                  _context3.next = 21;
                  break;
                }

                throw new _errors.HttpBadRequestError("Invalid username/password credentials.");

              case 21:
                sessionStartTime = new Date();
                _context3.next = 24;
                return _sessionDAO.default.addSession(user.username, sessionStartTime);

              case 24:
                addSessionResponse = _context3.sent;

                if (addSessionResponse.success) {
                  _context3.next = 27;
                  break;
                }

                throw new _errors.HttpInternalServerError(addSessionResponse.error);

              case 27:
                _context3.next = 29;
                return _sessionDAO.default.getSession(addSessionResponse.id);

              case 29:
                session = _context3.sent;
                sessionObj = new _models.Session(session);
                _context3.next = 33;
                return sessionObj.encoded();

              case 33:
                authToken = _context3.sent;
                res.json(_objectSpread({
                  authToken: authToken
                }, userObj.toShortJson()));
                _context3.next = 41;
                break;

              case 37:
                _context3.prev = 37;
                _context3.t0 = _context3["catch"](0);
                console.error("Failed to sign-in user. ".concat(_context3.t0));
                res.status(_context3.t0.statusCode || 400).json({
                  message: _context3.t0.message
                });

              case 41:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, null, [[0, 37]]);
      }));

      function signIn(_x5, _x6, _x7) {
        return _signIn.apply(this, arguments);
      }

      return signIn;
    }()
  }, {
    key: "signOut",
    value: function () {
      var _signOut = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4(req, res, next) {
        var sessionInfo, response;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                _context4.prev = 0;
                sessionInfo = req.session;
                _context4.next = 4;
                return _sessionDAO.default.deleteSession(sessionInfo.id);

              case 4:
                response = _context4.sent;

                if (response.success) {
                  _context4.next = 7;
                  break;
                }

                throw new _errors.HttpInternalServerError(response.error);

              case 7:
                res.json({
                  success: true
                });
                _context4.next = 14;
                break;

              case 10:
                _context4.prev = 10;
                _context4.t0 = _context4["catch"](0);
                console.error("Failed to sign-out user. ".concat(_context4.t0));
                res.status(_context4.t0.statusCode).json({
                  message: _context4.t0.message
                });

              case 14:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, null, [[0, 10]]);
      }));

      function signOut(_x8, _x9, _x10) {
        return _signOut.apply(this, arguments);
      }

      return signOut;
    }()
  }, {
    key: "updatePassword",
    value: function () {
      var _updatePassword = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5(req, res, next) {
        var updateInfo, newPasswordLength, user, userObj, passwordMatched, newPasswordHash, updateResponse;
        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                _context5.prev = 0;
                // Validate req body.
                updateInfo = req.body;

                if (!(!updateInfo || updateInfo && !Object.keys(updateInfo).length)) {
                  _context5.next = 4;
                  break;
                }

                throw new _errors.HttpBadRequestError("Invalid request. Bad input parameters.");

              case 4:
                if (!(!updateInfo.currentPassword || !updateInfo.newPassword)) {
                  _context5.next = 6;
                  break;
                }

                throw new _errors.HttpBadRequestError("Invalid request. Bad input parameters.");

              case 6:
                // Validate if newPassword is within password range limits.
                newPasswordLength = updateInfo.newPassword.length;

                if (!(newPasswordLength < 8 || newPasswordLength > 20)) {
                  _context5.next = 9;
                  break;
                }

                throw new _errors.HttpBadRequestError("Invalid request. Bad input parameters.");

              case 9:
                _context5.next = 11;
                return _userDAO.default.getUser(req.session.username);

              case 11:
                user = _context5.sent;
                userObj = new _models.User(user); // Verify currentPassword matches user's current password.

                _context5.next = 15;
                return userObj.comparePassword(updateInfo.currentPassword);

              case 15:
                passwordMatched = _context5.sent;

                if (passwordMatched) {
                  _context5.next = 18;
                  break;
                }

                throw new _errors.HttpBadRequestError("Current password does not match.");

              case 18:
                _context5.next = 20;
                return hashPassword(updateInfo.newPassword);

              case 20:
                newPasswordHash = _context5.sent;
                _context5.next = 23;
                return _userDAO.default.updateUser(user.username, {
                  password: newPasswordHash
                });

              case 23:
                updateResponse = _context5.sent;

                if (updateResponse.success) {
                  _context5.next = 26;
                  break;
                }

                throw new _errors.HttpInternalServerError(updateResponse.error);

              case 26:
                res.json({
                  success: true
                });
                _context5.next = 33;
                break;

              case 29:
                _context5.prev = 29;
                _context5.t0 = _context5["catch"](0);
                console.error("Failed to update user password. ".concat(_context5.t0));
                res.status(_context5.t0.statusCode).json({
                  message: _context5.t0.message
                });

              case 33:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, null, [[0, 29]]);
      }));

      function updatePassword(_x11, _x12, _x13) {
        return _updatePassword.apply(this, arguments);
      }

      return updatePassword;
    }()
  }, {
    key: "forgotPassword",
    value: function () {
      var _forgotPassword = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee6(req, res, next) {
        var _ref2, identity, cleanIdentity, user, found;

        return _regenerator.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                _context6.prev = 0;
                _ref2 = req.body || {}, identity = _ref2.identity;

                if (!(!identity || !identity.trim())) {
                  _context6.next = 4;
                  break;
                }

                throw new _errors.HttpBadRequestError("Please enter your username or registered email address.");

              case 4:
                cleanIdentity = identity.trim();
                _context6.next = 7;
                return _userDAO.default.getUser(cleanIdentity);

              case 7:
                user = _context6.sent;

                if (!((!user || !Object.keys(user).length) && cleanIdentity.includes('@'))) {
                  _context6.next = 13;
                  break;
                }

                _context6.next = 11;
                return _userDAO.default.getUsers({
                  filter: {
                    emailId: {
                      $regex: new RegExp("^".concat(cleanIdentity.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'), "$"), 'i')
                    }
                  },
                  limit: 1
                });

              case 11:
                found = _context6.sent;

                if (found && found.length) {
                  user = found[0];
                }

              case 13:
                res.json({
                  success: true,
                  message: "If an account matches your details, recovery instructions have been dispatched to your registered contact channel."
                });
                _context6.next = 20;
                break;

              case 16:
                _context6.prev = 16;
                _context6.t0 = _context6["catch"](0);
                console.error("Forgot password error: ".concat(_context6.t0));
                res.status(_context6.t0.statusCode || 400).json({
                  message: _context6.t0.message
                });

              case 20:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6, null, [[0, 16]]);
      }));

      function forgotPassword(_x14, _x15, _x16) {
        return _forgotPassword.apply(this, arguments);
      }

      return forgotPassword;
    }()
  }, {
    key: "authorizeSession",
    value: function () {
      var _authorizeSession = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee7(req, res, next) {
        var sessionJwt, decodedSession, session;
        return _regenerator.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                if (!(!req.path.startsWith("/auth/register") && !req.path.startsWith("/auth/signin") && !req.path.startsWith("/auth/forgot-password"))) {
                  _context7.next = 19;
                  break;
                }

                _context7.prev = 1;
                sessionJwt = req.get("Authorization").slice("Bearer ".length);
                _context7.next = 5;
                return _models.Session.decoded(sessionJwt);

              case 5:
                decodedSession = _context7.sent;
                _context7.next = 8;
                return _sessionDAO.default.getSession(decodedSession.id);

              case 8:
                session = _context7.sent;

                if (!(!session || session && !Object.keys(session).length)) {
                  _context7.next = 11;
                  break;
                }

                throw new _errors.HttpUnauthorizedError("No existing session was found.");

              case 11:
                req.session = decodedSession;
                _context7.next = 19;
                break;

              case 14:
                _context7.prev = 14;
                _context7.t0 = _context7["catch"](1);
                console.error("Failed to authorize user session: ".concat(_context7.t0));
                res.status(_context7.t0.statusCode || 401).json({
                  message: "Failed to authorize user session."
                });
                return _context7.abrupt("return");

              case 19:
                next();

              case 20:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7, null, [[1, 14]]);
      }));

      function authorizeSession(_x17, _x18, _x19) {
        return _authorizeSession.apply(this, arguments);
      }

      return authorizeSession;
    }()
  }]);
  return AuthController;
}();

exports.default = AuthController;