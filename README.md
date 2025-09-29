# CallMyDoctor

## Prerequisites

Before you begin, ensure you have the following installed on your development machine:

### Required Software

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **React Native CLI**
- **Java Development Kit (JDK)** version 11 or higher
- **Android Studio** (for Android development)

### Platform-Specific Requirements

#### For Android Development:
- Android SDK
- Android SDK Platform-Tools
- Android Virtual Device (AVD) or physical Android device

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd CallMyDoctor/cmd
```

### 2. Install Node.js Dependencies

```bash
npm install
```

### 3. Environment Setup

#### Android Setup:
1. Open Android Studio
2. Install the required SDK platforms and build tools
3. Set up an Android Virtual Device (AVD) or connect a physical device
4. Ensure `ANDROID_HOME` environment variable is set


## Running the Application

### Start the Metro Bundler

First, start the React Native Metro bundler:

```bash
npm start
```

This will start the Metro bundler on port 8081. Keep this terminal window open.

### Run on Android

In a new terminal window, run:

```bash
npx react-native run-android
```

This will:
- Build the Android app
- Install it on your connected device or emulator
- Start the application

App apk link : https://drive.google.com/file/d/1FbRxRi3DWtHIhvu3BxGy2DTr-0OUcCMB/view?usp=sharing
 - Just download and install