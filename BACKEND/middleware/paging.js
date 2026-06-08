function paginatedResults(model, customQuery = {}) {
  return async (req, res, next) => {
    try {
      let page = parseInt(req.query.page) || 1;
      let limit = parseInt(req.query.limit) || 10;

      if (page < 1) page = 1;
      if (limit < 1) limit = 10;

      const startIndex = (page - 1) * limit;

      const results = {};

      const totalDocuments = await model.countDocuments(customQuery);

      results.total = totalDocuments;
      results.page = page;
      results.limit = limit;

      results.results = await model
        .find(customQuery)
        .limit(limit)
        .skip(startIndex)
        .exec();

      res.paginatedResults = results;

      next();
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
}

module.exports= paginatedResults;