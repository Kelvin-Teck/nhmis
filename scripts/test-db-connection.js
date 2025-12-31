const { Sequelize } = require("sequelize");
require("dotenv").config();

console.log("--- ENV VARS ---");
console.log("DB_USERNAME:", process.env.DB_USERNAME);
console.log("DB_PASSWORD:", process.env.DB_PASSWORD ? "******" : "undefined");
console.log("DB_NAME:", process.env.DB_NAME);
console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_PORT:", process.env.DB_PORT);
console.log("----------------");

async function testConnection(user, password) {
  console.log(`Testing connection for user: ${user}`);
  const sequelize = new Sequelize(process.env.DB_NAME, user, password, {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    port: process.env.DB_PORT,
    logging: false,
  });

  try {
    await sequelize.authenticate();
    console.log(`✅ Connection successful for user: ${user}`);
    await sequelize.close();
    return true;
  } catch (error) {
    console.error(`❌ Connection failed for user: ${user}`, error.message);
    return false;
  }
}

(async () => {
  console.log("--- Testing DB Connections ---");
  await testConnection("root", process.env.DB_PASSWORD);
  await testConnection("sa", process.env.DB_PASSWORD);
  // Try sa with common passwords just in case
  await testConnection("sa", "Password123!");
})();
