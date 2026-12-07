import { spawn } from "node:child_process";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

async function esperarServidor(servidor) {
  const limite = Date.now() + 30000;

  while (Date.now() < limite) {
    if (servidor.exitCode !== null) {
      throw new Error("O servidor do Next.js encerrou antes de ficar pronto.");
    }

    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 500));
    }
  }

  throw new Error(`O servidor não respondeu em ${URL_BASE} a tempo.`);
}

export default async function setup({ provide }) {
  const servidor = spawn("npx", ["next", "start", "--port", String(PORTA)], {
    stdio: "inherit",
    detached: true,
  });

  const desligar = () => {
    if (servidor.exitCode === null) {
      process.kill(-servidor.pid, "SIGTERM");
    }
  };

  try {
    await esperarServidor(servidor);
  } catch (erro) {
    desligar();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return desligar;
}
