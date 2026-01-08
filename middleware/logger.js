function logger(req, res, next) {
    console.log("Request Url:", req.url);
    next();
}

module.exports = logger;