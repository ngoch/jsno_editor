import { useState, useCallback, useEffect } from "react";
import * as prettier from "prettier/standalone";
import * as prettierBabel from "prettier/plugins/babel";
import * as prettierEstree from "prettier/plugins/estree";
import Toolbar from "./components/Toolbar";
import JsonEditor from "./components/JsonEditor";
import ErrorDisplay from "./components/ErrorDisplay";

const DEFAULT_JSON = JSON.stringify(
  {
    name: "JSON Editor",
    version: "1.0.0",
    description: "A modern JSON editor with formatting and validation",
    features: ["syntax highlighting", "prettier formatting", "validation"],
    settings: {
      theme: "dark",
      tabSize: 2,
    },
  },
  null,
  2
);

function validateJson(text) {
  if (!text.trim()) return null;
  try {
    JSON.parse(text);
    return null;
  } catch (e) {
    const match = e.message.match(/at position (\d+)(?: \(line (\d+) column (\d+)\))?/);
    if (match) {
      const line = match[2] || "?";
      const col = match[3] || "?";
      return `${e.message.split(" at position")[0]} (line ${line}, column ${col})`;
    }
    return e.message;
  }
}

export default function App() {
  const [content, setContent] = useState(DEFAULT_JSON);
  const [error, setError] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    setError(validateJson(content));
  }, [content]);

  const handleFormat = useCallback(async () => {
    try {
      const formatted = await prettier.format(content, {
        parser: "json",
        plugins: [prettierBabel, prettierEstree],
        tabWidth: 2,
        trailingComma: "all",
      });
      setContent(formatted);
    } catch {
      // formatting error already shown via validation
    }
  }, [content]);

  const handleUpload = useCallback((text) => {
    setContent(text);
  }, []);

  const handleDownload = useCallback(() => {
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[T:]/g, "-");
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `json_${timestamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [content]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  }, [content]);

  const handleClear = useCallback(() => {
    setContent("");
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <header className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-1.5 bg-indigo-600/20 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-5 text-indigo-400"
              >
                <path
                  fillRule="evenodd"
                  d="M3 6a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3V6ZM3 15.75a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2.25Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3v-2.25Z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h1 className="text-xl font-semibold tracking-tight">
              JSON Editor
            </h1>
          </div>
          <p className="text-sm text-gray-500 ml-11">
            Edit, format, and validate JSON with syntax highlighting
          </p>
        </header>

        <div className="space-y-3">
          <Toolbar
            onFormat={handleFormat}
            onUpload={handleUpload}
            onDownload={handleDownload}
            onCopy={handleCopy}
            onClear={handleClear}
            copySuccess={copySuccess}
          />

          <JsonEditor value={content} onChange={setContent} error={error} />

          <div className="flex items-center justify-between">
            <ErrorDisplay error={error} />
            {!error && content.trim() && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="size-3.5"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                Valid JSON
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
