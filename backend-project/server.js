const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const session = require("express-session");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());

// CORS Config for Frontend Integration
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// Session Management Authentication configuration
app.use(session({
  secret: "vrs_subsystem_ultra_secret_key",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 1000 * 60 * 60 * 24 } // 24 Hours Session
}));

// Link to the VRS Database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "VRS"
});

db.connect(err => {
  if (err) console.error("❌ VRS Database link dropped:", err);
  else console.log("✅ VRS Database linked via MySQL successfully");
});

// ==========================================
// 1. AUTH SYSTEM ENGINE
// ==========================================

app.post("/api/auth/register", async (req, res) => {
  const { Username, Password, Role } = req.body;
  if (!Username || !Password) return res.status(400).json({ message: "Username and password required" });
  try {
    const hashed = await bcrypt.hash(Password, 10);
    db.query("INSERT INTO Users (Username, Password, Role) VALUES (?, ?, ?)", 
    [Username, hashed, Role || 'Agent'], (err) => {
      if (err) return res.status(500).json({ message: "Username profile already exists" });
      res.json({ message: "User account registered successfully" });
    });
  } catch { res.status(500).json({ message: "Internal Server Error" }); }
});

app.post("/api/auth/login", (req, res) => {
  const { Username, Password } = req.body;
  db.query("SELECT * FROM Users WHERE Username = ?", [Username], async (err, result) => {
    if (err || result.length === 0) return res.status(401).json({ message: "Invalid user details" });
    
    const match = await bcrypt.compare(Password, result[0].Password);
    if (match) {
      req.session.user = { UserID: result[0].UserID, Username: result[0].Username, Role: result[0].Role };
      res.json({ message: "Authentication verified", user: req.session.user });
    } else {
      res.status(401).json({ message: "Credentials mismatch" });
    }
  });
});

app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out from VRS session successfully" });
  });
});

app.get("/api/auth/me", (req, res) => {
  if (req.session.user) return res.json({ user: req.session.user });
  res.status(401).json({ message: "Not authenticated" });
});


// ==========================================
// 2. USERS MODULE (FULL CRUD)
// ==========================================

app.get("/api/users", (req, res) => {
  db.query("SELECT UserID, Username, Role, CreatedAt FROM Users", (err, result) => {
    if (err) return res.status(500).json({ message: "Read failure on Users schema" });
    res.json(result);
  });
});

app.put("/api/users/:UserID", async (req, res) => {
  const { Username, Password, Role } = req.body;
  let query = "UPDATE Users SET Username=?, Role=? WHERE UserID=?";
  let params = [Username, Role, req.params.UserID];

  if (Password && Password.trim() !== "") {
    const hashed = await bcrypt.hash(Password, 10);
    query = "UPDATE Users SET Username=?, Password=?, Role=? WHERE UserID=?";
    params = [Username, hashed, Role, req.params.UserID];
  }

  db.query(query, params, (err) => {
    if (err) return res.status(500).json({ message: "Update anomaly caught on User record" });
    res.json({ message: "User account modified successfully" });
  });
});

app.delete("/api/users/:UserID", (req, res) => {
  db.query("DELETE FROM Users WHERE UserID=?", [req.params.UserID], (err) => {
    if (err) return res.status(500).json({ message: "Delete sequence blocked. Integrity restriction." });
    res.json({ message: "User account purged successfully" });
  });
});


// ==========================================
// 3. CUSTOMERS MODULE (FULL CRUD)
// ==========================================

app.post("/api/customers", (req, res) => {
  const { FullName, NationalID, Phone, Email, Address } = req.body;
  db.query("INSERT INTO Customers (FullName, NationalID, Phone, Email, Address) VALUES (?, ?, ?, ?, ?)", 
  [FullName, NationalID, Phone, Email, Address], (err) => {
    if (err) return res.status(500).json({ message: "Duplicate National ID or Email encountered" });
    res.json({ message: "Customer registered successfully" });
  });
});

app.get("/api/customers", (req, res) => {
  db.query("SELECT * FROM Customers", (err, result) => {
    if (err) return res.status(500).json({ message: "Read failure on Customers schema" });
    res.json(result);
  });
});

app.put("/api/customers/:CustomerID", (req, res) => {
  const { FullName, NationalID, Phone, Email, Address } = req.body;
  db.query("UPDATE Customers SET FullName=?, NationalID=?, Phone=?, Email=?, Address=? WHERE CustomerID=?", 
  [FullName, NationalID, Phone, Email, Address, req.params.CustomerID], (err) => {
    if (err) return res.status(500).json({ message: "Update configuration anomaly on Customer" });
    res.json({ message: "Customer demographics modified" });
  });
});

app.delete("/api/customers/:CustomerID", (req, res) => {
  db.query("DELETE FROM Customers WHERE CustomerID=?", [req.params.CustomerID], (err) => {
    if (err) return res.status(500).json({ message: "Delete sequence blocked. Customer has active files." });
    res.json({ message: "Customer profile deleted successfully" });
  });
});


// ==========================================
// 4. VEHICLES MODULE (FULL CRUD)
// ==========================================

