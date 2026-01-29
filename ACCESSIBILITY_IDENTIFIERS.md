# Accessibility Identifiers for UI Testing

This document lists all accessibility identifiers available in the StripeCardFormDemo app for automated UI testing.

## Payment Form Fields

These identifiers are used for the main payment form input fields:

| Element | Identifier | Type | Description |
|---------|-----------|------|-------------|
| Cardholder Name Field | `cardholderNameField` | TextField | Input field for cardholder's full name |
| Card Number Field | `cardNumberField` | TextField | Input field for 16-digit card number (auto-formatted) |
| Expiry Date Field | `expiryDateField` | TextField | Input field for expiry date in MM/YY format |
| CVC Field | `cvcField` | TextField | Input field for 3-4 digit security code |

## Card Brand Detection

| Element | Identifier | Type | Description |
|---------|-----------|------|-------------|
| Card Brand Label | `cardBrandLabel` | HStack | Displays detected card brand (Visa, Mastercard, etc.) |

**Note:** The `cardBrandLabel` is only visible when a valid card brand is detected from the card number input.

## Navigation & Actions

| Element | Identifier | Type | Description |
|---------|-----------|------|-------------|
| Learn More Button | `learnMoreButton` | Button | Opens info sheet about Stripe PaymentSheet |
| Done Button | `doneButton` | Button | Closes the info sheet (in toolbar) |

## Headers & Sections

| Element | Identifier | Type | Description |
|---------|-----------|------|-------------|
| Payment Form Header | `paymentFormHeader` | Text | "Sample Payment Form" header text |

## Test Card Suggestions

These identifiers can be used to verify test card information is displayed:

| Element | Identifier | Type | Description |
|---------|-----------|------|-------------|
| Visa Test Card | `testCardVisa` | HStack | Shows Visa test card number |
| Mastercard Test Card | `testCardMastercard` | HStack | Shows Mastercard test card number |
| Amex Test Card | `testCardAmex` | HStack | Shows American Express test card number |
| Discover Test Card | `testCardDiscover` | HStack | Shows Discover test card number |

## Example XCUITest Usage

```swift
import XCTest

class StripeCardFormDemoUITests: XCTestCase {

    func testCardNumberInput() {
        let app = XCUIApplication()
        app.launch()

        // Access card number field
        let cardNumberField = app.textFields["cardNumberField"]
        XCTAssertTrue(cardNumberField.exists)

        // Enter card number
        cardNumberField.tap()
        cardNumberField.typeText("4242424242424242")

        // Verify card brand is detected
        let brandLabel = app.otherElements["cardBrandLabel"]
        XCTAssertTrue(brandLabel.waitForExistence(timeout: 1))
    }

    func testCompletePaymentForm() {
        let app = XCUIApplication()
        app.launch()

        // Fill out all fields
        app.textFields["cardholderNameField"].tap()
        app.textFields["cardholderNameField"].typeText("John Appleseed")

        app.textFields["cardNumberField"].tap()
        app.textFields["cardNumberField"].typeText("4242424242424242")

        app.textFields["expiryDateField"].tap()
        app.textFields["expiryDateField"].typeText("1230")

        app.textFields["cvcField"].tap()
        app.textFields["cvcField"].typeText("123")

        // Verify form is filled
        XCTAssertFalse(app.textFields["cardholderNameField"].value as! String == "")
    }

    func testLearnMoreButton() {
        let app = XCUIApplication()
        app.launch()

        // Tap learn more button
        let learnMoreButton = app.buttons["learnMoreButton"]
        XCTAssertTrue(learnMoreButton.exists)
        learnMoreButton.tap()

        // Verify sheet appears and can be dismissed
        let doneButton = app.buttons["doneButton"]
        XCTAssertTrue(doneButton.waitForExistence(timeout: 2))
        doneButton.tap()
    }

    func testCardBrandDetection() {
        let app = XCUIApplication()
        app.launch()

        let cardNumberField = app.textFields["cardNumberField"]
        let brandLabel = app.otherElements["cardBrandLabel"]

        // Test Visa detection
        cardNumberField.tap()
        cardNumberField.typeText("4")
        XCTAssertTrue(brandLabel.waitForExistence(timeout: 1))

        // Clear and test Mastercard
        cardNumberField.clearText()
        cardNumberField.typeText("5555")
        XCTAssertTrue(brandLabel.exists)
    }
}

// Helper extension for clearing text
extension XCUIElement {
    func clearText() {
        guard let stringValue = self.value as? String else {
            return
        }

        let deleteString = String(repeating: XCUIKeyboardKey.delete.rawValue, count: stringValue.count)
        self.typeText(deleteString)
    }
}
```

## Testing Tips

1. **Wait for Elements**: Use `waitForExistence(timeout:)` for dynamically appearing elements like the card brand label
2. **Card Brand Detection**: The brand label appears only after valid card prefix is entered
3. **Input Formatting**: Card number and expiry date fields auto-format input - verify formatted output
4. **Keyboard Type**: Fields use `.numberPad` for numeric inputs (no need for keyboard type changes)
5. **Sheet Navigation**: The info sheet uses SwiftUI sheet presentation - ensure proper wait times

## Accessibility Labels

In addition to identifiers, the following elements have custom accessibility labels for VoiceOver:

- **Card Brand Label**: "Detected card brand: [Brand Name]"
- **Test Card Rows**: "Test card: [Number] - [Brand]"

These labels improve the experience for users with accessibility needs and can also be used in UI tests that verify accessibility compliance.
