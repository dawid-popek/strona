// PM2 configuration for production deployment
module.exports = {
  apps: [
    {
      name: 'mm-studio',
      script: 'dist/index.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'development',
        PORT: 5000
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: process.env.PORT || 5000
      },
      // Monitoring
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      log_file: './logs/combined.log',
      time: true,
      // Auto restart
      watch: false,
      ignore_watch: ['node_modules', 'logs', 'dist/public'],
      // Memory and CPU limits
      max_memory_restart: '500M',
      // Health monitoring
      min_uptime: '10s',
      max_restarts: 3
    }
  ]
};