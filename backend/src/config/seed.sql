-- ============================================
-- SMART PARKING SYSTEM SEED DATA
-- PostgreSQL
-- ============================================

-- Truncate existing data to allow clean re-seeding
TRUNCATE TABLE activity_logs, notifications, payments, reservations, parking_sessions, vehicles, parking_slots, sensors, users RESTART IDENTITY CASCADE;

-- 1. SEED USERS
-- Password hashes correspond to 'password123' hashed with bcrypt
INSERT INTO users (email, password_hash, name, role, phone) VALUES
('admin@smartparking.com', '$2b$10$EpjJN/9aY6l3K8B1w/mTEeFfB7eK97zN4L/wJtI2E8eXG4m9C/cK2', 'Admin System', 'admin', '+15550100'),
('operator1@smartparking.com', '$2b$10$EpjJN/9aY6l3K8B1w/mTEeFfB7eK97zN4L/wJtI2E8eXG4m9C/cK2', 'John Operator', 'operator', '+15550101'),
('john.doe@example.com', '$2b$10$EpjJN/9aY6l3K8B1w/mTEeFfB7eK97zN4L/wJtI2E8eXG4m9C/cK2', 'John Doe', 'customer', '+15550201'),
('jane.smith@example.com', '$2b$10$EpjJN/9aY6l3K8B1w/mTEeFfB7eK97zN4L/wJtI2E8eXG4m9C/cK2', 'Jane Smith', 'customer', '+15550202'),
('bob.johnson@example.com', '$2b$10$EpjJN/9aY6l3K8B1w/mTEeFfB7eK97zN4L/wJtI2E8eXG4m9C/cK2', 'Bob Johnson', 'customer', '+15550203');

-- 2. SEED SENSORS (Create with NULL slot_id first to prevent FK violation)
INSERT INTO sensors (sensor_id, slot_id, sensor_type, status, occupancy_status, battery_level, signal_strength, last_heartbeat) VALUES
('SNS-A-101', NULL, 'IR', 'online', 'occupied', 95, -60, CURRENT_TIMESTAMP - INTERVAL '5 minutes'),
('SNS-A-102', NULL, 'Ultrasonic', 'online', 'available', 88, -72, CURRENT_TIMESTAMP - INTERVAL '4 minutes'),
('SNS-A-103', NULL, 'IR', 'online', 'available', 12, -80, CURRENT_TIMESTAMP - INTERVAL '10 minutes'), -- Low battery
('SNS-A-104', NULL, 'Ultrasonic', 'offline', 'available', 0, -95, CURRENT_TIMESTAMP - INTERVAL '3 days'),       -- Offline
('SNS-B-101', NULL, 'IR', 'online', 'occupied', 91, -58, CURRENT_TIMESTAMP - INTERVAL '2 minutes'),
('SNS-B-102', NULL, 'Ultrasonic', 'online', 'available', 79, -68, CURRENT_TIMESTAMP - INTERVAL '8 minutes'),
('SNS-C-101', NULL, 'IR', 'online', 'occupied', 84, -64, CURRENT_TIMESTAMP - INTERVAL '1 minute'),
('SNS-C-102', NULL, 'Ultrasonic', 'maintenance', 'available', 100, -85, NULL);

-- 3. SEED PARKING SLOTS
INSERT INTO parking_slots (slot_number, floor, zone, status, sensor_id, vehicle_number) VALUES
('A-1-01', 1, 'A', 'available', NULL, NULL),
('A-1-02', 1, 'A', 'occupied', 1, 'ABC-1234'),
('A-1-03', 1, 'A', 'reserved', 2, NULL),
('A-1-04', 1, 'A', 'maintenance', 3, NULL),
('A-2-01', 2, 'A', 'available', 4, NULL),
('B-1-01', 1, 'B', 'occupied', 5, 'XYZ-5678'),
('B-1-02', 1, 'B', 'available', 6, NULL),
('B-1-03', 1, 'B', 'available', NULL, NULL),
('C-1-01', 1, 'C', 'occupied', 7, 'DEF-9012'),
('C-1-02', 1, 'C', 'available', 8, NULL);

-- 3.5 UPDATE SENSORS WITH ASSIGNED SLOT IDs
UPDATE sensors SET slot_id = 2 WHERE sensor_id = 'SNS-A-101';
UPDATE sensors SET slot_id = 3 WHERE sensor_id = 'SNS-A-102';
UPDATE sensors SET slot_id = 4 WHERE sensor_id = 'SNS-A-103';
UPDATE sensors SET slot_id = 5 WHERE sensor_id = 'SNS-A-104';
UPDATE sensors SET slot_id = 6 WHERE sensor_id = 'SNS-B-101';
UPDATE sensors SET slot_id = 7 WHERE sensor_id = 'SNS-B-102';
UPDATE sensors SET slot_id = 9 WHERE sensor_id = 'SNS-C-101';
UPDATE sensors SET slot_id = 10 WHERE sensor_id = 'SNS-C-102';

