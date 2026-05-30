const morgan = require('morgan');

// Custom morgan format
morgan.token('body', (req) => {
  if (req.method !== 'GET' && req.method !== 'DELETE') {
    return JSON.stringify(req.body);
  }
});

const logger = morgan(
  ':method :url :status :res[content-length] - :response-time ms :body',
  {
    skip: (req, res) => process.env.NODE_ENV === 'test',
  }
);

module.exports = logger;
