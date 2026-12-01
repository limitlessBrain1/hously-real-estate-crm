import { pool } from '../config/db.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Get public showcase properties for landing page (up to 3 available properties)
 * Accessible without authentication
 */
export const getPublicShowcaseProperties = asyncHandler(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT id, title, property_type, listing_type, location, price, bedrooms, area, status, images, featured, created_at
     FROM properties
     WHERE status = 'Available'
     ORDER BY featured DESC, created_at DESC
     LIMIT 3`
  );
  res.json({ success: true, data: rows });
});

/**
 * Get all properties - optionally could add pagination/filtering later
 */
export const getAllProperties = asyncHandler(async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM properties');
  res.json({ success: true, data: rows });
});

export const getPropertyById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.query('SELECT * FROM properties WHERE id = ?', [id]);
  if (rows.length === 0) {
    return res.status(404).json({ success: false, message: 'Property not found' });
  }
  res.json({ success: true, data: rows[0] });
});

export const createProperty = asyncHandler(async (req, res) => {
  const {
    title,
    property_type,
    listing_type = 'Buy',
    location,
    price,
    bedrooms = 0,
    area,
    description = null,
    status = 'Available',
    images = null,
    featured = false,
  } = req.body;

  const [result] = await pool.query(
    `INSERT INTO properties (title, property_type, listing_type, location, price, bedrooms, area, description, status, images, featured, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      property_type,
      listing_type,
      location,
      price,
      bedrooms,
      area,
      description,
      status,
      images ? JSON.stringify(images) : null,
      featured,
      req.user.id,
    ]
  );
  const insertedId = result.insertId;
  const [newRows] = await pool.query('SELECT * FROM properties WHERE id = ?', [insertedId]);
  res.status(201).json({ success: true, data: newRows[0] });
});

export const updateProperty = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const fields = [];
  const values = [];
  const allowed = [
    'title',
    'property_type',
    'listing_type',
    'location',
    'price',
    'bedrooms',
    'area',
    'description',
    'status',
    'images',
    'featured',
  ];
  for (const key of allowed) {
    if (key in req.body) {
      fields.push(`${key} = ?`);
      const val = key === 'images' && req.body[key] ? JSON.stringify(req.body[key]) : req.body[key];
      values.push(val);
    }
  }
  if (fields.length === 0) {
    return res.status(400).json({ success: false, message: 'No valid fields to update' });
  }
  values.push(id);
  const sql = `UPDATE properties SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  await pool.query(sql, values);
  const [updatedRows] = await pool.query('SELECT * FROM properties WHERE id = ?', [id]);
  res.json({ success: true, data: updatedRows[0] });
});

export const deleteProperty = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [result] = await pool.query('DELETE FROM properties WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: 'Property not found' });
  }
  res.json({ success: true, message: 'Property deleted' });
});

/**
 * Upload multiple property images
 * POST /api/properties/upload-images
 */
export const uploadImages = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'No image files provided.'
    });
  }

  // Construct absolute/relative URLs accessible by the frontend
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const uploadedUrls = req.files.map(file => `${baseUrl}/uploads/properties/${file.filename}`);

  res.status(200).json({
    success: true,
    message: `${req.files.length} image(s) uploaded successfully.`,
    urls: uploadedUrls,
    files: req.files.map(f => ({
      originalName: f.originalname,
      filename: f.filename,
      size: f.size,
      mimetype: f.mimetype,
      url: `${baseUrl}/uploads/properties/${f.filename}`
    }))
  });
});
