const config = {
  port: process.env.PORT || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:8081',
  nodeEnv: process.env.NODE_ENV || 'development',
};

module.exports = config;
