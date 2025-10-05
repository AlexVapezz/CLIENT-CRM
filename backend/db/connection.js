import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // Cambia si tu XAMPP tiene contraseña
  database: "bank_db",
});

db.connect((err) => {
  if (err) {
    console.error("DB connection error:", err);
    process.exit(1);
  }
  console.log("✅ Database connected");
});

export default db;
