
import { useState } from "react";
import {
  Files,
  Search,
  Settings,
  FileCode2,
  ChevronDown,
  ChevronRight,
  Plus,
  Pencil,
  Trash2,
  // Check,
  // X,
} from "lucide-react";

interface SidebarProps {
  files: string[];
  selectedFile: string;
  onSelectFile: (file: string) => void;
  onCreateFile: (file: string) => void;
  onRenameFile: (oldName: string, newName: string) => void;
  onDeleteFile: (file: string) => void;
}

function Sidebar({
  files,
  selectedFile,
  onSelectFile,
  onCreateFile,
  onRenameFile,
  onDeleteFile,
}: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newFileName, setNewFileName] = useState("");
  const [renamingFile, setRenamingFile] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

  const createFile = () => {
    if (!newFileName.trim()) return;

    onCreateFile(newFileName);
    setNewFileName("");
    setIsCreating(false);
  };

  const startRename = (file: string) => {
    setRenamingFile(file);
    setRenameValue(file);
  };

  const finishRename = () => {
    if (renamingFile && renameValue.trim()) {
      onRenameFile(renamingFile, renameValue);
    }

    setRenamingFile(null);
    setRenameValue("");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-icons">
        <Files className="active-icon" />
        <Search />
        <Settings />
      </div>

      <div className="explorer">
        <div className="explorer-heading">
          <span>EXPLORER</span>
          <ChevronDown size={15} />
        </div>

        <div className="folder-heading">
          <div onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? (
              <ChevronDown size={15} />
            ) : (
              <ChevronRight size={15} />
            )}
          </div>

          <strong>MY PROJECT</strong>

          <button
            className="create-file-button"
            title="Create new file"
            onClick={() => {
              setIsExpanded(true);
              setIsCreating(true);
            }}
          >
            <Plus size={15} />
          </button>
        </div>

        {isExpanded && (
          <div className="file-list">
            {isCreating && (
              <input
                autoFocus
                className="new-file-input"
                placeholder="Enter filename..."
                value={newFileName}
                onChange={(event) => setNewFileName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") createFile();
                  if (event.key === "Escape") {
                    setIsCreating(false);
                    setNewFileName("");
                  }
                }}
              />
            )}

            {files.map((file) => (
              <div
                key={file}
                className={`file-item ${
                  selectedFile === file ? "selected-file" : ""
                }`}
                onClick={() => {
                  if (!renamingFile) onSelectFile(file);
                }}
              >
                {renamingFile === file ? (
                  <input
                    autoFocus
                    className="rename-file-input"
                    value={renameValue}
                    onChange={(event) => setRenameValue(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") finishRename();
                      if (event.key === "Escape") setRenamingFile(null);
                    }}
                    onBlur={finishRename}
                  />
                ) : (
                  <>
                    <FileCode2 size={16} />
                    <span>{file}</span>

                    <div className="file-actions">
                      <button
                        title="Rename file"
                        onClick={(event) => {
                          event.stopPropagation();
                          startRename(file);
                        }}
                      >
                        <Pencil size={13} />
                      </button>

                      <button
                        title="Delete file"
                        onClick={(event) => {
                          event.stopPropagation();
                          onDeleteFile(file);
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
