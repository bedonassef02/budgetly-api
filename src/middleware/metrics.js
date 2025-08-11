const client = require('prom-client');

// Register default metrics (Node.js process metrics)
client.collectDefaultMetrics();

// Define custom metrics for HTTP requests
const httpRequestDurationMicroseconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.003, 0.03, 0.1, 0.3, 1.5, 10],
});

const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'code'],
});

// Middleware to collect metrics
const metricsMiddleware = (req, res, next) => {
  const end = httpRequestDurationMicroseconds.startTimer();

  res.on('finish', () => {
    const route = req.route ? req.route.path : req.path;
    const labels = {
      method: req.method,
      route: route,
      code: res.statusCode,
    };

    httpRequestCounter.inc(labels);
    end(labels);
  });

  next();
};

module.exports = {
  metricsMiddleware,
  register: client.register,
};
