---
iteration: i1
proof: the deploy run's last step, `scripts/check-live.sh`, which asks the live site for every page and download
---
# A merge puts the site live

A push to `main` builds, checks and publishes it, then asks the live site for 14 addresses, the
pages and the documents among them, and fails by address where one is missing. Certificates and the
old addresses are not asked for.
