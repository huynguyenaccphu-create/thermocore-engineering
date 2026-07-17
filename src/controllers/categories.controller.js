const categoriesService = require('../services/categories.service');

const list = async (req, res, next) => {
  try {
    res.json(await categoriesService.list(req.query.type));
  } catch (err) {
    next(err);
  }
};

module.exports = { list };
