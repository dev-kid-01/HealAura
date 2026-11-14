

export default async function createUserSchema(conn) {
  const dbName = process.env.DB_NS || "healaura"
  try {
    await conn.db(dbName).createCollection("users", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          title: "users",
          additionalProperties: true,
          properties: {
            _id: {
              bsonType: "objectId"
            },
            username: {
              bsonType: ["string"],
              minLength: 1,
              description: "username of user for sign in. must be unique"
            },
            password: {
              bsonType: ["string"],
              minLength: 1,
              description: "password of user for sign in."
            },
            firstName: {
              bsonType: ["string"],
              minLength: 1,
              description: "First name of the user."
            },
            lastName: {
              bsonType: ["string"],
              minLength: 1,
              description: "Last name of the user."
            },
            dob: {
              bsonType: ["date"],
              description: "Date of Birth."
            },
            gender: {
              enum: ["Male", "Female", "Other"],
              description: "Gender of user."
            },
            emailId: {
              bsonType: ["string"],
              description: "Email ID of user."
            },
            phoneNumber: {
              bsonType: ["string"],
              description: "Phone Number of user."
            },
            isPhysician: {
              bsonType: ["bool"],
              description: "Is user a physician?"
            },
            qualification: {
              bsonType: ["string"],
              description: "Qualification if user is a physician."
            },
            specialization: {
              bsonType: ["string"],
              description: "Specialization if user is a physician."
            }
          },
          required: ["username", "password", "firstName", "isPhysician"]
        }
      },
      validationLevel: "moderate",
      validationAction: "warn"
    })
    console.log(`Users collection using schema was created.`)
  } catch (e) {
    try {
      await conn.db(dbName).command({ collMod: "users", validationLevel: "off" })
    } catch (ignore) {}
  }

  try {
    await conn.db(dbName).collection("users")
      .createIndex({ username: 1 }, { unique: true })
    console.log(`Added username Index to Users collection.`)
  } catch (e) {}
}
