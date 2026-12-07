import { spawn } from "node:child_process";

const PORT = 3100;

async function waitForServer(url) {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error(`Servidor não respondeu em ${url}`);
}

export default async function setup() {
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: "ignore",
    detached: true,
  });

  await waitForServer(`http://localhost:${PORT}`);

  return () => process.kill(-server.pid);
}
