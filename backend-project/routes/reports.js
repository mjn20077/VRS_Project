const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Your database connection pool

router.get('/comprehensive', async (req, res) => {
  const { period } = req.query; // Accepts: 'all', 'daily', 'weekly', 'monthly'
  
  let timeFilter = "";
  
  if (period === 'daily') {
    timeFilter = "WHERE DATE(r.ReservationalDate) = CURDATE()";
  } else if (period === 'weekly') {
    timeFilter = "WHERE YEARWEEK(r.ReservationalDate, 1) = YEARWEEK(CURDATE(), 1)";
  } else if (period === 'monthly') {
    timeFilter = "WHERE YEAR(r.ReservationalDate) = YEAR(CURDATE()) AND MONTH(r.ReservationalDate) = MONTH(CURDATE())";
  }

  const query = `
    SELECT 
      c.FullName AS customer_fullname,
      c.NationalID AS customer_national_id,
      v.Brand AS vehicle_brand,
      v.Model AS vehicle_model,
      v.Year AS vehicle_year,
      v.VehicleType AS vehicle_type,
      r.ReservationalDate AS reservation_date, 
      r.StartDate AS rental_start,
      r.EndDate AS rental_end,
      r.ReservationalStatus AS reservation_status,
      r.RentalDate AS rental_date,      
      r.RentalFee AS return_fee,        
      r.RentalStatus AS rental_status
    FROM Reservations r
    LEFT JOIN Customers c ON r.CustomerID = c.CustomerID
    LEFT JOIN Vehicles v ON r.VehicleID = v.VehicleID
    ${timeFilter}
    ORDER BY r.ReservationID DESC
  `;

  try {
    const [results] = await db.execute(query);
    res.status(200).json(results);
  } catch (err) {
    res.status(500).json({ 
      message: "Database tracking failure during reporting runtime compilation.", 
      error: err.message 
    });
  }
});

module.exports = router;