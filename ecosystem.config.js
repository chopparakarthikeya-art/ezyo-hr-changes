// PM2 process file:  pm2 start ecosystem.config.js
module.exports = { apps: [{ name: 'ezyo', script: 'src/server.js', node_args: '--no-warnings', instances: 1, env: { NODE_ENV: 'production', PORT: 3000 } }] };
