import { spawn } from "node:child_process";
import { Client } from "pg";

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

async function esperarBanco() {
  const limite = Date.now() + 30000;

  while (Date.now() < limite) {
    const cliente = new Client({
      host: process.env.POSTGRES_HOST,
      port: process.env.POSTGRES_PORT,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    });

    try {
      await cliente.connect();
      await cliente.query("SELECT 1;");
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 500));
    } finally {
      await cliente.end().catch(() => {});
    }
  }

  throw new Error(
    "O banco de dados não respondeu a tempo. Rode `npm run services:up`.",
  );
}

export default async function setup({ provide }) {
  // O `next start` roda em modo produção e não carrega o .env.development,
  // então as credenciais do banco local são passadas pelo ambiente.
  process.loadEnvFile(".env.development");
  await esperarBanco();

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
