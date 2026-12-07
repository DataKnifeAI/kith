# Kith

![Kith — the family home center beside DockFire](docs/assets/kith-hero.svg)

**Kith** — household-made content in one place: personal projects, goals, tools, and shared boards.

[DockFire](https://github.com/DataKnifeAI/dockfire) is the ops launcher (services + health). **Kith** is the living-room side: what the family is building, aiming for, and using.

## Goals

- **Know what people are making** — Projects with owners, status, and links
- **Keep aims visible** — Goals the household can see and nudge
- **Share the toolkit** — Family tools and how-tos without hunting chat history
- **Sit beside DockFire** — Deep-link from the service board; not a second health dashboard

## Status

Scaffold / first cut.

- **Catalog** — `site/catalog.json` (projects, goals, tools)
- **People** — `site/members.json` (who can own or share items)
- Internal URL (planned): `https://kith.dataknife.net/`

## Related

| Project | Role |
|---------|------|
| [dockfire](https://github.com/DataKnifeAI/dockfire) | Home & homelab services / health launcher |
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

## License

Apache License 2.0 · DataKnifeAI
