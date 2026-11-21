// Testes de ponta a ponta da landing (#33) e de acessibilidade (#35).
// Uso: npm test   (sobe o servidor de scripts/servir.mjs na porta 5511)
import { defineConfig, devices } from "@playwright/test";

const PORTA = 5511;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORTA}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "node scripts/servir.mjs",
    env: { PORT: String(PORTA) },
    url: `http://localhost:${PORTA}/`,
    reuseExistingServer: !process.env.CI,
  },
});
