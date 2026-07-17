const { all, run } = require('../utils/dbAsync');

const list = () => all(`SELECT * FROM honored_people ORDER BY created_at DESC`);

const create = async (data) => {
  const { full_name, position, avatar, biography, achievements } = data;
  const sql = `INSERT INTO honored_people (full_name, position, avatar, biography, achievements) VALUES (?,?,?,?,?)`;
  const { lastID } = await run(sql, [full_name, position, avatar, biography, achievements]);
  return { id: lastID };
};

const update = async (id, data) => {
  const { full_name, position, avatar, biography, achievements } = data;
  const sql = `UPDATE honored_people SET full_name=?, position=?, avatar=?, biography=?, achievements=? WHERE id=?`;
  const { changes } = await run(sql, [full_name, position, avatar, biography, achievements, id]);
  return { id: Number(id), changes };
};

const remove = async (id) => {
  const { changes } = await run('DELETE FROM honored_people WHERE id = ?', [id]);
  return { id: Number(id), changes };
};

module.exports = { list, create, update, remove };
