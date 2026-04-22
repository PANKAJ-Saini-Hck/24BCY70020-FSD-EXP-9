# React CI/CD Demo

A minimal React app wired for GitHub Actions CI/CD.

## What it does

- Runs automated tests on pull requests.
- Builds and pushes a Docker image to GitHub Container Registry on `main`.
- Tags images with `latest` and the commit SHA.
- Sends a Slack notification after a successful deployment when a webhook is configured.

## Local development

```bash
npm install
npm run dev
```

## Tests

```bash
npm test
```

## Docker

```bash
docker build -t react-ci-cd-demo .
docker run -p 8080:80 react-ci-cd-demo
```

## Required GitHub secrets

- `GITHUB_TOKEN` for package publishing is provided by GitHub Actions.
- `SLACK_WEBHOOK_URL` for deployment notifications.

## Notes

The workflow publishes to `ghcr.io/<owner>/<repo>`. Make sure the repository package permissions allow GitHub Actions to write packages.