-- 4. SEED VEHICLES
INSERT INTO vehicles (vehicle_number, owner_name, owner_phone, vehicle_type, vehicle_brand, vehicle_model, vehicle_color, rfid_tag) VALUES
('ABC-1234', 'John Doe', '+15550201', 'EV', 'Tesla', 'Model 3', 'Red', 'RFID-TES-1234'),
('GHI-3456', 'John Doe', '+15550201', 'Car', 'Honda', 'Civic', 'Silver', 'RFID-HON-3456'),
('XYZ-5678', 'Jane Smith', '+15550202', 'Truck', 'Ford', 'F-150', 'Black', 'RFID-FOR-5678'),
('DEF-9012', 'Bob Johnson', '+15550203', 'Bike', 'Yamaha', 'YZF-R3', 'Blue', 'RFID-YAM-9012');

-- 5. SEED PARKING SESSIONS
INSERT INTO parking_sessions (slot_id, vehicle_id, user_id, start_time, end_time, amount, payment_status, status) VALUES
(2, 1, 3, CURRENT_TIMESTAMP - INTERVAL '2 hours', NULL, 0.00, 'pending', 'active'),
(1, 2, 3, CURRENT_TIMESTAMP - INTERVAL '5 hours', CURRENT_TIMESTAMP - INTERVAL '3 hours', 15.50, 'completed', 'completed'),
(6, 3, 4, CURRENT_TIMESTAMP - INTERVAL '1 hour', NULL, 0.00, 'pending', 'active'),
(9, 4, 5, CURRENT_TIMESTAMP - INTERVAL '4 hours', CURRENT_TIMESTAMP - INTERVAL '2 hours', 10.00, 'completed', 'completed');

-- 6. SEED RESERVATIONS
INSERT INTO reservations (user_id, slot_id, vehicle_id, start_time, end_time, status) VALUES
(3, 3, 1, CURRENT_TIMESTAMP + INTERVAL '1 hour', CURRENT_TIMESTAMP + INTERVAL '3 hours', 'confirmed'),
(4, 1, 3, CURRENT_TIMESTAMP + INTERVAL '4 hours', CURRENT_TIMESTAMP + INTERVAL '6 hours', 'pending'),
(5, 9, 4, CURRENT_TIMESTAMP - INTERVAL '4 hours', CURRENT_TIMESTAMP - INTERVAL '2 hours', 'completed'),
(3, 7, 2, CURRENT_TIMESTAMP - INTERVAL '24 hours', CURRENT_TIMESTAMP - INTERVAL '22 hours', 'expired');

-- 7. SEED PAYMENTS
INSERT INTO payments (session_id, reservation_id, amount, payment_method, status, transaction_id, payment_time) VALUES
(2, NULL, 15.50, 'credit_card', 'completed', 'TXN-PARK-001', CURRENT_TIMESTAMP - INTERVAL '3 hours'),
(4, NULL, 10.00, 'wallet', 'completed', 'TXN-PARK-002', CURRENT_TIMESTAMP - INTERVAL '2 hours'),
(NULL, 3, 5.00, 'paypal', 'completed', 'TXN-RES-001', CURRENT_TIMESTAMP - INTERVAL '4 hours');

-- 8. SEED NOTIFICATIONS
INSERT INTO notifications (user_id, title, message, type, is_read) VALUES
(3, 'Reservation Confirmed', 'Your reservation for slot A-1-03 has been confirmed.', 'reservation', FALSE),
(3, 'Low Battery Alert', 'Your vehicle battery is charged, but the slot sensor battery is low.', 'system', TRUE),
(4, 'Session Started', 'Your parking session in slot B-1-01 has started.', 'session', FALSE),
(5, 'Payment Successful', 'Payment of $10.00 for session was successful.', 'payment', TRUE);

-- 9. SEED ACTIVITY LOGS
INSERT INTO activity_logs (user_id, action, details, ip_address) VALUES
(1, 'SYSTEM_STARTUP', 'Database initialized and seeded.', '127.0.0.1'),
(3, 'USER_LOGIN', 'Customer John Doe logged in.', '192.168.1.50'),
(3, 'CREATE_RESERVATION', 'Created reservation for slot A-1-03.', '192.168.1.50'),
(2, 'UPDATE_SENSOR', 'Sensor SNS-A-104 status set to offline.', '192.168.1.55');
