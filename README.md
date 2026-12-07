# Kith

![Kith — household hearth at dusk](docs/assets/kith-hero.jpg)

**Kith** is the main household site — personal projects, goals, tools, and shared boards for the family.

[DockFire](https://github.com/DataKnifeAI/dockfire) is the sister site for services and health (homelab launcher, reachability, admin jump-ins). Kith stays people-first; DockFire stays ops-first.

## Goals

- **Be the front door** — The household’s primary home center
- **Know what people are making** — Projects with owners, status, and links
- **Keep aims visible** — Goals the family can see and nudge
- **Share the toolkit** — Family tools and how-tos without hunting chat history
- **Hand off services** — Link out to DockFire when someone needs health or admin surfaces

## Status

Internal site: <https://kith.dataknife.net/>  
GitHub: <https://github.com/DataKnifeAI/kith>

- **Catalog** — `site/catalog.json` (projects, goals, tools)
- **People** — `site/members.json` (who can own or share items)
- **Local** — `http://127.0.0.1:8088/` (`./scripts/run-local.sh`)

## Related

| Project | Role |
|---------|------|
| [dockfire](https://github.com/DataKnifeAI/dockfire) | Sister site — home & homelab services / health |
| [pulseblade](https://github.com/DataKnifeAI/pulseblade) | Agent-first infra monitor |

## Run locally

```bash
./scripts/run-local.sh
# → http://127.0.0.1:8088/
```

Or: `docker compose up --build -d`

## Edit the household board

1. Add people in `site/members.json`
2. Add projects, goals, and tools in `site/catalog.json`
3. Refresh the browser

No backend on the first cut — JSON is the source of truth.

## Deploy (prd-apps)

```bash
TAG=$(git rev-parse --short HEAD)
docker build -t harbor.dataknife.net/library/kith:$TAG -t harbor.dataknife.net/library/kith:latest .
docker push harbor.dataknife.net/library/kith:$TAG
docker push harbor.dataknife.net/library/kith:latest
kubectl apply -f deploy/k8s/prod/kith.yaml
kubectl -n kith rollout restart deploy/kith
```

Copy `harbor-registry-secret` into the `kith` namespace before the first pull.

## License


Apache License 2.0 · DataKnifeAI
