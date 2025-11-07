export const config: WebdriverIO.MultiremoteConfig = {
  runner: "local",
  framework: "mocha",
  specs: ["google.spec.ts"],
  capabilities: {
    foobar: {
      capabilities: {
        browserName: "chrome",
      },
    },
  },
};
