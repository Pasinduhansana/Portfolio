import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ModernPortfolio from "./components/ModernPortfolio";
import TerminalShell from "./components/TerminalShell";
import RetroDesktop from "./components/RetroDesktop";
import { portfolioData } from "./data/portfolioData";

function App() {
  const [currentMode, setCurrentMode] = useState("modern");
  const [openTerminalOnReturn, setOpenTerminalOnReturn] = useState(false);

  const handleSwitchToTerminal = () => {
    setCurrentMode("terminal");
    setOpenTerminalOnReturn(false);
  };

  const handleSwitchToRetro = (withTerminal = false) => {
    setCurrentMode("retro");
    setOpenTerminalOnReturn(withTerminal);
  };

  const handleSwitchToModern = () => {
    setCurrentMode("modern");
    setOpenTerminalOnReturn(false);
  };

  return (
    <div className="w-full min-h-screen">
      <AnimatePresence mode="wait">
        {currentMode === "modern" && (
          <ModernPortfolio
            key="modern"
            portfolioData={portfolioData}
            onSwitchToRetro={handleSwitchToRetro}
            onSwitchToTerminal={handleSwitchToTerminal}
          />
        )}

        {currentMode === "terminal" && (
          <TerminalShell key="terminal" portfolioData={portfolioData} onSwitchToRetro={handleSwitchToRetro} onSwitchToModern={handleSwitchToModern} />
        )}

        {currentMode === "retro" && (
          <RetroDesktop
            key="retro"
            portfolioData={portfolioData}
            onSwitchToTerminal={handleSwitchToTerminal}
            onSwitchToModern={handleSwitchToModern}
            openTerminalWindow={openTerminalOnReturn}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
