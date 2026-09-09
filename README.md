# Resume

A personal resume/portfolio site (React + TypeScript + Vite) with a hidden
Chrome-dino-style runner game that appears when the browser DevTools are open.

## Content

Edit `src/data/resumeData.ts` — every field there is placeholder content marked
with a `TODO` and should be replaced with your real information.

## Development

```
npm install
npm run dev
```

Open the printed local URL, then open DevTools (F12, docked to a side or the
bottom) to reveal the hidden game. Space/Up jumps; Space restarts after a
game over. Detection is a best-effort heuristic (window-size delta) — it
won't catch an undocked DevTools window, and there's nothing to detect on
mobile since it has no DevTools at all.

## Quality checks

```
npm run lint        # oxlint
npm run typecheck    # tsc --noEmit
npm run test:run     # vitest, single run
npm run build        # production build to dist/
```

## Docker

Requires Docker Desktop (or another Docker engine) installed and running.

```
docker compose up --build
```

Then browse `http://localhost:8080`. This builds the app in a `node:22-alpine`
stage and serves the static output with `nginx:alpine` (config in
`nginx/default.conf`).

## Jenkins

The `Jenkinsfile` defines a pipeline: checkout → install → lint → typecheck →
test → build → docker build. A `Docker Push` stage is included but commented
out until a container registry is chosen.

To run it locally, once Docker is installed, stand up Jenkins as a container
with access to the host's Docker socket (Docker-outside-of-Docker) so the
pipeline can build images:

```
docker run -d --name jenkins \
  -p 8081:8080 -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  jenkins/jenkins:lts
```

Then create a Pipeline job pointing at this repo, using the checked-in
`Jenkinsfile`.
