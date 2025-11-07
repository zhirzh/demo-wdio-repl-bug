it("should open google", async () => {
  await browser.url("https://www.google.com");
  expect(browser).toHaveTitle("Google");
});
