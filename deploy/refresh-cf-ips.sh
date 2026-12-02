#!/usr/bin/env bash
# Allow HTTP(S) only from Cloudflare's edge. Safe to re-run (e.g. weekly
# cron): rules tagged "cloudflare" are rebuilt from the published ranges.
set -euo pipefail

ranges="$(curl -fsS https://www.cloudflare.com/ips-v4; echo; curl -fsS https://www.cloudflare.com/ips-v6)"
if [ "$(echo "$ranges" | grep -c /)" -lt 10 ]; then
  echo "Cloudflare range list looks wrong; leaving firewall unchanged" >&2
  exit 1
fi

# Delete old tagged rules (highest number first so numbering stays valid).
ufw status numbered | { grep 'cloudflare' || true; } | sed -E 's/^\[ *([0-9]+)\].*/\1/' | sort -rn |
  while read -r n; do ufw --force delete "$n"; done

for cidr in $ranges; do
  ufw allow proto tcp from "$cidr" to any port 80,443 comment cloudflare >/dev/null
done
echo "ufw: $(ufw status | grep -c cloudflare) Cloudflare rules active"
