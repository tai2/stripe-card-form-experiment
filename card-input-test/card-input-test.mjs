import { remote } from "webdriverio";

const testCardNumberField = async (driver, cardNumber) => {
  const input = await driver.$("~cardNumberField");
  await input.setValue(cardNumber.replaceAll(" ", ""));
  const value = await input.getText();
  if (value !== cardNumber) {
    throw new Error(
      `Card number input failed. Expected: ${cardNumber}, Got: ${value}`,
    );
  }
};
const main = async () => {
  const driver = await remote({
    path: "/wd/hub",
    port: 4723,
    capabilities: {
      platformName: "iOS",
      "appium:automationName": "XCUITest",
      "appium:platformVersion": "26.2",
      "appium:deviceName": "iPhone 16e",
      "appium:app": "./StripeCardFormDemo.zip",
      "appium:newCommandTimeout": 60 * 20,
    },
  });

  const cardNumbers = [
    "4242 4242 4242 4242",
    "5555 5555 5555 4444",
    "6011 1111 1111 1117",
  ];
  for (let i = 0; i < 1000; i++) {
    for (const cardNumber of cardNumbers) {
      await testCardNumberField(driver, cardNumber);
      console.log(`Card number ${cardNumber} input test passed.`);
    }
  }
};

main();
