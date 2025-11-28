import pool from "../config/db.js";

export const findUserByEmail = async (email) => {
  const res = await pool.query(
    "SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1",
    [email]
  );
  return res.rows[0];
};

export const createUser = async (name, email, password_hash) => {
  const res = await pool.query(
    "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, created_at",
    [name, email, password_hash]
  );
  return res.rows[0];
};

export const getAllUsers = async () => {
  const res = await pool.query(
    "SELECT id, name, email, created_at FROM users ORDER BY id DESC"
  );
  return res.rows;
};

export const getUserById = async (id) => {
  const res = await pool.query(
    "SELECT id, name, email, created_at FROM users WHERE id = $1",
    [id]
  );
  return res.rows[0];
};

export const updateUserById = async (id, name, email) => {
  const res = await pool.query(
    "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email, created_at",
    [name, email, id]
  );
  return res.rows[0];
};

export const deleteUserById = async (id) => {
  await pool.query("DELETE FROM users WHERE id = $1", [id]);
  return;
};
