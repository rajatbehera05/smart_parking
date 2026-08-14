-- ============================================
-- PARKING SLOT MANAGEMENT MODULE
-- PostgreSQL Database Setup
-- ============================================
-- 
-- Database: smart_parking
-- Run these queries in pgAdmin or psql
-- 

-- Create parking_slots table
CREATE TABLE IF NOT EXISTS parking_slots (
  id SERIAL PRIMARY KEY,
  slot_number VARCHAR(50) UNIQUE NOT NULL,
  floor INTEGER NOT NULL,
  zone VARCHAR(50) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'reserved', 'maintenance')),
  sensor_id INTEGER,
  vehicle_number VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_parking_slots_floor ON parking_slots(floor);
CREATE INDEX IF NOT EXISTS idx_parking_slots_zone ON parking_slots(zone);
CREATE INDEX IF NOT EXISTS idx_parking_slots_status ON parking_slots(status);
CREATE INDEX IF NOT EXISTS idx_parking_slots_slot_number ON parking_slots(slot_number);
CREATE INDEX IF NOT EXISTS idx_parking_slots_vehicle_number ON parking_slots(vehicle_number);

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================
-- Uncomment to insert sample data

-- INSERT INTO parking_slots (slot_number, floor, zone, status, sensor_id, vehicle_number) VALUES
-- ('A-1-01', 1, 'A', 'available', NULL, NULL),
-- ('A-1-02', 1, 'A', 'occupied', 101, 'ABC-1234'),
-- ('A-1-03', 1, 'A', 'reserved', NULL, NULL),
-- ('A-1-04', 1, 'A', 'maintenance', NULL, NULL),
-- ('A-2-01', 2, 'A', 'available', NULL, NULL),
-- ('B-1-01', 1, 'B', 'occupied', 102, 'XYZ-5678'),
-- ('B-1-02', 1, 'B', 'available', NULL, NULL),
-- ('B-1-03', 1, 'B', 'available', NULL, NULL),
-- ('C-1-01', 1, 'C', 'occupied', 103, 'DEF-9012'),
-- ('C-1-02', 1, 'C', 'available', NULL, NULL);

-- ============================================
-- VERIFY TABLE STRUCTURE
-- ============================================
-- Run this to see table details:
-- \d parking_slots
-- 
-- Or:
-- SELECT column_name, data_type, is_nullable 
-- FROM information_schema.columns 
-- WHERE table_name = 'parking_slots';
