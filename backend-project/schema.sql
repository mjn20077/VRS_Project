-- ==========================================
-- 1. DATABASE CREATION
-- ==========================================
CREATE DATABASE IF NOT EXISTS VRS;
USE VRS;

-- ==========================================
-- 2. USER TABLE (Authentication & Roles)
-- ==========================================
CREATE TABLE Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Role ENUM('Admin', 'Agent') DEFAULT 'Agent',
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 3. CUSTOMER TABLE (Client Identification)
-- ==========================================
CREATE TABLE Customers (
    CustomerID INT AUTO_INCREMENT PRIMARY KEY,
    FullName VARCHAR(100) NOT NULL,
    NationalID VARCHAR(20) NOT NULL UNIQUE,
    Phone VARCHAR(20) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Address VARCHAR(255) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 4. VEHICLE TABLE (Fleet Inventory)
-- ==========================================
CREATE TABLE Vehicles (
    VehicleID INT AUTO_INCREMENT PRIMARY KEY,
    PlateNumber VARCHAR(20) NOT NULL UNIQUE,
    Brand VARCHAR(50) NOT NULL,
    Model VARCHAR(50) NOT NULL,
    Year INT NOT NULL,
    VehicleType VARCHAR(50) NOT NULL,
    PurchasePrice DECIMAL(12, 2) NOT NULL,
    Status ENUM('Available', 'Reserved', 'Rented', 'Maintenance') DEFAULT 'Available',
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================
-- 5. RESERVATION TABLE (The Core Subsystem Bridge)
-- ==========================================
CREATE TABLE Reservations (
    ReservationID INT AUTO_INCREMENT PRIMARY KEY,
    CustomerID INT NOT NULL,
    VehicleID INT NOT NULL,
    ProcessedByUserID INT NOT NULL,
    
    -- Dates Configuration
    ReservationalDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    RentalDate DATETIME NULL,           
    ReturnDate DATETIME NULL,           
    
    -- Financials & Statuses
    RentalFee DECIMAL(10, 2) NOT NULL,
    ReservationalStatus ENUM('Pending', 'Confirmed', 'Cancelled', 'Completed') DEFAULT 'Pending',
    RentalStatus ENUM('Not Started', 'Active', 'Returned', 'Overdue') DEFAULT 'Not Started',
    
    -- Relationships & Referential Integrity
    CONSTRAINT FK_Reservation_Customer FOREIGN KEY (CustomerID) 
        REFERENCES Customers(CustomerID) ON DELETE RESTRICT ON UPDATE CASCADE,
        
    CONSTRAINT FK_Reservation_Vehicle FOREIGN KEY (VehicleID) 
        REFERENCES Vehicles(VehicleID) ON DELETE RESTRICT ON UPDATE CASCADE,
        
    CONSTRAINT FK_Reservation_User FOREIGN KEY (ProcessedByUserID) 
        REFERENCES Users(UserID) ON DELETE RESTRICT ON UPDATE CASCADE
);

-- ==========================================
-- 6. MOCK/SEED DATA FOR IMMEDIATE TESTING
-- ==========================================

-- Insert Default System Users (Passwords are text representations for setup)
INSERT INTO Users (Username, Password, Role) VALUES
('admin', '$2a$10$X/r9XJzOQvQpZ0iMvR7Uuek7V9FwGvG0y5fUu1234567890abcdef', 'Admin'),
('agent01', '$2a$10$X/r9XJzOQvQpZ0iMvR7Uuek7V9FwGvG0y5fUu1234567890abcdef', 'Agent');

-- Insert Sample Customers
INSERT INTO Customers (FullName, NationalID, Phone, Email, Address) VALUES
('Jean Paul Mutabazi', '1199580012345089', '+250788123456', 'mutabazi@email.com', 'Kigali, Nyarugenge'),
('Alice Marie Uwase', '1199880054321077', '+250788654321', 'uwase.alice@email.com', 'Kigali, Gasabo');

-- Insert Sample Vehicles
INSERT INTO Vehicles (PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status) VALUES
('RAA 123 A', 'Toyota', 'RAV4', 2022, 'SUV', 28500000.00, 'Available'),
('RAC 789 C', 'Hyundai', 'Elantra', 2021, 'Sedan', 19000000.00, 'Available'),
('RAD 456 D', 'Ford', 'Ranger', 2023, 'Truck', 35000000.00, 'Maintenance');

-- Insert Sample Pending Reservation
INSERT INTO Reservations (CustomerID, VehicleID, ProcessedByUserID, StartDate, EndDate, RentalFee, ReservationalStatus, RentalStatus) VALUES
(1, 1, 2, '2026-06-10', '2026-06-15', 250000.00, 'Pending', 'Not Started');