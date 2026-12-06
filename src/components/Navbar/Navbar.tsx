
import {
  Code2,
  Play,
  Settings,
  Bell,
  UserRound,
  ChevronDown,
} from "lucide-react";

interface NavbarProps {
  onRun: () => void;
}

function Navbar({ onRun }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="brand">
        <Code2 size={22} />
        <span>CodeSpace</span>
      </div>

      <div className="project-name">
        <span>My Project</span>
        <ChevronDown size={15} />
      </div>

      <div className="nav-actions">
        <button className="run-button" onClick={onRun}>
          <Play size={15} />
          Run
        </button>

        <Settings size={19} />
        <Bell size={19} />
        <UserRound size={19} />
      </div>
    </header>
  );
}

export default Navbar;
