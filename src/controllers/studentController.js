const { pool } = require("../config/db");

function validateStudentPayload(body) {
  const { roll_number, full_name, email, phone, department, year } = body || {};
  if (!roll_number || !full_name || !email || !phone || !department || !year) {
    return "All fields (roll_number, full_name, email, phone, department, year) are required.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return "Invalid email format.";
  }
  if (!/^\d{10}$/.test(String(phone).trim())) {
    return "Phone number must be 10 digits.";
  }
  return null;
}

exports.registerStudent = async (req, res) => {
  const validationError = validateStudentPayload(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const { roll_number, full_name, email, phone, department, year } = req.body;
  try {
    const [result] = await pool.execute(
      `INSERT INTO students (roll_number, full_name, email, phone, department, year)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        roll_number.trim().toUpperCase(),
        full_name.trim(),
        email.trim().toLowerCase(),
        phone.trim(),
        department.trim(),
        year.trim(),
      ]
    );

    const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [result.insertId]);
    return res.status(201).json({ success: true, data: rows[0] });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "A student with that roll number or email already exists.",
      });
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudents = async (req, res) => {
  const { search = "", department = "" } = req.query;
  try {
    const conditions = [];
    const params = [];

    if (search.trim()) {
      const term = `%${search.trim()}%`;
      conditions.push("(full_name LIKE ? OR roll_number LIKE ? OR email LIKE ?)");
      params.push(term, term, term);
    }

    if (department.trim() && department.trim() !== "All") {
      conditions.push("department = ?");
      params.push(department.trim());
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await pool.execute(
      `SELECT * FROM students ${whereClause} ORDER BY created_at DESC, id DESC`,
      params
    );

    return res.json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }
    return res.json({ success: true, data: rows[0] });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  const validationError = validateStudentPayload(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const { roll_number, full_name, email, phone, department, year } = req.body;
  try {
    const [result] = await pool.execute(
      `UPDATE students
       SET roll_number = ?, full_name = ?, email = ?, phone = ?, department = ?, year = ?
       WHERE id = ?`,
      [
        roll_number.trim().toUpperCase(),
        full_name.trim(),
        email.trim().toLowerCase(),
        phone.trim(),
        department.trim(),
        year.trim(),
        req.params.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }

    const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [req.params.id]);
    return res.json({ success: true, data: rows[0] });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "A student with that roll number or email already exists.",
      });
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const [result] = await pool.execute("DELETE FROM students WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }
    return res.json({ success: true, message: "Student deleted successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
