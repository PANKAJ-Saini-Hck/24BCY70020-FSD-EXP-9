export default function App() {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">GitHub Actions CI/CD</p>
        <h1>React build, test, Docker publish, and deployment notifications.</h1>
        <p className="lede">
          This demo is set up to run automated tests on pull requests, build a Docker image on
          main, publish it to GitHub Container Registry, and notify Slack when deployment succeeds.
        </p>
        <div className="badge-row">
          <span>Node 18+</span>
          <span>PR tests</span>
          <span>GHCR publish</span>
          <span>Slack notify</span>
        </div>
      </section>

      <section className="card">
        <h2>Pipeline summary</h2>
        <ul>
          <li>Pull requests run `npm ci` and `npm test`.</li>
          <li>Main branch builds a Docker image and pushes `latest` and commit-SHA tags.</li>
          <li>Successful deploys send a Slack message through a webhook secret.</li>
        </ul>
      </section>

      <footer>Generated for the CI/CD experiment on {today}.</footer>
    </main>
  );
}
