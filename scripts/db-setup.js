const { execSync } = require("child_process");

console.log("🔄 Checking Database Setup...");

// 1. Create Database
try {
  console.log("   Running db:create...");
  execSync("npx sequelize-cli db:create", { stdio: "ignore" }); // Ignore output to hide "exists" error
  console.log("   ✅ Database created.");
} catch (error) {
  console.log("   ℹ️  Database likely exists. Proceeding.");
}

// 2. Run Migrations
try {
  console.log("   Running db:migrate...");
  execSync("npx sequelize-cli db:migrate", { stdio: "inherit" });
  console.log("   ✅ Migrations applied.");
} catch (error) {
  console.error("   ❌ Migration failed. Check your connection.");
  process.exit(1);
}

// 3. Run Seeders
try {
  console.log("   Running db:seed:all...");
  execSync("npx sequelize-cli db:seed:all", { stdio: "inherit" });
  console.log("   ✅ Seeders executed.");
} catch (error) {
  console.error(
    "   ⚠️  Seeding failed (Data might already exist). Continuing..."
  );
}
