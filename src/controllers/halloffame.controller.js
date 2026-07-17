const halloffameService = require('../services/halloffame.service');

const list = async (req, res, next) => {
  try {
    res.json(await halloffameService.list());
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    res.json(await halloffameService.create(req.body));
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    res.json(await halloffameService.update(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    res.json(await halloffameService.remove(req.params.id));
  } catch (err) {
    next(err);
  }
};

module.exports = { list, create, update, remove };
