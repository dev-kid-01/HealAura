

export default async function createSessionSchema(conn) {
  const dbName = process.env.DB_NS || "healaura"
  try {
    await conn.db(dbName).createCollection("sessions", {
      validationLevel: "off"
    })
    console.log(`Sessions collection using schema was created.`)
  } catch (e) {
    try {
      await conn.db(dbName).command({ collMod: "sessions", validationLevel: "off" })
    } catch (ignore) {}
  }
}
