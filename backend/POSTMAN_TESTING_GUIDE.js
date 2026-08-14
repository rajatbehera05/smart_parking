/**
 * ============================================
 * POSTMAN TESTING GUIDE
 * Parking Slot Management API
 * ============================================
 */

/**
 * BASE URL: http://localhost:5000/api/parking
 * 
 * Make sure your backend server is running:
 * - cd backend
 * - npm start
 */

const testGuide = {
  // ===========================================
  // 1. CREATE A NEW PARKING SLOT
  // ===========================================
  test1: {
    title: "Create a new parking slot",
    method: "POST",
    url: "http://localhost:5000/api/parking",
    headers: {
      "Content-Type": "application/json",
    },
    body: {
      slot_number: "A-1-01",
      floor: 1,
      zone: "A",
      status: "available",
      sensor_id: null,
      vehicle_number: null,
    },
    expectedStatus: 201,
    expectedResponse: {
      success: true,
      message: "Parking slot created successfully",
      data: {
        id: 1,
        slot_number: "A-1-01",
        floor: 1,
        zone: "A",
        status: "available",
        sensor_id: null,
        vehicle_number: null,
        created_at: "2024-01-15T10:30:00Z",
        updated_at: "2024-01-15T10:30:00Z",
      },
    },
  },

  // ===========================================
  // 2. CREATE ANOTHER SLOT (OCCUPIED)
  // ===========================================
  test2: {
    title: "Create an occupied parking slot",
    method: "POST",
    url: "http://localhost:5000/api/parking",
    headers: {
      "Content-Type": "application/json",
    },
    body: {
      slot_number: "A-1-02",
      floor: 1,
      zone: "A",
      status: "occupied",
      sensor_id: 101,
      vehicle_number: "ABC-1234",
    },
    expectedStatus: 201,
    notes: "This slot has a vehicle parked",
  },

  // ===========================================
  // 3. CREATE SLOTS IN DIFFERENT ZONES
  // ===========================================
  test3: {
    title: "Create slots in zone B and C",
    method: "POST",
    url: "http://localhost:5000/api/parking",
    bodies: [
      {
        slot_number: "B-1-01",
        floor: 1,
        zone: "B",
        status: "available",
      },
      {
        slot_number: "B-2-01",
        floor: 2,
        zone: "B",
        status: "reserved",
      },
      {
        slot_number: "C-1-01",
        floor: 1,
        zone: "C",
        status: "maintenance",
      },
    ],
    expectedStatus: 201,
    notes: "Create multiple slots one by one",
  },

  // ===========================================
  // 4. GET ALL PARKING SLOTS
  // ===========================================
  test4: {
    title: "Get all parking slots",
    method: "GET",
    url: "http://localhost:5000/api/parking",
    headers: {
      "Content-Type": "application/json",
    },
    expectedStatus: 200,
    expectedResponse: {
      success: true,
      count: 5,
      data: [
        {
          id: 1,
          slot_number: "A-1-01",
          floor: 1,
          zone: "A",
          status: "available",
          sensor_id: null,
          vehicle_number: null,
          created_at: "2024-01-15T10:30:00Z",
          updated_at: "2024-01-15T10:30:00Z",
        },
        // ... more slots
      ],
    },
  },

  // ===========================================
  // 5. GET SLOTS WITH FILTERS
  // ===========================================
  test5: {
    title: "Get all slots in zone A",
    method: "GET",
    url: "http://localhost:5000/api/parking?zone=A",
    expectedStatus: 200,
    notes: "Query parameter: zone=A",
  },

  test5b: {
    title: "Get available slots on floor 1",
    method: "GET",
    url: "http://localhost:5000/api/parking?floor=1&status=available",
    expectedStatus: 200,
    notes: "Query parameters: floor=1&status=available",
  },

  test5c: {
    title: "Get all available slots",
    method: "GET",
    url: "http://localhost:5000/api/parking?status=available",
    expectedStatus: 200,
    notes: "Query parameter: status=available",
  },

  test5d: {
    title: "Get occupied slots in zone B",
    method: "GET",
    url: "http://localhost:5000/api/parking?zone=B&status=occupied",
    expectedStatus: 200,
    notes: "Multiple filters work together",
  },

  // ===========================================
  // 6. GET A SPECIFIC SLOT BY ID
  // ===========================================
  test6: {
    title: "Get parking slot by ID",
    method: "GET",
    url: "http://localhost:5000/api/parking/1",
    headers: {
      "Content-Type": "application/json",
    },
    expectedStatus: 200,
    expectedResponse: {
      success: true,
      data: {
        id: 1,
        slot_number: "A-1-01",
        floor: 1,
        zone: "A",
        status: "available",
        sensor_id: null,
        vehicle_number: null,
        created_at: "2024-01-15T10:30:00Z",
        updated_at: "2024-01-15T10:30:00Z",
      },
    },
    notes: "Replace 1 with actual ID",
  },

  // ===========================================
  // 7. UPDATE A PARKING SLOT
  // ===========================================
  test7: {
    title: "Update a parking slot (mark as occupied)",
    method: "PUT",
    url: "http://localhost:5000/api/parking/1",
    headers: {
      "Content-Type": "application/json",
    },
    body: {
      slot_number: "A-1-01",
      floor: 1,
      zone: "A",
      status: "occupied",
      sensor_id: 102,
      vehicle_number: "XYZ-9876",
    },
    expectedStatus: 200,
    expectedResponse: {
      success: true,
      message: "Parking slot updated successfully",
      data: {
        id: 1,
        slot_number: "A-1-01",
        floor: 1,
        zone: "A",
        status: "occupied",
        sensor_id: 102,
        vehicle_number: "XYZ-9876",
        created_at: "2024-01-15T10:30:00Z",
        updated_at: "2024-01-15T11:45:00Z",
      },
    },
  },

  // ===========================================
  // 8. MARK SLOT AS AVAILABLE
  // ===========================================
  test8: {
    title: "Mark slot as available (vehicle left)",
    method: "PUT",
    url: "http://localhost:5000/api/parking/1",
    headers: {
      "Content-Type": "application/json",
    },
    body: {
      slot_number: "A-1-01",
      floor: 1,
      zone: "A",
      status: "available",
      sensor_id: null,
      vehicle_number: null,
    },
    expectedStatus: 200,
    notes: "Clear vehicle_number and sensor_id when marking available",
  },

  // ===========================================
  // 9. GET STATISTICS
  // ===========================================
  test9: {
    title: "Get parking slot statistics",
    method: "GET",
    url: "http://localhost:5000/api/parking/statistics",
    headers: {
      "Content-Type": "application/json",
    },
    expectedStatus: 200,
    expectedResponse: {
      success: true,
      data: {
        total_slots: 5,
        available: 3,
        occupied: 1,
        reserved: 1,
        maintenance: 0,
      },
    },
    notes: "Shows count of slots in each status",
  },

  // ===========================================
  // 10. GET AVAILABLE SLOTS BY ZONE
  // ===========================================
  test10: {
    title: "Get available slots in zone A",
    method: "GET",
    url: "http://localhost:5000/api/parking/available/A",
    headers: {
      "Content-Type": "application/json",
    },
    expectedStatus: 200,
    expectedResponse: {
      success: true,
      count: 2,
      data: [
        {
          id: 1,
          slot_number: "A-1-01",
          floor: 1,
          zone: "A",
          status: "available",
          sensor_id: null,
          vehicle_number: null,
          created_at: "2024-01-15T10:30:00Z",
          updated_at: "2024-01-15T10:30:00Z",
        },
      ],
    },
    notes: "Only returns 'available' slots",
  },

  // ===========================================
  // 11. DELETE A PARKING SLOT
  // ===========================================
  test11: {
    title: "Delete a parking slot",
    method: "DELETE",
    url: "http://localhost:5000/api/parking/5",
    headers: {
      "Content-Type": "application/json",
    },
    expectedStatus: 200,
    expectedResponse: {
      success: true,
      message: "Parking slot deleted successfully",
      data: { id: 5 },
    },
    notes: "Replace 5 with actual ID",
  },

  // ===========================================
  // ERROR TESTING
  // ===========================================

  error1: {
    title: "ERROR: Missing required field (floor)",
    method: "POST",
    url: "http://localhost:5000/api/parking",
    body: {
      slot_number: "TEST-01",
      zone: "A",
      status: "available",
    },
    expectedStatus: 400,
    expectedResponse: {
      success: false,
      message: "Validation error",
      errors: ["Floor is required"],
    },
  },

  error2: {
    title: "ERROR: Invalid status",
    method: "POST",
    url: "http://localhost:5000/api/parking",
    body: {
      slot_number: "TEST-02",
      floor: 1,
      zone: "A",
      status: "unknown",
    },
    expectedStatus: 400,
    expectedResponse: {
      success: false,
      message: "Validation error",
      errors: ["Status must be one of: available, occupied, reserved, maintenance"],
    },
  },

  error3: {
    title: "ERROR: Duplicate slot number",
    method: "POST",
    url: "http://localhost:5000/api/parking",
    body: {
      slot_number: "A-1-01", // Already exists
      floor: 1,
      zone: "A",
      status: "available",
    },
    expectedStatus: 409,
    expectedResponse: {
      success: false,
      message: "Slot number 'A-1-01' already exists. Please use a unique slot number.",
    },
  },

  error4: {
    title: "ERROR: Slot not found",
    method: "GET",
    url: "http://localhost:5000/api/parking/999",
    expectedStatus: 404,
    expectedResponse: {
      success: false,
      message: "Parking slot with ID 999 not found",
    },
  },

  error5: {
    title: "ERROR: Invalid ID",
    method: "GET",
    url: "http://localhost:5000/api/parking/abc",
    expectedStatus: 400,
    expectedResponse: {
      success: false,
      message: "Valid ID is required",
    },
  },
};

