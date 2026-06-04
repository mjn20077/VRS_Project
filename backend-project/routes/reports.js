const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Your database connection pool

router.get('/comprehensive', async (req, res) => {
  const query = `
    SELECT 
      c.FullName AS customer_fullname,
      c.NationalID AS customer_national_id,
      v.Brand AS vehicle_brand,
      v.Model AS vehicle_model,
      v.Year AS vehicle_year,
      v.VehicleType AS vehicle_type,
      r.Created_At AS reservation_date, -- Track when booking entry was made
      r.StartDate AS rental_start,
      r.EndDate AS rental_end,
      r.ReservationalStatus AS reservation_status,
      r.RentalDate AS rental_date,      -- Track when vehicle actually departed
      r.RentalFee AS return_fee,        -- Financial clearing fee
      r.RentalStatus AS rental_status
    FROM Reservations r
    INNER JOIN Customers c ON r.CustomerID = c.CustomerID
    INNER JOIN Vehicles v ON r.VehicleID = v.VehicleID
    ORDER BY r.ReservationID DESC
  `;

  try {
    const [results] = await db.execute(query);
    res.status(200).json(results);
  } catch (err) {
    res.status(500).json({ message: "Database link failure during audit loop initialization.", error: err.message });
  }
});

module.exports = router;