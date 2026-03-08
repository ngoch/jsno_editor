import Editor from "@monaco-editor/react";

export default function JsonEditor({ value, onChange, error }) {
  const handleMount = (editor, monaco) => {
    monaco.editor.defineTheme("jsonDark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#111827",
        "editor.lineHighlightBackground": "#1f2937",
        "editorLineNumber.foreground": "#4b5563",
        "editorLineNumber.activeForeground": "#9ca3af",
        "editor.selectionBackground": "#374151",
        "editorCursor.foreground": "#818cf8",
      },
    });
    monaco.editor.setTheme("jsonDark");

    editor.getModel()?.updateOptions({ tabSize: 2 });
  };

  return (
    <div
      className={`rounded-lg overflow-hidden border transition-colors duration-200 ${
        error ? "border-red-700/60" : "border-gray-700"
      }`}
    >
      <Editor
        height="70vh"
        defaultLanguage="json"
        value={value}
        onChange={(v) => onChange(v ?? "")}
        onMount={handleMount}
        loading={
          <div className="flex items-center justify-center h-full bg-gray-900 text-gray-500 text-sm">
            Loading editor...
          </div>
        }
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: "on",
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 16, bottom: 16 },
          wordWrap: "on",
          bracketPairColorization: { enabled: true },
          formatOnPaste: true,
          renderLineHighlight: "line",
          smoothScrolling: true,
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
        }}
      />
    </div>
  );
}