/**
 * ============================================
 * HOW TO TEST IN POSTMAN
 * ============================================
 * 
 * Step 1: Make sure backend server is running
 * - Open terminal
 * - cd backend
 * - npm start
 * - You should see: "✅ PostgreSQL Connected Successfully"
 * - And: "🚀 Server running on http://localhost:5000"
 * 
 * Step 2: Open Postman
 * - Create new tab or collection
 * 
 * Step 3: Test each endpoint (in order)
 * 
 * Step 4: For POST/PUT requests
 * - Set method to POST or PUT
 * - Set URL
 * - Go to "Body" tab
 * - Select "raw"
 * - Select "JSON" from dropdown
 * - Paste the body JSON
 * - Click "Send"
 * 
 * Step 5: For GET/DELETE requests
 * - Set method to GET or DELETE
 * - Set URL (with query parameters if needed)
 * - Click "Send"
 * 
 * Step 6: Check response
 * - Status code should match expectedStatus
 * - Response body should match expectedResponse structure
 * 
 * ============================================
 * EXPECTED FLOW
 * ============================================
 * 
 * 1. Run: Test 1 (Create slot A-1-01) ✓
 * 2. Run: Test 2 (Create slot A-1-02) ✓
 * 3. Run: Test 3 (Create slots in B and C) ✓
 * 4. Run: Test 4 (Get all slots) - Should return 5 slots ✓
 * 5. Run: Test 5 (Filter by zone) ✓
 * 6. Run: Test 6 (Get slot by ID) ✓
 * 7. Run: Test 7 (Update slot to occupied) ✓
 * 8. Run: Test 8 (Update slot back to available) ✓
 * 9. Run: Test 9 (Get statistics) ✓
 * 10. Run: Test 10 (Get available slots by zone) ✓
 * 11. Run: Test 11 (Delete slot) ✓
 * 12. Run Error Tests (Test each error scenario)
 * 
 * ============================================
 * RESPONSE STATUS CODES
 * ============================================
 * 
 * 200 OK - Successful GET/PUT/DELETE
 * 201 Created - Successful POST
 * 400 Bad Request - Validation error
 * 404 Not Found - Resource not found
 * 409 Conflict - Duplicate slot number
 * 500 Internal Server Error - Server error
 * 
 * ============================================
 * COMMON ISSUES & SOLUTIONS
 * ============================================
 * 
 * Issue: Connection refused at localhost:5000
 * Solution: Make sure backend server is running
 * 
 * Issue: Database connection failed
 * Solution: Check PostgreSQL connection details in src/config/database.js
 * 
 * Issue: Validation error - Floor is required
 * Solution: Add floor field to request body
 * 
 * Issue: Duplicate slot number error
 * Solution: Use a unique slot_number value
 * 
 * Issue: Slot not found error
 * Solution: Verify the ID exists in the database
 */

export default testGuide;
