# MUN Conference Chat Platform

A real-time chat platform built with React and Firebase for Model United Nations conferences. Delegates can join different committee rooms and communicate in real-time.

## Features

- Real-time messaging using Firebase Firestore
- Multiple committee rooms (General Assembly, Security Council, Economic and Social Council)
- Simple user interface for joining and chatting

## Setup

1. Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Update `src/firebase.js` with your Firebase config (API key, project ID, etc.)
4. Set Firestore rules to allow reads and writes (for demo purposes):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

5. Run `npm start` to start the development server

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm run build`: Builds the app for production
- `npm test`: Runs tests

## Usage

1. Enter your name and select a committee
2. Click "Join Chat"
3. Start messaging with other delegates in the same committee

Messages are stored in Firestore and updated in real-time across all users.

### Analyzing the Bundle Size

This section has moved here: [https://github.com/btd/rollup-plugin-visualizer#rollup-plugin-visualizer](https://github.com/btd/rollup-plugin-visualizer#rollup-plugin-visualizer)

### Making a Progressive Web App

This section has moved here: [https://dev.to/hamdankhan364/simplifying-progressive-web-app-pwa-development-with-vite-a-beginners-guide-38cf](https://dev.to/hamdankhan364/simplifying-progressive-web-app-pwa-development-with-vite-a-beginners-guide-38cf)

### Advanced Configuration

This section has moved here: [https://vitejs.dev/guide/build.html#advanced-base-options](https://vitejs.dev/guide/build.html#advanced-base-options)

### Deployment

This section has moved here: [https://vitejs.dev/guide/build.html](https://vitejs.dev/guide/build.html)

### Troubleshooting

This section has moved here: [https://vitejs.dev/guide/troubleshooting.html](https://vitejs.dev/guide/troubleshooting.html)
