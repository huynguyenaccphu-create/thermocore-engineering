const newsService = require('../services/news.service');

const list = async (req, res, next) => {
  try {
    res.json(await newsService.list());
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    res.json(await newsService.create(req.body));
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    res.json(await newsService.update(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    res.json(await newsService.remove(req.params.id));
  } catch (err) {
    next(err);
  }
};

module.exports = { list, create, update, remove };
