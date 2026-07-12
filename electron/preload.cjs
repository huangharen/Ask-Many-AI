const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("askManyWindow", {
  minimize: () => ipcRenderer.send("window:minimize"),
  maximize: () => ipcRenderer.send("window:maximize"),
  close: () => ipcRenderer.send("window:close"),
  isMaximized: () => ipcRenderer.invoke("window:is-maximized"),
  onMaximizedChange: callback => {
    const listener = (_event, maximized) => callback(Boolean(maximized));
    ipcRenderer.on("window:maximized-changed", listener);
    return () => ipcRenderer.removeListener("window:maximized-changed", listener);
  }
});

contextBridge.exposeInMainWorld("askManyApi", {
  start: (payload) => ipcRenderer.invoke("api:start", payload),
  abort: (requestId) => ipcRenderer.invoke("api:abort", requestId),
  listModels: (payload) => ipcRenderer.invoke("api:list-models", payload),
  healthTest: (payload) => ipcRenderer.invoke("api:health-test", payload),
  onChunk: (callback) => {
    const listener = (_event, payload) => callback(payload);
    ipcRenderer.on("api:chunk", listener);
    return () => ipcRenderer.removeListener("api:chunk", listener);
  }
});
