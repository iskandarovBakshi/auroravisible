# Deploying to Contabo: first-time setup and cutover

Traffic flows: visitor → Cloudflare (free proxy, orange cloud) → Caddy on
the VPS (Origin Certificate) → Next.js container on `127.0.0.1:3000`.

## 1. Deploy SSH key (on your Mac)

```sh
ssh-keygen -t ed25519 -f ~/.ssh/aurora_deploy -N "" -C gha-deploy
cat ~/.ssh/aurora_deploy.pub     # → DEPLOY_PUBKEY below
```

## 2. Server setup (once)

```sh
scp -r deploy root@<SERVER_IP>:/root/aurora-deploy
ssh root@<SERVER_IP>
cd /root/aurora-deploy
DEPLOY_PUBKEY="ssh-ed25519 AAAA... gha-deploy" bash server-setup.sh
```

This installs Docker, adds a `deploy` user, creates `/opt/stack/apps/aurora`, enables
unattended upgrades, and sets ufw so that SSH is open and only
Cloudflare's IPs can reach 80/443. A weekly cron job refreshes those IPs.

> Make sure you can still SSH in (port 22 stays open) before closing the
> root session.

## 3. Origin certificate

Cloudflare dashboard → auroravisible.com → **SSL/TLS → Origin Server →
Create Certificate** (RSA or ECC, hostnames `auroravisible.com,
*.auroravisible.com`, 15 years). On the server:

```sh
nano /opt/stack/certs/auroravisible.com/origin.pem   # paste the certificate
nano /opt/stack/certs/auroravisible.com/origin.key   # paste the private key
chown deploy:deploy /opt/stack/certs/auroravisible.com/*
chmod 644 /opt/stack/certs/auroravisible.com/origin.pem
chmod 640 /opt/stack/certs/auroravisible.com/origin.key
```

Optional: `echo 'OPEN_METEO_API_KEY=...' >> /opt/stack/apps/aurora/.env`

## 4. GitHub secrets

Repo → Settings → Secrets and variables → Actions:

| Secret | Value |
|---|---|
| `DEPLOY_HOST` | server IP |
| `DEPLOY_USER` | `deploy` |
| `DEPLOY_SSH_KEY` | contents of `~/.ssh/aurora_deploy` (private key) |
| `DEPLOY_KNOWN_HOSTS` | output of `ssh-keyscan -t ed25519 <SERVER_IP>` |
| `GHCR_READ_TOKEN` | classic PAT with `read:packages`, so the server can pull the private image |
| `OPEN_METEO_API_KEY` | optional, used at build time for prerender |

Then Actions → **Deploy** → Run workflow. When it finishes green, the site
is running on the server, but the domain still points at the Worker.

## 5. Smoke test before switching DNS

ufw blocks your IP on 443, so test on the box itself:

```sh
ssh deploy@<SERVER_IP>
for p in / /tromso /de/tromso /storm /destinations /sitemap.xml /robots.txt; do
  printf '%-16s ' "$p"
  curl -sk -o /dev/null -w '%{http_code}\n' --resolve auroravisible.com:443:127.0.0.1 "https://auroravisible.com$p"
done
# expect 308 → apex:
curl -skI --resolve www.auroravisible.com:443:127.0.0.1 https://www.auroravisible.com/ | grep -i '^location'
curl -skI --resolve auroravisible.com:443:127.0.0.1 https://auroravisible.com/en/tromso | grep -i '^location'
```

The `location` headers must start with `https://`.

## 6. Cutover (Cloudflare dashboard)

1. **Workers & Pages → is-aurora-visible → Settings → Domains & Routes**:
   remove `auroravisible.com` and `www.auroravisible.com`. This also
   deletes their DNS records.
2. Right away, **DNS → Records**: add `A @ <SERVER_IP>` and
   `A www <SERVER_IP>`, both **Proxied**. Also add `AAAA` records if the
   VPS has IPv6.
3. **SSL/TLS → Overview**: set mode to **Full (strict)**.
4. Check from your Mac with `curl -sI https://auroravisible.com/`. You
   should see `server: cloudflare` and a 200 that doesn't come from the
   Worker (`x-powered-by: Next.js`).

Downtime is the few seconds between steps 1 and 2.

## 7. Watch, then decommission

- `ssh deploy@<SERVER_IP> 'cd /opt/stack/apps/aurora && docker compose logs -f'`
- Run a PageSpeed mobile check on `/`, and check Search Console for crawl errors over the next days.

After about a week of stable running:

1. Workers & Pages → is-aurora-visible → Settings → Builds: disconnect the
   Git repo.
2. Delete the Worker. Its Durable Object goes with it.
3. R2 → delete bucket `is-aurora-visible-cache`.
4. Billing → cancel **Workers Paid**.
5. My Profile → API Tokens: revoke any old Wrangler/Workers Builds tokens.

## Day-to-day

- Deploy: push to `main`.
- Rollback: `cd /opt/stack/apps/aurora && TAG=<old-sha> docker compose up -d`.
- Logs: `docker compose logs -f app` / `caddy`.
- Restart: `docker compose restart app`.
