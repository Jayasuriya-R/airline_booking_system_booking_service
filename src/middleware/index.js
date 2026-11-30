module.exports = {
  ...require('./error-handler'), // notFound, errorHandler
  UserMiddleware: require('./user-middleware') // validateSignup
};
