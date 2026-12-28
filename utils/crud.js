const express = require('express');
const db = require('../config/database');
const v = require('./validate');

// Builds the five CRUD routes shared by all three modules.
// Table and column names come from our own code, never from the request.
module.exports = ({ table, label, validate, select = `SELECT * FROM ${table} t`, filter }) => {
  const router = express.Router();

  const findById = async (rawId) => {
    const [rows] = await db.execute(`${select} WHERE t.id = ?`, [v.id(rawId)]);
    if (!rows.length) v.fail(404, `${label} not found`);
    return rows[0];
  };

  router.get('/', async (req, res) => {
    const { where = [], params = [] } = filter ? filter(req.query) : {};
    const clause = where.length ? ` WHERE ${where.join(' AND ')}` : '';
    const [rows] = await db.execute(`${select}${clause} ORDER BY t.id`, params);
    res.json({ success: true, data: rows });
  });

  router.get('/:id', async (req, res) => {
    res.json({ success: true, data: await findById(req.params.id) });
  });

  router.post('/', async (req, res) => {
    const data = await validate(req.body ?? {});
    const cols = Object.keys(data);
    const [result] = await db.execute(
      `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`,
      Object.values(data)
    );
    res.status(201).json({ success: true, data: await findById(result.insertId) });
  });

  router.put('/:id', async (req, res) => {
    const current = await findById(req.params.id);
    const data = await validate(req.body ?? {});
    const set = Object.keys(data).map((c) => `${c} = ?`).join(', ');
    await db.execute(`UPDATE ${table} SET ${set} WHERE id = ?`, [...Object.values(data), current.id]);
    res.json({ success: true, data: await findById(current.id) });
  });

  router.delete('/:id', async (req, res) => {
    const current = await findById(req.params.id);
    await db.execute(`DELETE FROM ${table} WHERE id = ?`, [current.id]);
    res.json({ success: true, message: `${label} deleted` });
  });

  return router;
};
