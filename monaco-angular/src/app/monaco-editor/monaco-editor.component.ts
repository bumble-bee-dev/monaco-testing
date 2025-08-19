import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-monaco-editor',
  template: `
    <div class="wrapper">
      <div #editorContainer class="editor"></div>
      <div class="right">
        <div class="js-box">
          <h3>JavaScript Output</h3>
          <pre>{{ jsOutput }}</pre>
        </div>
        <div class="console-box">
          <h3>Console</h3>
          <pre>{{ consoleOutput }}</pre>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .wrapper { display: flex; height: 100vh; }
    .editor { flex: 1; border-right: 1px solid #ccc; }
    .right { flex: 1; display: flex; flex-direction: column; }
    .js-box, .console-box { flex: 1; overflow: auto; padding: 8px; border-bottom: 1px solid #ccc; }
    .console-box { border-bottom: none; }
    pre { white-space: pre-wrap; word-break: break-word; margin: 0; }
    h3 { margin: 0 0 4px; font-size: 14px; font-weight: bold; }
  `]
})
export class MonacoEditorComponent implements OnInit {
  @ViewChild('editorContainer', { static: true }) editorContainer!: ElementRef<HTMLDivElement>;

  jsOutput = '';
  consoleOutput = '';

  private monaco: any;
  private editor: any;

  async ngOnInit() {
    this.monaco = await this.loadMonaco();

    // Set TypeScript compiler options
    this.monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      allowNonTsExtensions: true,
      target: this.monaco.languages.typescript.ScriptTarget.ES2020,
      strict: true,
      noEmit: true
    });

    // Add interfaces as extraLibs
    const dts = `
      declare interface User {
        id: number;
        name: string;
        email?: string;
      }

      declare interface Post {
        id: number;
        title: string;
        author: User;
        tags: string[];
        publishedAt?: string;
      }

      declare interface AppContext {
        currentUser: User;
        recentPosts: Post[];
        featureFlags: { beta: boolean; darkMode?: boolean };
      }
    `;
    this.monaco.languages.typescript.typescriptDefaults.addExtraLib(dts, 'file:///types/global.d.ts');

    // Initial code
    const initialCode = `const appContext: AppContext = {
  currentUser: { id: 1, name: 'Alice Example', email: 'alice@example.test' },
  recentPosts: [
    {
      id: 101,
      title: 'Hello Monaco',
      author: { id: 2, name: 'Bob' },
      tags: ['monaco', 'typescript'],
      publishedAt: '2025-08-01T10:00:00Z'
    }
  ],
  featureFlags: { beta: true, darkMode: false }
};

console.log(appContext.currentUser.name);
`;

    const model = this.monaco.editor.createModel(
      initialCode,
      'typescript',
      this.monaco.Uri.parse('file:///src/main.ts')
    );

    this.editor = this.monaco.editor.create(this.editorContainer.nativeElement, {
      model,
      theme: 'vs-dark',
      automaticLayout: true,
      fontSize: 14
    });

    // Blur triggers transpile & run
    this.editor.onDidBlurEditorWidget(() => {
      this.transpileAndRun(model.getValue());
    });
  }

  private transpileAndRun(tsCode: string) {
    try {
      // Use standalone TypeScript compiler
      const jsCode = (window as any).ts.transpile(tsCode, {
        target: (window as any).ts.ScriptTarget.ES2020,
        module: (window as any).ts.ModuleKind.ESNext,
        strict: true
      });

      this.jsOutput = jsCode;

      // Capture console output
      let output = '';
      const originalLog = console.log;
      console.log = (...args: any[]) => {
        output += args.join(' ') + '\n';
        originalLog.apply(console, args);
      };

      try {
        new Function(jsCode)();
      } catch (err: any) {
        output += 'Error: ' + err.message;
      }

      console.log = originalLog;
      this.consoleOutput = output;

    } catch (err: any) {
      this.jsOutput = '';
      this.consoleOutput = 'Transpile Error: ' + err.message;
    }
  }

  private loadMonaco(): Promise<any> {
    return new Promise(resolve => {
      if ((window as any).monaco) {
        resolve((window as any).monaco);
        return;
      }

      const loaderScript = document.createElement('script');
      loaderScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/loader.min.js';
      loaderScript.onload = () => {
        (window as any).require.config({
          paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs' }
        });
        (window as any).require(['vs/editor/editor.main'], () => {
          resolve((window as any).monaco);
        });
      };
      document.body.appendChild(loaderScript);
    });
  }
}
