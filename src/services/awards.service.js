const { all, run } = require('../utils/dbAsync');

const list = () =>
  all(`SELECT a.*, c.name as category_name FROM awards a LEFT JOIN categories c ON a.category_id = c.id ORDER BY a.year DESC`);

const create = async (data) => {
  const { award_name, recipient, organization, year, description, image, certificate, category_id } = data;
  const sql = `INSERT INTO awards (award_name, recipient, organization, year, description, image, certificate, category_id) VALUES (?,?,?,?,?,?,?,?)`;
  const { lastID } = await run(sql, [award_name, recipient, organization, year, description, image, certificate, category_id]);
  return { id: lastID };
};

const update = async (id, data) => {
  const { award_name, recipient, organization, year, description, image, certificate, category_id } = data;
  const sql = `UPDATE awards SET award_name=?, recipient=?, organization=?, year=?, description=?, image=?, certificate=?, category_id=? WHERE id=?`;
  const { changes } = await run(sql, [award_name, recipient, organization, year, description, image, certificate, category_id, id]);
  return { id: Number(id), changes };
};

const remove = async (id) => {
  const { changes } = await run('DELETE FROM awards WHERE id = ?', [id]);
  return { id: Number(id), changes };
};

module.exports = { list, create, update, remove };
