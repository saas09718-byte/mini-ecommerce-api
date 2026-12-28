const crud = require('../utils/crud');
const v = require('../utils/validate');

module.exports = crud({
  table: 'categories',
  label: 'Category',
  validate: (body) => ({
    name: v.text(body.name, 'name', 100),
    description: v.optionalText(body.description, 'description', 1000),
  }),
});
