import {AfterViewInit, Component, ElementRef, Input, OnDestroy, ViewChild} from '@angular/core';
import * as monaco from 'monaco-editor';

@Component({
  selector: 'app-monaco-editor',
  templateUrl: './monaco-editor.component.html',
  standalone: true,
  styleUrls: ['./monaco-editor.component.scss']
})
export class MonacoEditorComponent implements AfterViewInit, OnDestroy {

  @ViewChild('editorContainer', { static: true }) editorContainer!: ElementRef<HTMLDivElement>;
  private editorInstance?: monaco.editor.IStandaloneCodeEditor;

  async ngAfterViewInit(): Promise<void> {
    // Load all custom .d.ts files from /assets/types
    const typeFiles = ['editor-types.d.ts']; // add more if needed
    for (const file of typeFiles) {
      const res = await fetch(`/assets/types/${file}`);
      const content = await res.text();
      monaco.languages.typescript.typescriptDefaults.addExtraLib(
        content,
        `file:///types/${file}` // must be file:// style URIs
      );
    }

    // Configure TypeScript language service defaults
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.ESNext,
      allowNonTsExtensions: true,
      moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
      module: monaco.languages.typescript.ModuleKind.ESNext,
      esModuleInterop: true,
      noEmit: true,
      typeRoots: ['node_modules/@types'],
      strict: true,
      allowJs: true,
      jsx: monaco.languages.typescript.JsxEmit.React,
      skipLibCheck: true
    });

    monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: false,   // enable type checking
      noSyntaxValidation: false      // enable syntax errors
    });
    // Create editor
    this.editorInstance = monaco.editor.create(this.editorContainer.nativeElement, {
      value: `import { greet } from "my-lib";\n\nconsole.log(greet("World"));`,
      language: 'typescript',
      theme: 'vs-dark',
      automaticLayout: true,
      minimap: { enabled: true },
      fontSize: 14,
      suggestOnTriggerCharacters: true,
      quickSuggestions: true,
      tabSize: 2,
    });
  }

  ngOnDestroy(): void {
    this.editorInstance?.dispose();
  }

  getValue(): string {
    return this.editorInstance?.getValue() ?? '';
  }

  setValue(newCode: string): void {
    this.editorInstance?.setValue(newCode);
  }
}
