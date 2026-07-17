const { all, run } = require('../utils/dbAsync');

const list = () =>
  all(`SELECT n.*, c.name as category_name FROM news n LEFT JOIN categories c ON n.category_id = c.id ORDER BY n.publish_date DESC`);

const create = async (data) => {
  const { title, thumbnail, content, category_id, publish_date, author, tags } = data;
  const sql = `INSERT INTO news (title, thumbnail, content, category_id, publish_date, author, tags) VALUES (?,?,?,?,?,?,?)`;
  const { lastID } = await run(sql, [title, thumbnail, content, category_id, publish_date, author, tags]);
  return { id: lastID };
};

const update = async (id, data) => {
  const { title, thumbnail, content, category_id, publish_date, author, tags } = data;
  const sql = `UPDATE news SET title=?, thumbnail=?, content=?, category_id=?, publish_date=?, author=?, tags=? WHERE id=?`;
  const { changes } = await run(sql, [title, thumbnail, content, category_id, publish_date, author, tags, id]);
  return { id: Number(id), changes };
};

const remove = async (id) => {
  const { changes } = await run('DELETE FROM news WHERE id = ?', [id]);
  return { id: Number(id), changes };
};

module.exports = { list, create, update, remove };
