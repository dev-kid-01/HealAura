"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = createUserSchema;

var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));

var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));

function createUserSchema(_x) {
  return _createUserSchema.apply(this, arguments);
}

function _createUserSchema() {
  _createUserSchema = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee(conn) {
    var dbName;
    return _regenerator.default.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            dbName = process.env.DB_NS || "healaura";
            _context.prev = 1;
            _context.next = 4;
            return conn.db(dbName).createCollection("users", {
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
            });

          case 4:
            console.log("Users collection using schema was created.");
            _context.next = 16;
            break;

          case 7:
            _context.prev = 7;
            _context.t0 = _context["catch"](1);
            _context.prev = 9;
            _context.next = 12;
            return conn.db(dbName).command({
              collMod: "users",
              validationLevel: "off"
            });

          case 12:
            _context.next = 16;
            break;

          case 14:
            _context.prev = 14;
            _context.t1 = _context["catch"](9);

          case 16:
            _context.prev = 16;
            _context.next = 19;
            return conn.db(dbName).collection("users").createIndex({
              username: 1
            }, {
              unique: true
            });

          case 19:
            console.log("Added username Index to Users collection.");
            _context.next = 24;
            break;

          case 22:
            _context.prev = 22;
            _context.t2 = _context["catch"](16);

          case 24:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, null, [[1, 7], [9, 14], [16, 22]]);
  }));
  return _createUserSchema.apply(this, arguments);
}