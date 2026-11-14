

export default async function createMessageSchema(conn) {
  const dbName = process.env.DB_NS || "healaura"
  try {
    await conn.db(dbName).createCollection("messages", {
      validationLevel: "off"
    })
    console.log(`Messages collection using schema was created.`)
  } catch (e) {
    try {
      await conn.db(dbName).command({ collMod: "messages", validationLevel: "off" })
    } catch (ignore) {}
  }
}
