# Stripe Card Payment UI Demo

A sample iOS app demonstrating what Stripe's credit card payment UI looks like, built with SwiftUI.

## Overview

This demo app showcases the design and layout of a Stripe payment form without processing actual transactions. It provides an interactive example of payment card input fields with validation and formatting.

## Features

- **Card Brand Detection**: Automatically detects and displays card brand (Visa, Mastercard, Amex, Discover, etc.) as you type
- **Interactive Payment Form**: Sample card input fields with real-time formatting
- **Card Number Formatting**: Automatically formats card numbers with proper spacing (e.g., 4242 4242 4242 4242)
- **Expiry Date Formatting**: Auto-formats expiry dates as MM/YY
- **CVC Validation**: Limits CVC input to appropriate length
- **Educational Content**: Information about Stripe's PaymentSheet features
- **Test Card Numbers**: Includes common test card numbers for reference
- **Accessibility IDs**: All UI elements have accessibility identifiers for automated testing

## What's Included

- Card number input field
- Expiry date field
- CVC/CVV field
- Cardholder name field
- Information about Stripe's payment features
- Educational content about implementing real payments

## Requirements

- Xcode 16.2 or later
- iOS 26.2 or later
- macOS 15.0 or later (for development)

## Getting Started

1. Open the project:
   ```bash
   cd StripeCardFormDemo
   open StripeCardFormDemo.xcodeproj
   ```

2. Select a target device or simulator from the Xcode toolbar

3. Build and run the project (⌘+R)

## Project Structure

```
StripeCardFormDemo/
├── StripeCardFormDemo/
│   ├── StripeCardFormDemoApp.swift    # App entry point
│   ├── ContentView.swift              # Main content view
│   ├── PaymentView.swift              # Payment form UI
│   └── Assets.xcassets/               # App assets
└── StripeCardFormDemo.xcodeproj/      # Xcode project file
```

## Demo Limitations

This is a **UI demonstration only**. It does NOT:
- Process actual payments
- Connect to Stripe's servers
- Store any payment information
- Require a Stripe account or API keys
- Handle real payment intents

## Implementing Real Payments

To implement actual payment processing with Stripe, you would need to:

1. **Add Stripe iOS SDK**
   ```swift
   // In Xcode, add Swift Package:
   // https://github.com/stripe/stripe-ios
   ```

2. **Get Stripe API Keys**
   - Create a Stripe account at [stripe.com](https://stripe.com)
   - Get your publishable key from the Stripe Dashboard

3. **Set Up a Backend Server**
   - Create a server endpoint to generate payment intents
   - Return the client secret to your iOS app

4. **Configure PaymentSheet**
   ```swift
   import StripePaymentSheet

   // Initialize Stripe with your publishable key
   StripeAPI.defaultPublishableKey = "pk_test_..."

   // Configure and present PaymentSheet
   var configuration = PaymentSheet.Configuration()
   configuration.merchantDisplayName = "Your App Name"

   let paymentSheet = PaymentSheet(
       paymentIntentClientSecret: clientSecret,
       configuration: configuration
   )
   ```

5. **Handle Payment Results**
   ```swift
   paymentSheet.present(from: viewController) { result in
       switch result {
       case .completed:
           // Payment successful
       case .canceled:
           // User canceled
       case .failed(let error):
           // Handle error
       }
   }
   ```

## Supported Card Brands

The app detects the following card brands in real-time:

- **Visa** - Cards starting with 4
- **Mastercard** - Cards starting with 51-55 or 2221-2720
- **American Express** - Cards starting with 34 or 37
- **Discover** - Cards starting with 6011, 644-649, or 65
- **Diners Club** - Cards starting with 36, 38, or 300-305
- **JCB** - Cards starting with 3528-3589
- **UnionPay** - Cards starting with 62

## Test Card Numbers

When implementing real Stripe integration, use these test cards:

- **Visa**: 4242 4242 4242 4242
- **Mastercard**: 5555 5555 5555 4444
- **American Express**: 3782 822463 10005
- **Discover**: 6011 1111 1111 1117

Use any future expiry date and any 3-digit CVC (4 digits for Amex).

## UI Testing & Automation

All UI elements in the app include accessibility identifiers for automated testing. See [ACCESSIBILITY_IDENTIFIERS.md](ACCESSIBILITY_IDENTIFIERS.md) for a complete reference guide.

### Quick Example

```swift
func testCardNumberInput() {
    let app = XCUIApplication()
    app.launch()

    let cardNumberField = app.textFields["cardNumberField"]
    cardNumberField.tap()
    cardNumberField.typeText("4242424242424242")

    // Verify card brand detection
    XCTAssertTrue(app.otherElements["cardBrandLabel"].exists)
}
```

### Available Identifiers

- `cardholderNameField` - Cardholder name input
- `cardNumberField` - Card number input
- `expiryDateField` - Expiry date input
- `cvcField` - CVC/CVV input
- `cardBrandLabel` - Detected card brand display
- `learnMoreButton` - Info sheet button
- `testCardVisa`, `testCardMastercard`, etc. - Test card suggestions

## Resources

- [Stripe iOS Documentation](https://stripe.com/docs/payments/accept-a-payment?platform=ios)
- [Stripe API Reference](https://stripe.com/docs/api)
- [Stripe Testing Guide](https://stripe.com/docs/testing)
- [SwiftUI Documentation](https://developer.apple.com/documentation/swiftui)
- [XCUITest Documentation](https://developer.apple.com/documentation/xctest/user_interface_tests)

## License

This demo project is provided as-is for educational purposes.

## Notes

- This app is for demonstration and educational purposes only
- No actual payment processing occurs
- No payment information is stored or transmitted
- Stripe and the Stripe logo are trademarks of Stripe, Inc.
