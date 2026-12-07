import { describe, expect, test } from "vitest";

const BASE_URL = "http://localhost:3100";

describe("GET /", () => {
  test("retorna 200 e mostra a página Em Construção", async () => {
    const response = await fetch(BASE_URL);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("<h1>Em Construção</h1>");
  });
});

describe("GET /pagina-que-nao-existe", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${BASE_URL}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
