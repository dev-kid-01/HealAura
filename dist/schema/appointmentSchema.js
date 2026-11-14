"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = createAppointmentSchema;

var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));

var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));

function createAppointmentSchema(_x) {
  return _createAppointmentSchema.apply(this, arguments);
}

function _createAppointmentSchema() {
  _createAppointmentSchema = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee(conn) {
    var dbName;
    return _regenerator.default.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            dbName = process.env.DB_NS || "healaura";
            _context.prev = 1;
            _context.next = 4;
            return conn.db(dbName).createCollection("appointments", {
              validationLevel: "off"
            });

          case 4:
            console.log("Appointments collection using schema was created.");
            _context.next = 16;
            break;

          case 7:
            _context.prev = 7;
            _context.t0 = _context["catch"](1);
            _context.prev = 9;
            _context.next = 12;
            return conn.db(dbName).command({
              collMod: "appointments",
              validationLevel: "off"
            });

          case 12:
            _context.next = 16;
            break;

          case 14:
            _context.prev = 14;
            _context.t1 = _context["catch"](9);

          case 16:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, null, [[1, 7], [9, 14]]);
  }));
  return _createAppointmentSchema.apply(this, arguments);
}