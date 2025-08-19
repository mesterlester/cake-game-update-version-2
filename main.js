const { app, BrowserWindow, dialog } = require('electron');
const { autoUpdater } = require("electron-updater");
const path = require('path');
const log = require('electron-log');

// Configure electron-log to help with debugging
autoUpdater.logger = log;
autoUpdater.logger.transports.file.level = 'info';

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    // Load your HTML file
    mainWindow.loadFile('html.html');
}

// Check for updates when the app is ready
app.on('ready', () => {
    log.info('App is ready. Checking for updates...');
    // Only check for updates if the app is packaged
    if (app.isPackaged) {
        autoUpdater.checkForUpdatesAndNotify();
    }
    createWindow();
});

// Event listener for when an update is available
autoUpdater.on('update-available', () => {
    log.info('Update available. Downloading...');
    dialog.showMessageBox({
        type: 'info',
        title: 'New Update Available',
        message: 'A new version of the game is available and is downloading in the background. We will let you know when it is ready to install!'
    });
});

// Event listener for when an update has been downloaded
autoUpdater.on('update-downloaded', () => {
    log.info('Update downloaded. Prompting to install...');
    dialog.showMessageBox({
        type: 'question',
        buttons: ['Restart Now', 'Later'],
        defaultId: 0,
        title: 'Update Ready to Install',
        message: 'A new version has been downloaded. Restart the application now to apply the update?',
    }).then(result => {
        if (result.response === 0) {
            autoUpdater.quitAndInstall();
        }
    });
});

// Event listener for errors during the update process
autoUpdater.on('error', (error) => {
    log.error('There was an error updating the application:', error);
});

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});