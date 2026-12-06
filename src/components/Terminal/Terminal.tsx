
import { useState } from "react";
import {
  Terminal as TerminalIcon,
  Trash2,
  ChevronDown,
} from "lucide-react";

function Terminal() {
  const [command, setCommand] = useState("");
  const [, setHistory] = useState<string[]>([]);
  const [output, setOutput] = useState<string[]>([
    "Welcome to WebIDE Terminal.",
    "Terminal interface initialized.",
    "Code execution will be connected to the backend.",
  ]);

  const [status, setStatus] = useState("Ready");

  const handleCommand = () => {
    const value = command.trim();

    if (!value) return;

    setHistory((previous) => [...previous, value]);

    if (value === "help") {
      setOutput((previous) => [
        ...previous,
        `webide $ ${value}`,
        "Available commands:",
        "help - Show available commands",
        "clear - Clear terminal output",
        "about - About WebIDE",
      ]);
    } else if (value === "clear") {
      setOutput([]);
    } else if (value === "about") {
      setOutput((previous) => [
        ...previous,
        `webide $ ${value}`,
        "WebIDE - Online Development Environment",
        "Version 1.0.0",
      ]);
    } else {
      setOutput((previous) => [
        ...previous,
        `webide $ ${value}`,
        `Command "${value}" is not available yet.`,
      ]);
    }

    setCommand("");
    setStatus("Ready");
  };

  return (
    <section className="terminal">
      <div className="terminal-header">
        <div>
          <TerminalIcon size={16} />
          <span>TERMINAL</span>
          <ChevronDown size={14} />
        </div>

        <div className="terminal-actions">
          <span className="terminal-status">{status}</span>

          <button
            title="Clear terminal"
            onClick={() => setOutput([])}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="terminal-body">
        {output.map((line, index) => (
          <div key={index} className="terminal-line">
            {line}
          </div>
        ))}

        <div className="terminal-input-row">
          <span className="terminal-prompt">webide $</span>

          <input
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleCommand();
            }}
            placeholder="Enter command..."
            spellCheck={false}
          />
        </div>
      </div>
    </section>
  );
}

export default Terminal;
