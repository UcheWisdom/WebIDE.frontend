
import MonacoEditor from "@monaco-editor/react";
import { FileCode2, X } from "lucide-react";

interface EditorProps {
  fileName: string;
  code: string;
  openFiles: string[];
  onCodeChange: (code: string) => void;
  onSelectFile: (file: string) => void;
  onCloseFile: (file: any) => void;
}

function Editor({
  fileName,
  code,
  openFiles,
  onCodeChange,
  onSelectFile,
  onCloseFile,
}: EditorProps) {
  const getLanguage = (file: string) => {
    const extension = file.split(".").pop();

    switch (extension) {
      case "html":
        return "html";
      case "css":
        return "css";
      case "js":
        return "javascript";
      default:
        return "plaintext";
    }
  };

  return (
    <main className="editor">
      <div className="editor-tabs">
        {openFiles.map((file) => (
          <div
            key={file}
            className={`editor-tab ${
              fileName === file ? "active-editor-tab" : ""
            }`}
            onClick={() => onSelectFile(file)}
          >
            <FileCode2 size={15} />
            <span>{file}</span>

            <button
              onClick={(event) => {
                event.stopPropagation();
                onCloseFile(file);
              }}
              title={`Close ${file}`}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="editor-content">
        <MonacoEditor
          height="100%"
          language={getLanguage(fileName)}
          theme="vs-dark"
          value={code}
          onChange={(value) => onCodeChange(value ?? "")}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: "on",
            padding: { top: 15 },
            tabSize: 2,
          }}
        />
      </div>
    </main>
  );
}

export default Editor;
