import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ContentArea } from './components/ContentArea';
import { CreateProjectModal } from './components/CreateProjectModal';
import { GlobalSettings } from './components/GlobalSettings';
import './App.css';

interface Project {
  id: string;
  name: string;
  lastUpdated: string;
}

function App() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [view, setView] = useState<'dashboard' | 'workspace'>('dashboard');
  const [activeStep, setActiveStep] = useState(1);
  const [projectName, setProjectName] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);

  const handleCreateConfirm = (name: string) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name,
      lastUpdated: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    
    setProjects(prev => [newProject, ...prev]);
    setProjectName(name);
    setView('workspace');
    setActiveStep(1);
    setIsModalOpen(false);
  };

  return (
    <>
      <div className={`layout-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Sidebar 
          isCollapsed={isCollapsed} 
          activeStep={view === 'workspace' ? activeStep : undefined}
          onStepClick={view === 'workspace' ? (step: number) => {
            if (step === 1) {
              setIsModalOpen(true);
            } else {
              setActiveStep(step);
            }
          } : undefined}
          onLogoClick={() => setView('dashboard')}
        />
        <div className="main-layout">
          <Header 
            onToggleSidebar={() => setIsCollapsed(!isCollapsed)} 
            view={view}
            projectName={projectName}
            onNextStep={() => setActiveStep((prev: number) => Math.min(prev + 1, 7))}
          />
          {view === 'dashboard' ? (
            <ContentArea 
              projects={projects} 
              onOpenModal={() => setIsModalOpen(true)} 
            />
          ) : (
            <div className="workspace-view">
              {activeStep === 1 ? (
                <GlobalSettings />
              ) : (
                <div className="workspace-placeholder">
                   <div className="placeholder-content">
                      <h3>步骤 {activeStep}</h3>
                      <p>该功能模块正在开发中，按图中 UI 演示目前先留空。</p>
                   </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      {isModalOpen && (
        <CreateProjectModal 
          onClose={() => setIsModalOpen(false)} 
          onConfirm={handleCreateConfirm}
        />
      )}
    </>
  );
}

export default App;
