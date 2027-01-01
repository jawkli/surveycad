const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktopAPI', { readTemplate: () => ipcRenderer.invoke('read-template'), readGazetteer: () => ipcRenderer.invoke('read-gazetteer') });
