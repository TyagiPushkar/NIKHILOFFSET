const { spawn } = require('child_process');
const path = require('path');

const mode = process.argv[2] || 'local';
const action = process.argv[3] || 'start';

const ENV_URLS = {
  local: process.env.LOCAL_API_URL || 'http://localhost:8000',
  live: process.env.LIVE_API_URL || 'https://namami-infotech.com/NIKHILOFFSET',
};

const apiBaseUrl = ENV_URLS[mode] || ENV_URLS.local;

console.log(`[NIKHILOFFSET] Running "${action}" in "${mode.toUpperCase()}" mode -> API: ${apiBaseUrl}`);

const reactScriptsBin = require.resolve('react-scripts/bin/react-scripts');
const child = spawn(process.execPath, [reactScriptsBin, action], {
  stdio: 'inherit',
  cwd: path.resolve(__dirname, '..'),
  env: {
    ...process.env,
    REACT_APP_ENV: mode,
    REACT_APP_API_BASE_URL: apiBaseUrl,
  },
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
