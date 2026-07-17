const activitiesService = require('../services/activities.service');

const list = async (req, res, next) => {
  try {
    res.json(await activitiesService.list(req.query));
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    res.json(await activitiesService.create(req.body));
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    res.json(await activitiesService.update(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    res.json(await activitiesService.remove(req.params.id));
  } catch (err) {
    next(err);
  }
};

module.exports = { list, create, update, remove };