app.post("/api/vehicles", (req, res) => {
  const { PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status } = req.body;
  db.query("INSERT INTO Vehicles (PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status) VALUES (?, ?, ?, ?, ?, ?, ?)", 
  [PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status || 'Available'], (err) => {
    if (err) return res.status(500).json({ message: "Duplicate Plate Number configuration detected" });
    res.json({ message: "Vehicle added to fleet dashboard" });
  });
});

app.get("/api/vehicles", (req, res) => {
  db.query("SELECT * FROM Vehicles", (err, result) => {
    if (err) return res.status(500).json({ message: "Read failure on Vehicles schema" });
    res.json(result);
  });
});

app.put("/api/vehicles/:VehicleID", (req, res) => {
  const { PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status } = req.body;
  db.query("UPDATE Vehicles SET PlateNumber=?, Brand=?, Model=?, Year=?, VehicleType=?, PurchasePrice=?, Status=? WHERE VehicleID=?", 
  [PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status, req.params.VehicleID], (err) => {
    if (err) return res.status(500).json({ message: "Update anomaly caught on Vehicle configuration" });
    res.json({ message: "Vehicle status and values updated" });
  });
});

app.delete("/api/vehicles/:VehicleID", (req, res) => {
  db.query("DELETE FROM Vehicles WHERE VehicleID=?", [req.params.VehicleID], (err) => {
    if (err) return res.status(500).json({ message: "Asset purge blocked. Vehicle linked to live records." });
    res.json({ message: "Vehicle removed from tracking system" });
  });
});


// ==========================================
// 5. RESERVATIONS MODULE (FULL CRUD)
// ==========================================

app.post("/api/reservations", (req, res) => {
  const { CustomerID, VehicleID, ProcessedByUserID, StartDate, EndDate, RentalDate, ReturnDate, RentalFee, ReservationalStatus, RentalStatus } = req.body;
  db.query("INSERT INTO Reservations (CustomerID, VehicleID, ProcessedByUserID, StartDate, EndDate, RentalDate, ReturnDate, RentalFee, ReservationalStatus, RentalStatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", 
  [CustomerID, VehicleID, ProcessedByUserID, StartDate, EndDate, RentalDate || null, ReturnDate || null, RentalFee, ReservationalStatus || 'Pending', RentalStatus || 'Not Started'], (err) => {
    if (err) return res.status(500).json({ message: "Constraint check failed. Verify foreign key mappings." });
    res.json({ message: "Reservation instantiated successfully" });
  });
});

app.get("/api/reservations", (req, res) => {
  db.query("SELECT * FROM Reservations", (err, result) => {
    if (err) return res.status(500).json({ message: "Read failure on Reservations core schema" });
    res.json(result);
  });
});

app.put("/api/reservations/:ReservationID", (req, res) => {
  const { CustomerID, VehicleID, ProcessedByUserID, StartDate, EndDate, RentalDate, ReturnDate, RentalFee, ReservationalStatus, RentalStatus } = req.body;
  db.query("UPDATE Reservations SET CustomerID=?, VehicleID=?, ProcessedByUserID=?, StartDate=?, EndDate=?, RentalDate=?, ReturnDate=?, RentalFee=?, ReservationalStatus=?, RentalStatus=? WHERE ReservationID=?", 
  [CustomerID, VehicleID, ProcessedByUserID, StartDate, EndDate, RentalDate || null, ReturnDate || null, RentalFee, ReservationalStatus, RentalStatus, req.params.ReservationID], (err) => {
    if (err) return res.status(500).json({ message: "Update sequencing anomaly caught on Reservation record" });
    res.json({ message: "Reservation instance modified successfully" });
  });
});

app.delete("/api/reservations/:ReservationID", (req, res) => {
  db.query("DELETE FROM Reservations WHERE ReservationID=?", [req.params.ReservationID], (err) => {
    if (err) return res.status(500).json({ message: "Delete action blocked on active file" });
    res.json({ message: "Reservation transaction purged" });
  });
});


// ==========================================
// 6. ADVANCED REPORT SYSTEM ENGINE
// ==========================================
app.get("/api/reports/reservations", (req, res) => {
  const advancedQuery = `
    SELECT 
      r.ReservationID, r.ReservationalDate, r.StartDate, r.EndDate, r.RentalDate, r.ReturnDate, r.RentalFee, r.ReservationalStatus, r.RentalStatus,
      c.FullName AS CustomerName, c.Phone AS CustomerPhone, c.NationalID,
      v.PlateNumber, v.Brand, v.Model, v.VehicleType,
      u.Username AS ProcessedByAgent
    FROM Reservations r
    INNER JOIN Customers c ON r.CustomerID = c.CustomerID
    INNER JOIN Vehicles v ON r.VehicleID = v.VehicleID
    INNER JOIN Users u ON r.ProcessedByUserID = u.UserID
    ORDER BY r.ReservationalDate DESC
  `;
  db.query(advancedQuery, (err, result) => {
    if (err) return res.status(500).json({ message: "Advanced report aggregation failed", error: err.message });
    res.json(result);
  });
});

app.listen(5000, () => console.log("🚀 VRS Full-Stack Subsystem Server running on port 5000"));