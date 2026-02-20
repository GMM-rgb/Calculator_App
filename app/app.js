const ElectronAppPackage = require("electron");
const ExpressPackage = require("express");
const { stdin, stdout, connected, platform, crash } = require("process");
const { log, debug, warn, error } = require("console");
const logColors = require("picocolors");
const path = require("path");
const http = require("http");

// Initialize Calculator App
const isWindowsPlatform = platform === "win32" ? true : false;
const CalculatorAppFrontendContentsPath = path.join(__dirname, '..', 'public') || null // new String().valueOf();
const CalculatorApp = ExpressPackage();

CalculatorApp.use("/app-calculator", /* Base application root path */ ExpressPackage.static(CalculatorAppFrontendContentsPath.valueOf()));

CalculatorApp.get("/", (req, res) => {
    res.redirect("/calculator");
});

CalculatorApp.get("/calculator", (DataStreamRequest, DataStreamResponse) => {
    if (DataStreamRequest !== undefined && DataStreamResponse !== undefined) {
        DataStreamResponse.sendFile(path.join(CalculatorAppFrontendContentsPath.valueOf(), 'calculator.html'));
        // log("you requested the calculator page, dayumn.\nMaybe practice Math more; lol.");
    }
});

const CalculatorBackendProcess = http.createServer(CalculatorApp);
CalculatorBackendProcess.listen(5000, "0.0.0.0");

// Startup Calculator App Window
ElectronAppPackage.app.whenReady().then(async () => {
    ElectronAppPackage.Menu.setApplicationMenu(null);
    ElectronAppPackage.app.setName("HtCalculator");

    let iconPath = new String().valueOf();

    switch (process.platform) {
        case 'win32':
            // Windows
            iconPath = path.join(__dirname, 'build/icons/icon.ico');
            break;
        case 'darwin':
            // MacOS
            iconPath = path.join(__dirname, 'build/icons/icon.png');
            break;
        case 'linux':
            // Linux
            iconPath = path.join(__dirname, 'build/icons/icon.png');
            break;
        default:
            iconPath = path.join(__dirname, 'build/icons/icon.png');
            break;
    }

    const CalculatorApplicationWindow = new ElectronAppPackage.BrowserWindow({
        icon: iconPath ?? undefined,
        minHeight: 75,
        minWidth: 450,
        height: 800,
        width: 450,
        show: true,
        maximizable: true,
        roundedCorners: true,
        title: "HtCalculator",
        titleBarStyle: "hiddenInset",
        webPreferences: {
            preload: true,
            allowRunningInsecureContent: true,
            autoplayPolicy: "no-user-gesture-required",
        },
    });

    await CalculatorApplicationWindow.loadURL("http://localhost:5000/calculator").then(() => {
        log(logColors.greenBright("Calculator app loaded successfully."));
    }).catch((CalculatorAppLoadingError) => {
        if (CalculatorAppLoadingError !== (null || undefined)) {
            error(logColors.redBright(`Calculator app failed to complete loading:\n${new String(CalculatorAppLoadingError).valueOf().trim()}`));
        } else {
            warn(logColors.yellowBright("There was no AppLoadingError ErrorConstructor value to be used!"));
        }
    });
});
