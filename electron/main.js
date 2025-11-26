import { app, BrowserWindow, ipcMain ,dialog,Notification} from "electron";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let messages = [];
function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadURL("http://localhost:5173");
  win.webContents.openDevTools();
  win.webContents.on("did-finish-load", () => {
    win.webContents.send("message-list", messages);
  });
}

// Receive data from Renderer (React)
ipcMain.on("save-student-data", (event, newStudent) => {
  const userDataPath = app.getPath("userData");
  const filePath = path.join(userDataPath, "students.json");

  let students = [];

  // If file exists, read existing data
  if (fs.existsSync(filePath)) {
    const existingData = fs.readFileSync(filePath, "utf8");
    students = existingData ? JSON.parse(existingData) : [];
  }

  // Add new student to array
  students.push(newStudent);

  // Save updated data back to file
  fs.writeFileSync(filePath, JSON.stringify(students, null, 2));

  console.log("Student data saved to:", filePath);
  event.reply("save-student-data-response", "Student saved successfully!");
});

// Receive message and send updated list
ipcMain.on("add-message", (event, text) => {
  messages.push(text);
  BrowserWindow.getAllWindows()[0].webContents.send("message-list", messages);
});

// file upload dialog
ipcMain.handle("open-file-dialog", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile"],
    filters: [{ name: "Images", extensions: ["jpg", "png", "jpeg", "gif"] }],
  });

  //notification after upload  
  if (result.canceled) return null;

  const filePath = result.filePaths[0];
  const fileData = fs.readFileSync(filePath, { encoding: "base64" }); // Read as base64

  return {
    name: path.basename(filePath),
    data: `data:image/png;base64,${fileData}`, // Return as usable image URL
  };
});


ipcMain.on("show-notification", () => {
  new Notification({
    title: "Upload Complete",
    body: "Image uploaded successfully!",
  }).show();
});
app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

console.log("Electron Main Process Loaded");
