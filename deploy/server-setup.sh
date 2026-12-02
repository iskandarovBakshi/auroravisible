#!/usr/bin/env bash
# One-time Contabo setup (Ubuntu). Run as root from the copied deploy/ dir:
#   sudo DEPLOY_PUBKEY="ssh-ed25519 AAAA... gha-deploy" bash server-setup.sh
set -euo pipefail

: "${DEPLOY_PUBKEY:?set DEPLOY_PUBKEY to the GitHub Actions deploy public key}"
APP_DIR=/opt/stack/apps/aurora
CERTS_DIR=/opt/stack/certs/auroravisible.com
HERE="$(cd "$(dirname "$0")" && pwd)"

echo "==> System updates"
export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get -y upgrade
apt-get -y install ca-certificates curl ufw unattended-upgrades
dpkg-reconfigure -f noninteractive unattended-upgrades

echo "==> Docker Engine + compose plugin"
if ! command -v docker >/dev/null; then
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
  chmod a+r /etc/apt/keyrings/docker.asc
  . /etc/os-release
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu ${UBUNTU_CODENAME:-$VERSION_CODENAME} stable" \
    > /etc/apt/sources.list.d/docker.list
  apt-get update
  apt-get -y install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
fi
systemctl enable --now docker

echo "==> deploy user"
id deploy >/dev/null 2>&1 || useradd -m -s /bin/bash deploy
usermod -aG docker deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
grep -qxF "$DEPLOY_PUBKEY" /home/deploy/.ssh/authorized_keys 2>/dev/null ||
  echo "$DEPLOY_PUBKEY" >> /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys

echo "==> App directory $APP_DIR"
install -d -o deploy -g deploy "$APP_DIR"
install -d -m 750 -o deploy -g deploy "$CERTS_DIR"
install -m 644 -o deploy -g deploy "$HERE/compose.yml" "$HERE/Caddyfile" "$APP_DIR/"
[ -f "$APP_DIR/.env" ] || install -m 600 -o deploy -g deploy /dev/null "$APP_DIR/.env"
install -m 755 "$HERE/refresh-cf-ips.sh" /usr/local/sbin/refresh-cf-ips

echo "==> Firewall"
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
/usr/local/sbin/refresh-cf-ips
ufw --force enable
echo "17 4 * * 1 root /usr/local/sbin/refresh-cf-ips >/var/log/refresh-cf-ips.log 2>&1" \
  > /etc/cron.d/refresh-cf-ips

cat <<DONE

Done. Next:
  1. Put the Cloudflare Origin Certificate in $CERTS_DIR/origin.pem
     and its key in $CERTS_DIR/origin.key (chmod 644 / 640, owner deploy).
  2. Optional: add OPEN_METEO_API_KEY=... to $APP_DIR/.env
  3. Run the GitHub "Deploy" workflow.
DONE
