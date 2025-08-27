# Wholesale Margin Calculator Mobile App

A React Native mobile application that calculates the required margin on sales based on your investment, target profit, and operational data. This app replicates the functionality of your Excel margin calculator.

## Features

- Calculate required margin on sales percentage
- Input validation and error handling
- Professional mobile-friendly UI
- Support for Indian Rupee (₹) formatting
- Detailed breakdown of all calculations
- Cross-platform support (Android & iOS)

## Calculation Logic

The app calculates the required margin using the following formula:
1. **Annual Target Profit** = Investment × Target Profit Percentage ÷ 100
2. **Annual Expenses** = Monthly Expenses × 12
3. **Annual Turnover** = Monthly Turnover × 12
4. **Required Gross Profit** = Annual Target Profit + Annual Expenses
5. **Required Margin on Sales** = (Required Gross Profit ÷ Annual Turnover) × 100

## Prerequisites

Before building the APK, you need to install:

1. **Node.js** (v16 or later)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

3. **Expo Account**
   - Sign up at: https://expo.dev/
   - Login via CLI: `expo login`

## Setup Instructions

### Step 1: Install Dependencies
Navigate to the project directory and run:
```bash
npm install
```

### Step 2: Add App Icons (Optional)
1. Add your app icons to the `assets/` directory:
   - `icon.png` (1024x1024)
   - `splash.png` (1242x2436)
   - `adaptive-icon.png` (1024x1024)
   - `favicon.png` (32x32)

### Step 3: Test the App
Start the development server:
```bash
expo start
```
- Scan the QR code with Expo Go app on your phone
- Or press 'a' to run on Android emulator

## Building APK

### Method 1: Using Expo Build Service (Recommended)

1. **Configure app for build:**
   ```bash
   expo build:android
   ```

2. **Choose build type:**
   - Select "APK" when prompted
   - Choose "Generate new keystore" for first build

3. **Wait for build to complete:**
   - Build typically takes 10-15 minutes
   - You'll receive a download link when ready

4. **Download your APK:**
   - Click the provided link to download the APK file
   - Install on your Android device

### Method 2: Using EAS Build (New Method)

1. **Install EAS CLI:**
   ```bash
   npm install -g @expo/eas-cli
   ```

2. **Configure EAS:**
   ```bash
   eas build:configure
   ```

3. **Build APK:**
   ```bash
   eas build --platform android --profile preview
   ```

### Method 3: Local Build (Advanced)

1. **Eject to React Native CLI:**
   ```bash
   expo eject
   ```

2. **Install Android Studio and SDK**

3. **Build APK:**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

## App Configuration

The app is configured with the following settings in `app.json`:
- **App Name:** Margin Calculator
- **Package:** com.margincalculator.app
- **Version:** 1.0.0
- **Orientation:** Portrait only

## Testing the App

Use these sample values from your Excel file to test:
- **Investment Amount:** 15000000 (₹1.5 Crores)
- **Target Profit/Year:** 25%
- **Monthly Expenses:** 150000 (₹1.5 Lakhs)
- **Monthly Turnover:** 7500000 (₹75 Lakhs)
- **Monthly Profit:** 312500 (₹3.125 Lakhs)

**Expected Result:** Required Margin on Sales = 6.17%

## Troubleshooting

### Common Issues:

1. **"expo command not found"**
   - Install Expo CLI globally: `npm install -g expo-cli`

2. **Build fails with "Invalid keystore"**
   - Generate new keystore: `expo build:android --clear-credentials`

3. **App crashes on launch**
   - Check that all dependencies are installed
   - Ensure Node.js version is compatible

4. **APK not installing on device**
   - Enable "Install unknown apps" in Android settings
   - Check that the APK file downloaded completely

### Getting Help:

- Expo Documentation: https://docs.expo.dev/
- React Native Documentation: https://reactnative.dev/
- Stack Overflow: Search for "expo build android" or "react native"

## File Structure

```
MarginCalculator/
├── App.js              # Main application component
├── app.json            # Expo configuration
├── package.json        # Dependencies and scripts
├── babel.config.js     # Babel configuration
├── assets/            # App icons and images
└── README.md          # This file
```

## License

This project is created for educational and business use. Feel free to modify and distribute as needed.

## Support

If you encounter any issues while building or using the app, please check the troubleshooting section above or refer to the official Expo documentation. 