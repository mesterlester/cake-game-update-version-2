{
  "name": "cake-game",
  "version": "1.0.0",
  "description": "An incremental game about collecting cakes.",
  "main": "main.js",
  "scripts": {
    "start": "electron .",
    "clean": "rimraf dist",
    "dist": "npm run clean && electron-builder",
    "publish": "electron-builder --publish always"
  },
  "author": "You",
  "license": "MIT",
  "dependencies": {
    "electron-log": "^5.1.0",
    "electron-updater": "^6.1.7"
  },
  "devDependencies": {
    "electron": "^28.2.0",
    "electron-builder": "^24.9.1",
    "rimraf": "^5.0.5"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/mesterlester/cake-game-update-version.git"
  },
  "build": {
    "appId": "com.example.cakegame",
    "productName": "Cake Game",
    "files": [
      "main.js",
      "html.html",
      "assets/",
      "service-worker.js",
      "manifest.json"
    ],
    "win": {
      "icon": "assets/icon.ico"
    },
    "publish": {
      "provider": "github",
      "releaseType": "release"
    }
  }
}
