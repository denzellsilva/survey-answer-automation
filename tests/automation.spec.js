import { test, expect } from "@playwright/test";

function randomizer(items) {
  const randomItem = items[Math.floor(Math.random() * items.length)];

  return randomItem;
}

async function clickRandomMultiple(page, items) {
  const shuffled = [...items].sort(() => 0.5 - Math.random());
  const count = Math.floor(Math.random() * items.length) + 1; // Click at least 1, up to all
  for (let i = 0; i < count; i++) {
    await page.getByText(shuffled[i], { exact: true }).click();
  }
}

test("test by text", async ({ page }) => {
  await page.goto(process.env.SURVEY_URL);
  // consent
  await page.getByText("Yes").click();
  await page.getByRole("button", { name: "Susunod" }).click();
  // 1
  await page
    .getByText(
      randomizer([
        "Teenagers (13–17 years old)",
        "Young Adults (18–24 years old)",
      ]),
    )
    .click();
  // 2
  await page.getByText(randomizer(["Male", "Female"]), { exact: true }).click();
  // 3
  await page
    .getByText(randomizer(["Student", "Employed"]), { exact: true })
    .click();
  // income
  await page
    .getByText(randomizer(["Php 10, 000 and below", "Php 10, 001–Php 15, 000"]))
    .click();
  await page.getByRole("button", { name: "Susunod" }).click();
  // 4.
  await page.getByText("Yes").click();
  // 5.
  await clickRandomMultiple(page, [
    "Home",
    "Café/Restos",
    "Arcade/Game zone",
    "Internet Café",
    "Plaza",
    "Mall/Shopping Center",
    "KTV/Entertainment Hub",
    "Outdoor Adventure",
  ]);
  // 6.
  await page
    .getByText(randomizer(["Once", "Twice", "Thrice", "Four times or more"]))
    .click();
  await page.getByRole("button", { name: "Susunod" }).click();
  // 7.
  await page
    .getByText(
      randomizer(["Below Php 200", "Php 200 – Php", "Php 451 – Php 650"]),
    )
    .click();
  await page.getByRole("button", { name: "Susunod" }).click();
  // 8.
  await clickRandomMultiple(page, [
    "Trampoline Area",
    "Mini Golf Course",
    "Rope Course",
    "Game Room",
    "Foam Pits",
  ]);
  // 9.
  await clickRandomMultiple(page, [
    "Alone",
    "Friends",
    "Family",
    "Workmates/Classmates",
  ]);
  // 10.
  await clickRandomMultiple(page, [
    "Fun and Entertainment",
    "Bonding with Family/Friends",
    "Relieve Stress",
    "Physical Fitness",
  ]);
  // 11.
  await page.getByText(randomizer(["Once a Month", "Twice a Month"])).click();
  // 12.
  await page
    .getByText(randomizer(["Php 200 – Php 450", "Php 451 – Php"]))
    .click();
  await page.getByRole("button", { name: "Susunod" }).click();
  // 13.
  await page.getByText("Hourly Pass", { exact: true }).click();
  await page
    .getByText("Day Pass (Unlimited use for all activities for a day.)")
    .click();
  await page.getByText("Group Packages").click();
  await page.getByText("Membership Packages").click();
  await page
    .getByText("Event Hosting (e.g. birthdays, team buildings, etc.)")
    .click();
  // 14.
  await page
    .getByText(
      randomizer(["1 hour only", "2 hours", "3 hours", "More than 3 hours"]),
      { exact: true },
    )
    .click();
  // 14.
  await page.getByText("Affordable Rates").click();
  await page.getByText("Canteen Area").click();
  await page.getByText("Safety Measures and Trained").click();
  await page.getByText("Comfortable Waiting Area").click();
  await page.getByText("Discount/Promos").click();
  await page.getByText("Parking Area").click();
  // 15.
  await page
    .getByRole("radio", { name: "1, tugon para sa Cleanliness" })
    .click();
  await page
    .getByRole("radio", {
      name: "1, tugon para sa Accessibility Via Public Transport",
    })
    .click();
  await page.getByRole("radio", { name: "1, tugon para sa Parking" }).click();
  await page
    .getByRole("radio", { name: "1, tugon para sa Trained Staff" })
    .click();
  // 16.
  await page.getByText("Yes").click();
  await page.getByRole("button", { name: "Submit" }).click();

  // Your response has been recorded.

  // await expect(page).toHaveText("Your response has been recorded.");
});
