#!/bin/bash
set -euo pipefail

VITE_APP_URL=/api npm run build
cd build
scp  -i "/Users/yash/.ssh/ssh-key-2026-03-03.key" -r . ubuntu@80.225.251.106:/home/ubuntu/build/landing_page/
ssh  -i "/Users/yash/.ssh/ssh-key-2026-03-03.key"  ubuntu@80.225.251.106  "sudo rsync -av --progress ~/build/landing_page/ /var/www/landing_page/" 