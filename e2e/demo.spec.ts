import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je vois l'Accueil Phénix avec le planning et les boutons d'appel à agir", async () => {
    await expect(page.getByRole("heading", { name: "Sport et loisirs adaptés" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Faire un don" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Nous rejoindre" })).toBeVisible();
    await expect(page.getByText("Bowling d'Aix-en-Provence")).toBeVisible();
  });

  await test.step("Je vérifie que le bouton « Faire un don » pointe vers HelloAsso", async () => {
    await expect(page.getByRole("link", { name: "Faire un don" })).toHaveAttribute(
      "href",
      "https://www.helloasso.com/",
    );
  });

  await test.step("Je choisis le persona trésorière et j'atterris sur l'espace admin", async () => {
    await page.getByRole("link", { name: "Accéder à l'espace admin" }).click();
    await expect(page.getByRole("heading", { name: "Qui êtes-vous ?" })).toBeVisible();
    await page.getByRole("button", { name: "Trésorière" }).click();
    await expect(page.getByRole("heading", { name: "Espace admin" })).toBeVisible();
  });

  await test.step("Je saisis un événement et je vois la confirmation", async () => {
    await page.getByRole("button", { name: "Saisir un événement" }).click();
    await page.getByLabel("Titre").fill("Visite du Parc du Mugel");
    await page.getByLabel("Date").fill("2026-03-07");
    await page.getByLabel("Lieu").fill("La Ciotat");
    await page.getByLabel("Places disponibles").fill("8");
    await page.getByLabel("Description").fill("Promenade en plein air.");
    await page.getByRole("button", { name: "Publier l'événement" }).click();
    await expect(page.getByText("Événement publié !")).toBeVisible();
  });

  await test.step("Je vois le post prêt à copier pour les réseaux sociaux", async () => {
    await expect(page.getByText("Visite du Parc du Mugel", { exact: false }).last()).toBeVisible();
    await page.getByRole("button", { name: "Copier" }).first().click();
    await expect(page.getByRole("button", { name: "Copié !" }).first()).toBeVisible();
  });

  await test.step("Je reviens sur l'Accueil public et je vois le nouvel événement", async () => {
    await page.goto("/");
    await expect(page.getByText("Visite du Parc du Mugel")).toBeVisible();
  });

  await test.step("Je publie un article depuis l'onglet Articles", async () => {
    await page.goto("/admin");
    await page.getByRole("button", { name: "Articles" }).click();
    await page.getByLabel("Titre").fill("Nouvelle convention avec la mairie");
    await page.getByLabel("Description").fill("Un partenariat pour plus de créneaux sportifs.");
    await page.getByRole("button", { name: "Publier l'article" }).click();
    await expect(page.getByText("Article publié !")).toBeVisible();
  });

  await test.step("Je reviens sur l'Accueil public et je vois l'article publié", async () => {
    await page.goto("/");
    await expect(page.getByText("Nouvelle convention avec la mairie")).toBeVisible();
  });

  await test.step("Je change de rôle et je reviens à l'écran de sélection", async () => {
    await page.goto("/admin");
    await page.getByRole("button", { name: "Changer de rôle" }).click();
    await expect(page.getByRole("heading", { name: "Qui êtes-vous ?" })).toBeVisible();
  });
});
