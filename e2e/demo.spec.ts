import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je vois l'Accueil Phénix avec le planning et les boutons d'appel à agir", async () => {
    await expect(page.getByRole("heading", { name: "Sport et loisirs adaptés" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Faire un don" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Nous rejoindre" })).toBeVisible();
    await expect(page.getByText("Bowling d'Aix-en-Provence")).toBeVisible();
  });
});
