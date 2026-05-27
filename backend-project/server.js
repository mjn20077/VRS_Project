const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const session = require("express-session");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(session({
  secret: "swiftwheels_secret_key",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 1000 * 60 * 60 }
}));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "FMS"
});

db.connect(err => {
  if (err) console.error("❌ Database link dropped:", err);
  else console.log("✅ FMS Database linked via MySQL");
});

// ==========================================
// AUTH SYSTEM ENDPOINTS
// ==========================================
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Fields required" });
  try {
    const hashed = await bcrypt.hash(password, 10);
    db.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashed], (err) => {
      if (err) return res.status(500).json({ message: "User profile exists" });
      res.json({ message: "Registration successful" });
    });
  } catch { res.status(500).json({ message: "Server error" }); }
});

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  db.query("SELECT * FROM users WHERE username = ?", [username], async (err, result) => {
    if (err || result.length === 0) return res.status(401).json({ message: "Invalid user details" });
    const match = await bcrypt.compare(password, result[0].password);
    if (match) {
      req.session.user = result[0];
      res.json({ message: "Authentication verified" });
    } else {
      res.status(401).json({ message: "Credentials mismatch" });
    }
  });
});

// ==========================================
// DRIVERS MODULE (Insert & Retrieve Only)
// ==========================================
app.post("/api/drivers", (req, res) => {
  const { DriverID, FirstName, LastName, Gender, Telephone, LicenseNumber, Address, HireDate } = req.body;
  db.query("INSERT INTO drivers VALUES (?, ?, ?, ?, ?, ?, ?, ?)", 
  [DriverID, FirstName, LastName, Gender, Telephone, LicenseNumber, Address, HireDate], (err) => {
    if (err) return res.status(500).json({ message: "Failed to write database entry" });
    res.json({ message: "Driver logged successfully" });
  });
});

app.get("/api/drivers", (req, res) => {
  db.query("SELECT * FROM drivers", (err, result) => {
    if (err) return res.status(500).json({ message: "Read failure" });
    res.json(result);
  });
});

// ==========================================
// VEHICLES MODULE (Insert & Retrieve Only)
// ==========================================
app.post("/api/vehicles", (req, res) => {
  const { VehicleCode, PlateNumber, VehicleType, Brand, Capacity, Status, PurchaseDate } = req.body;
  db.query("INSERT INTO vehicles VALUES (?, ?, ?, ?, ?, ?, ?)", 
  [VehicleCode, PlateNumber, VehicleType, Brand, Capacity, Status, PurchaseDate], (err) => {
    if (err) return res.status(500).json({ message: "Duplicate asset configuration code" });
    res.json({ message: "Vehicle added successfully" });
  });
});

app.get("/api/vehicles", (req, res) => {
  db.query("SELECT * FROM vehicles", (err, result) => {
    if (err) return res.status(500).json({ message: "Read failure" });
    res.json(result);
  });
});

// ==========================================
// TRIPS MODULE (FULL CRUD - Put, Delete, Retrieve)
// ==========================================
app.post("/api/trips", (req, res) => {
  const { TripID, DriverID, VehicleCode, DepartureLocation, Destination, DepartureDate, ReturnDate, FuelUsed, TripStatus } = req.body;
  db.query("INSERT INTO trips VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", 
  [TripID, DriverID, VehicleCode, DepartureLocation, Destination, DepartureDate, ReturnDate || null, FuelUsed, TripStatus], (err) => {
    if (err) return res.status(500).json({ message: "Check foreign keys constraint mappings" });
    res.json({ message: "Trip successfully initialized" });
  });
});

app.get("/api/trips", (req, res) => {
  db.query("SELECT * FROM trips", (err, result) => {
    if (err) return res.status(500).json({ message: "Read failure" });
    res.json(result);
  });
});


app.put("/api/trips/:TripID", (req, res) => {
  const { DriverID, VehicleCode, DepartureLocation, Destination, DepartureDate, ReturnDate, FuelUsed, TripStatus } = req.body;
  db.query("UPDATE trips SET DriverID=?, VehicleCode=?, DepartureLocation=?, Destination=?, DepartureDate=?, ReturnDate=?, FuelUsed=?, TripStatus=? WHERE TripID=?", 
  [DriverID, VehicleCode, DepartureLocation, Destination, DepartureDate, ReturnDate || null, FuelUsed, TripStatus, req.params.TripID], (err) => {
    if (err) return res.status(500).json({ message: "Update anomaly caught" });
    res.json({ message: "Trip instance modified" });
  });
});

app.delete("/api/trips/:TripID", (req, res) => {
  db.query("DELETE FROM trips WHERE TripID=?", [req.params.TripID], (err) => {
    if (err) return res.status(500).json({ message: "Delete sequence blocked" });
    res.json({ message: "Trip purged successfully" });
  });
});

// REPORT ENGINE
app.get("/api/reports/trips", (req, res) => {
  const query = `
    SELECT t.TripID, CONCAT(d.FirstName, ' ', d.LastName) AS DriverName, v.PlateNumber,
           t.DepartureLocation, t.Destination, t.DepartureDate, t.ReturnDate, t.FuelUsed, t.TripStatus
    FROM trips t
    LEFT JOIN drivers d ON t.DriverID = d.DriverID
    LEFT JOIN vehicles v ON t.VehicleCode = v.VehicleCode
  `;
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ message: "Report aggregation failed" });
    res.json(result);
  });
});

app.listen(5000, () => console.log("🚀 FMS Exam Core running on port 5000"));