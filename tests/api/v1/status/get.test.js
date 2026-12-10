import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const antes = Date.now();
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.updated_at);
    expect(atualizadoEm.toISOString()).toBe(corpo.updated_at);
    expect(atualizadoEm.getTime()).toBeGreaterThanOrEqual(antes - 1000);
    expect(atualizadoEm.getTime()).toBeLessThanOrEqual(Date.now() + 1000);

    const banco = corpo.dependencies.database;
    expect(banco.version).toBe("19.0");
    expect(banco.max_connections).toBe(100);
    expect(banco.opened_connections).toBe(1);
  });

  test("retorna uma data nova a cada requisição", async () => {
    const primeira = await (await fetch(`${urlBase}/api/v1/status`)).json();
    await new Promise((resolver) => setTimeout(resolver, 10));
    const segunda = await (await fetch(`${urlBase}/api/v1/status`)).json();

    expect(segunda.updated_at).not.toBe(primeira.updated_at);
  });

  test("responde sem erro", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
