import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import AllProjects from "./pages/AllProjects";

export default function App() {
  return (
    <ThemeProvider>
      <div className="grain" style={{ minHeight: "100vh", background: "var(--bg)" }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<AllProjects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
        </Routes>
      </div>
    </ThemeProvider>
  );
}
