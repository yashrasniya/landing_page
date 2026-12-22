#!/bin/bash
set -euo pipefail

# SSH key: defaults to the original key, override with SSH_KEY=/path/to/key ./deploy.sh
SSH_KEY="${SSH_KEY:-/Users/yash/.ssh/ssh-key-2026-03-03.key}"

VITE_APP_URL=/api npm run build
cd build
scp  -i "$SSH_KEY" -r . ubuntu@80.225.251.106:/home/ubuntu/build/landing_page/
ssh  -i "$SSH_KEY"  ubuntu@80.225.251.106  "sudo rsync -av --progress ~/build/landing_page/ /var/www/landing_page/" 