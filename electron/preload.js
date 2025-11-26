const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  // sendStudentData: (data) => ipcRenderer.send("student-data", data),
  saveStudentData: (data) => ipcRenderer.send("save-student-data", data),
  onSaveResponse: (callback) =>
    ipcRenderer.on("save-student-data-response", (event, msg) =>
      callback(msg)
    ),
  sendMessage: (text) => ipcRenderer.send("add-message", text),
  onMessageList: (callback) => ipcRenderer.on("message-list", (event, messages) => callback(messages)),
  selectFile: () => ipcRenderer.invoke("open-file-dialog"),
  notifySuccess: () => ipcRenderer.send("show-notification"),
  versions: {
    node: () => process.versions.node,
    chrome: () => process.versions.chrome,
    electron: () => process.versions.electron,
  }
});
