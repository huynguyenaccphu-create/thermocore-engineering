const awardsService = require('../services/awards.service');

const list = async (req, res, next) => {
  try {
    res.json(await awardsService.list());
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    res.json(await awardsService.create(req.body));
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    res.json(await awardsService.update(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    res.json(await awardsService.remove(req.params.id));
  } catch (err) {
    next(err);
  }
};

module.exports = { list, create, update, remove };
