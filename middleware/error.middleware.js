module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;
  if (err.code === 'ER_DUP_ENTRY') [status, message] = [409, 'Email already exists'];
  else if (err.code === 'ER_ROW_IS_REFERENCED_2') [status, message] = [409, 'Category still has products'];
  else if (err.type === 'entity.parse.failed') message = 'Invalid JSON body';
  if (status === 500) {
    console.error(err);
    message = 'Internal server error';
  }
  res.status(status).json({ success: false, message });
};
