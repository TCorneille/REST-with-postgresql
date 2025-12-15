const pool = require("../../db");

/**
 * GET all students
 * GET /students
 */
const getStudents = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM students");
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * GET one student by ID
 * GET /students/:id
 */
const getStudentById = async (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM students WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * CREATE student
 * POST /students
 */
const createStudent = async (req, res) => {
  if (!req.body) {
    return res.status(400).json({ error: "Request body is missing" });
  }

  const { name, email, age, dob } = req.body;

  if (!name || !email || !age || !dob) {
    return res.status(400).json({
      error: "name, email, age, and dob are required"
    });
  }

  try {
    const result = await pool.query(
      "INSERT INTO students (name, email, age, dob) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, email, age, dob]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * UPDATE student
 * PUT /students/:id
 */
const updateStudent = async (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }

  if (!req.body) {
    return res.status(400).json({ error: "Request body is missing" });
  }

  const { name, email, age, dob } = req.body;

  try {
    const result = await pool.query(
      "UPDATE students SET name=$1, email=$2, age=$3, dob=$4 WHERE id=$5 RETURNING *",
      [name, email, age, dob, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * DELETE student
 * DELETE /students/:id
 */
const deleteStudent = async (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }

  try {
    const result = await pool.query(
      "DELETE FROM students WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
