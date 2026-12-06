import { GitBranch } from "lucide-react";

function StatusBar() {
  return (
    <footer className="status-bar">
      <div>
        <GitBranch size={14} />
        <span>main</span>
        <span>WebIDE</span>
      </div>

      <div>
        <span>TypeScript</span>
        <span>UTF-8</span>
        <span>Ln 1, Col 1</span>
      </div>
    </footer>
  );
}

export default StatusBar;