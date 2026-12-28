const crud = require('../utils/crud');
const db = require('../config/database');
const v = require('../utils/validate');

module.exports = crud({
  table: 'products',
  label: 'Product',
  select: `SELECT t.*, c.name AS category_name, c.description AS category_description
           FROM products t JOIN categories c ON c.id = t.category_id`,
  filter: ({ search, category_id }) => {
    const where = [];
    const params = [];
    if (search) {
      where.push('t.name LIKE ?');
      params.push(`%${String(search).replace(/[\\%_]/g, '\\$&')}%`);
    }
    if (category_id !== undefined) {
      where.push('t.category_id = ?');
      params.push(v.id(category_id, 'category_id'));
    }
    return { where, params };
  },
  validate: async (body) => {
    const { price, stock } = body;
    if (typeof price !== 'number' || price < 0 || price > 99999999.99) v.fail(400, 'price must be a number from 0 to 99999999.99');
    if (!Number.isInteger(stock) || stock < 0 || stock > 2147483647) v.fail(400, 'stock must be a whole number, 0 or more');
    const category_id = v.id(body.category_id, 'category_id');
    const [rows] = await db.execute('SELECT id FROM categories WHERE id = ?', [category_id]);
    if (!rows.length) v.fail(400, 'category_id does not exist');
    return {
      name: v.text(body.name, 'name', 150),
      description: v.optionalText(body.description, 'description', 1000),
      price,
      stock,
      image: v.optionalText(body.image, 'image', 255),
      category_id,
    };
  },
});
