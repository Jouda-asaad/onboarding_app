import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WorkflowProvider } from './context/WorkflowContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import WorkflowList from './pages/WorkflowList';
import WorkflowInstance from './pages/WorkflowInstance';
import TemplateBuilder from './pages/TemplateBuilder';
import BlockersView from './pages/BlockersView';
import AuditLog from './pages/AuditLog';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <ThemeProvider>
      <WorkflowProvider>
        <Router>
          <div className="app-layout">
            <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
            <main className="main-content">
              <Header onMenuToggle={toggleSidebar} />
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/workflows" element={<WorkflowList />} />
                <Route path="/workflows/:id" element={<WorkflowInstance />} />
                <Route path="/templates" element={<TemplateBuilder />} />
                <Route path="/blockers" element={<BlockersView />} />
                <Route path="/audit" element={<AuditLog />} />
              </Routes>
            </main>
          </div>
        </Router>
      </WorkflowProvider>
    </ThemeProvider>
  );
}

export default App;
