// Plain Node on purpose: the runner executes `node index.js` with INPUT_*
// variables set from the with: block. No dependencies, no @actions/core.
const label = process.env.INPUT_LABEL || "default-label";

const report = {
  label,
  node: process.version,
  platform: `${process.platform}/${process.arch}`,
  cwd: process.cwd(),
  actionPath: process.env.GITHUB_ACTION_PATH || "",
  repository: process.env.GITHUB_REPOSITORY || "",
  ref: process.env.GITHUB_REF || "",
  runner: `${process.env.RUNNER_OS || "?"}/${process.env.RUNNER_ARCH || "?"}`,
};

console.log(JSON.stringify(report, null, 2));
