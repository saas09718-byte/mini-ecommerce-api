const crud = require('../utils/crud');
const v = require('../utils/validate');

module.exports = crud({
  table: 'users',
  label: 'User',
  validate: (body) => {
    const name = v.text(body.name, 'name', 100);
    const email = v.text(body.email, 'email', 150).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) v.fail(400, 'email is not valid');
    return { name, email };
  },
});
