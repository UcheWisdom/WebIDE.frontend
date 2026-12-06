
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import Editor from "./components/Editor/Editor";
import Terminal from "./components/Terminal/Terminal";
import Preview from "./components/Preview/Preview";
import StatusBar from "./components/StatusBar/StatusBar";

import Login from "./components/Login";
import Register from "./components/Register";
import VerifyEmail from "./components/VerifyEmail";

import { AuthProvider, useAuth } from "./context/AuthContext";

import "./App.css";

const initialFiles: Record<string, string> = {
  "index.html": `<!DOCTYPE html>
<html>
<head>
    <title>My CodeSpace Project</title>
</head>
<body>
    <h1>Welcome to CodeSpace</h1>
    <p>Start writing your code here.</p>
</body>
</html>`,

  "style.css": `body {
  background: #ffffff;
  font-family: Arial, sans-serif;
}

h1 {
  color: blue;
}`,

  "script.js": `console.log("Welcome to CodeSpace!");`,
};

type AuthView = "login" | "register" | "verify";

function AppContent() {
  const {
    user,
    isAuthenticated,
    isLoading,
    logout,
  } = useAuth();

  const [authView, setAuthView] = useState<AuthView>("login");
  const [verificationEmail, setVerificationEmail] = useState("");

  const [files, setFiles] = useState<Record<string, string>>(() => {
    try {
      const savedFiles = localStorage.getItem("webide-files");
      return savedFiles ? JSON.parse(savedFiles) : initialFiles;
    } catch {
      return initialFiles;
    }
  });

  const [previewKey, setPreviewKey] = useState(0);
  const [selectedFile, setSelectedFile] = useState("index.html");
  const [openFiles, setOpenFiles] = useState<string[]>(["index.html"]);

  const handleRun = () => {
    setPreviewKey((previous) => previous + 1);
  };

  useEffect(() => {
    localStorage.setItem("webide-files", JSON.stringify(files));
  }, [files]);

  const handleSelectFile = (file: string) => {
    setOpenFiles((previous) =>
      previous.includes(file) ? previous : [...previous, file]
    );

    setSelectedFile(file);
  };

  const handleCreateFile = (fileName: string) => {
    const name = fileName.trim();

    if (!name || /[<>:"/\\|?*]/.test(name)) {
      alert("Enter a valid filename.");
      return;
    }

    if (Object.prototype.hasOwnProperty.call(files, name)) {
      alert("A file with this name already exists.");
      return;
    }

    setFiles((previous) => ({
      ...previous,
      [name]: "",
    }));

    setOpenFiles((previous) => [...previous, name]);
    setSelectedFile(name);
  };

  const handleRenameFile = (oldName: string, newName: string) => {
    const name = newName.trim();

    if (!name || /[<>:"/\\|?*]/.test(name)) {
      alert("Enter a valid filename.");
      return;
    }

    if (
      name !== oldName &&
      Object.prototype.hasOwnProperty.call(files, name)
    ) {
      alert("A file with this name already exists.");
      return;
    }

    if (name === oldName) return;

    setFiles((previous) => {
      const updated = { ...previous };

      updated[name] = updated[oldName];
      delete updated[oldName];

      return updated;
    });

    setOpenFiles((previous) =>
      previous.map((file) => (file === oldName ? name : file))
    );

    if (selectedFile === oldName) {
      setSelectedFile(name);
    }
  };

  const handleDeleteFile = (file: string) => {
    if (Object.keys(files).length === 1) {
      alert("Your project must contain at least one file.");
      return;
    }

    if (!window.confirm(`Delete ${file}?`)) return;

    const remainingFiles = Object.keys(files).filter(
      (item) => item !== file
    );

    const updatedFiles = { ...files };
    delete updatedFiles[file];

    setFiles(updatedFiles);

    setOpenFiles((previous) =>
      previous.filter((item) => item !== file)
    );

    if (selectedFile === file) {
      const nextFile = remainingFiles[0];

      setSelectedFile(nextFile);

      setOpenFiles((previous) =>
        previous.includes(nextFile)
          ? previous
          : [...previous, nextFile]
      );
    }
  };

  const handleCodeChange = (newCode: string) => {
    setFiles((previous) => ({
      ...previous,
      [selectedFile]: newCode,
    }));
  };

  const handleCloseFile = (file: string) => {
    if (openFiles.length === 1) return;

    const remainingFiles = openFiles.filter(
      (item) => item !== file
    );

    setOpenFiles(remainingFiles);

    if (selectedFile === file) {
      const nextFile =
        remainingFiles[
          Math.max(0, openFiles.indexOf(file) - 1)
        ];

      setSelectedFile(nextFile);
    }
  };

  if (isLoading) {
    return <div className="auth-loading">Loading CodeSpace...</div>;
  }

  if (!isAuthenticated) {
    if (authView === "register") {
      return (
        <Register
          onSwitchToLogin={() => setAuthView("login")}
          onRegistrationSuccess={(email) => {
            setVerificationEmail(email);
            setAuthView("verify");
          }}
        />
      );
    }

    if (authView === "verify") {
      return (
        <VerifyEmail
          email={verificationEmail}
          onVerificationSuccess={() => setAuthView("login")}
          onSwitchToLogin={() => setAuthView("login")}
        />
      );
    }

    return (
      <Login
        onSwitchToRegister={() => setAuthView("register")}
        onSwitchToVerify={(email) => {
          setVerificationEmail(email);
          setAuthView("verify");
        }}
      />
    );
  }

  return (
    <div className="ide-container">
      <Navbar onRun={handleRun} />

      <div className="ide-workspace">
        <Sidebar
          files={Object.keys(files)}
          selectedFile={selectedFile}
          onSelectFile={handleSelectFile}
          onCreateFile={handleCreateFile}
          onRenameFile={handleRenameFile}
          onDeleteFile={handleDeleteFile}
        />

        <div className="main-workspace">
          <div className="editor-preview-layout">
            <Editor
              fileName={selectedFile}
              code={files[selectedFile]}
              openFiles={openFiles}
              onCodeChange={handleCodeChange}
              onSelectFile={handleSelectFile}
              onCloseFile={handleCloseFile}
            />

            <Preview
              key={previewKey}
              html={files["index.html"] ?? ""}
              css={files["style.css"] ?? ""}
              js={files["script.js"] ?? ""}
            />
          </div>

          <Terminal />
        </div>
      </div>

      <StatusBar />

      <button
        type="button"
        onClick={logout}
        title={`Sign out ${user?.email ?? ""}`}
        className="codespace-logout"
      >
        Sign out
      </button>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
