const fail = (status, message) => {
  throw Object.assign(new Error(message), { status });
};

const id = (value, field = 'id') => {
  if (!/^[1-9]\d*$/.test(String(value))) fail(400, `${field} must be a positive integer`);
  return Number(value);
};

const text = (value, field, max) => {
  if (typeof value !== 'string' || !value.trim()) fail(400, `${field} is required`);
  if (value.trim().length > max) fail(400, `${field} must be at most ${max} characters`);
  return value.trim();
};

const optionalText = (value, field, max) =>
  value === undefined || value === null || value === '' ? null : text(value, field, max);

module.exports = { fail, id, text, optionalText };
