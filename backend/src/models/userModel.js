import pool from "../config/database.js";

/**
 * User Model - Handles database operations for users
 */

/**
 * Create a new user
 */
export const createUserModel = async ({ name, email, phone, passwordHash, role = "customer" }) => {
  const query = `
    INSERT INTO users (name, email, phone, password_hash, role)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, name, email, phone, role, created_at, updated_at
  `;
  const values = [name, email, phone, passwordHash, role];
  const result = await pool.query(query, values);
  return result.rows[0];
};

/**
 * Find user by email
 */
export const findUserByEmailModel = async (email) => {
  const query = `
    SELECT id, name, email, phone, password_hash, role, created_at, updated_at
    FROM users
    WHERE email = $1
  `;
  const result = await pool.query(query, [email]);
  return result.rows[0];
};

/**
 * Find user by ID
 */
export const findUserByIdModel = async (id) => {
  const query = `
    SELECT id, name, email, phone, role, created_at, updated_at
    FROM users
    WHERE id = $1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

/**
 * Update user profile
 */
export const updateUserProfileModel = async (id, { name, phone }) => {
  const query = `
    UPDATE users
    SET name = $1, phone = $2, updated_at = CURRENT_TIMESTAMP
    WHERE id = $3
    RETURNING id, name, email, phone, role, created_at, updated_at
  `;
  const values = [name, phone, id];
  const result = await pool.query(query, values);
  return result.rows[0];
};

/**
 * Update user password
 */
export const updateUserPasswordModel = async (id, passwordHash) => {
  const query = `
    UPDATE users
    SET password_hash = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING id, name, email, phone, role, created_at, updated_at
  `;
  const values = [passwordHash, id];
  const result = await pool.query(query, values);
  return result.rows[0];
};
