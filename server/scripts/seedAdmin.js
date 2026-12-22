require("dotenv").config();
const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const seedAdmin = async () => {
  await connectDB();
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env");
  let admin = await Admin.findOne({ email: email.toLowerCase() }).select("+password");
  if (admin) {
    admin.name = process.env.ADMIN_NAME || "SAHAAYA Admin";
    admin.password = password;
  } else {
    admin = new Admin({
      name: process.env.ADMIN_NAME || "SAHAAYA Admin",
      email: email.toLowerCase(),
      password,
      role: "admin"
    });
  }
  await admin.save();
  console.log(`Admin ready: ${email}`);
  process.exit(0);
};

seedAdmin().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
