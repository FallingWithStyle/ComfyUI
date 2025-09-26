module.exports = {
  apps: [
    {
      name: 'comfyui',
      script: 'main.py',
      cwd: '/Users/patrick/Documents/Projects/Dev/ComfyUI',
      interpreter: '/Users/patrick/Documents/Projects/Dev/ComfyUI/comfyui-venv/bin/python',
      args: '--listen 0.0.0.0 --port 8188 --verbose INFO',
      env: {
        NODE_ENV: 'production'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '2G',
      error_file: './logs/comfyui-error.log',
      out_file: './logs/comfyui-out.log',
      log_file: './logs/comfyui-combined.log',
      time: true
    }
  ]
};
