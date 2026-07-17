const { all } = require('../utils/dbAsync');

const list = (type) => {
  let sql = 'SELECT * FROM categories';
  const params = [];
  if (type) {
    sql += ' WHERE type = ?';
    params.push(type);
  }
  return all(sql, params);
};

module.exports = { list };
