const { all, get, run } = require('../utils/dbAsync');

const list = async ({ limit = 10, offset = 0, category_id, year, search }) => {
  let sql = `SELECT a.*, c.name as category_name FROM activities a LEFT JOIN categories c ON a.category_id = c.id WHERE 1=1`;
  const params = [];
  if (category_id) { sql += ` AND a.category_id = ?`; params.push(category_id); }
  if (year) { sql += ` AND a.event_date LIKE ?`; params.push(`${year}-%`); }
  if (search) { sql += ` AND (a.title LIKE ? OR a.description LIKE ?)`; params.push(`%${search}%`, `%${search}%`); }
  sql += ` ORDER BY a.event_date DESC LIMIT ? OFFSET ?`;
  params.push(limit, offset);

  const rows = await all(sql, params);
  const countRow = await get('SELECT count(*) as total FROM activities');
  return { data: rows, total: countRow ? countRow.total : 0 };
};

const create = async (data) => {
  const { title, cover_image, description, content, event_date, event_location, category_id, organizer, status } = data;
  const sql = `INSERT INTO activities (title, cover_image, description, content, event_date, event_location, category_id, organizer, status) VALUES (?,?,?,?,?,?,?,?,?)`;
  const { lastID } = await run(sql, [title, cover_image, description, content, event_date, event_location, category_id, organizer, status]);
  return { id: lastID };
};

const update = async (id, data) => {
  const { title, cover_image, description, content, event_date, event_location, category_id, organizer, status } = data;
  const sql = `UPDATE activities SET title=?, cover_image=?, description=?, content=?, event_date=?, event_location=?, category_id=?, organizer=?, status=? WHERE id=?`;
  const { changes } = await run(sql, [title, cover_image, description, content, event_date, event_location, category_id, organizer, status, id]);
  return { id: Number(id), changes };
};

const remove = async (id) => {
  const { changes } = await run('DELETE FROM activities WHERE id = ?', [id]);
  return { id: Number(id), changes };
};

module.exports = { list, create, update, remove };
