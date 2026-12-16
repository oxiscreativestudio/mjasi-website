module.exports = {
  apps: [{
    name: "jbl",
    cwd: __dirname,
    script: "node_modules/next/dist/bin/next", 
    args: "start -p 4000",
    interpreter: "/home/app/.nvm/versions/node/v22.22.0/bin/node",
    exec_mode: "fork",
    instances: 1,
    env: { NODE_ENV: "production" }
  }]
};
