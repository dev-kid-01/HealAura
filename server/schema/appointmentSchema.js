

export default async function createAppointmentSchema(conn) {
  const dbName = process.env.DB_NS || "healaura"
  try {
    await conn.db(dbName).createCollection("appointments", {
      validationLevel: "off"
    })
    console.log(`Appointments collection using schema was created.`)
  } catch (e) {
    try {
      await conn.db(dbName).command({ collMod: "appointments", validationLevel: "off" })
    } catch (ignore) {}
  }
}
