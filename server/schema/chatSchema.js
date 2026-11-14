

export default async function createChatSchema(conn) {
  const dbName = process.env.DB_NS || "healaura"
  try {
    await conn.db(dbName).createCollection("chats", {
      validationLevel: "off"
    })
    console.log(`Chats collection using schema was created.`)
  } catch (e) {
    try {
      await conn.db(dbName).command({ collMod: "chats", validationLevel: "off" })
    } catch (ignore) {}
  }
}
