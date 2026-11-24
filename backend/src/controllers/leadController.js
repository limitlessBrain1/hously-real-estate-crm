import { pool } from '../config/db.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getAllLeads = asyncHandler(async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM leads');
  res.json({ success: true, data: rows });
});

export const getLeadById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.query('SELECT * FROM leads WHERE id = ?', [id]);
  if (rows.length === 0) {
    return res.status(404).json({ success: false, message: 'Lead not found' });
  }
  res.json({ success: true, data: rows[0] });
});

export const createLead = asyncHandler(async (req, res) => {
  const {
    customer_name,
    phone,
    email = null,
    source = 'Website',
    assigned_executive = null,
    priority = 'Medium',
    stage = 'New',
    budget = 0,
    remarks = null,
  } = req.body;

  const [result] = await pool.query(
    `INSERT INTO leads (customer_name, phone, email, source, assigned_executive, priority, stage, budget, remarks, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      customer_name,
      phone,
      email,
      source,
      assigned_executive,
      priority,
      stage,
      budget,
      remarks,
      req.user.id,
    ]
  );
  const insertedId = result.insertId;
  const [newRows] = await pool.query('SELECT * FROM leads WHERE id = ?', [insertedId]);
  res.status(201).json({ success: true, data: newRows[0] });
});

export const updateLead = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const fields = [];
  const values = [];
  const allowed = [
    'customer_name',
    'phone',
    'email',
    'source',
    'assigned_executive',
    'priority',
    'stage',
    'budget',
    'remarks',
  ];
  for (const key of allowed) {
    if (key in req.body) {
      fields.push(`${key} = ?`);
      values.push(req.body[key]);
    }
  }
  if (fields.length === 0) {
    return res.status(400).json({ success: false, message: 'No valid fields to update' });
  }
  values.push(id);
  const sql = `UPDATE leads SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  await pool.query(sql, values);
  const [updatedRows] = await pool.query('SELECT * FROM leads WHERE id = ?', [id]);
  res.json({ success: true, data: updatedRows[0] });
});

export const deleteLead = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [result] = await pool.query('DELETE FROM leads WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: 'Lead not found' });
  }
  res.json({ success: true, message: 'Lead deleted' });
});
