import * as monaco from 'monaco-editor';

declare const self: any;

// TypeScript worker
self.MonacoEnvironment = {
  getWorkerUrl: function (moduleId: string, label: string) {
    if (label === 'typescript' || label === 'javascript') {
      return './vs/base/worker/workerMain.js';
    }
    return './vs/base/worker/workerMain.js';
  }
};
