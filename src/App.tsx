import { useState, useEffect } from 'react';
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
  // Determine which "mode" this window is in
  const isWorkspaceWindow = window.location.hash.startsWith('#workspace');

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(!isWorkspaceWindow); // open modal immediately in workspace window
  const [view, setView] = useState<'dashboard' | 'workspace'>(isWorkspaceWindow ? 'workspace' : 'dashboard');
  const [activeStep, setActiveStep] = useState(1);
  const [projectName, setProjectName] = useState(() => {
    // Read project name from URL if in workspace window
    const params = new URLSearchParams(window.location.hash.replace('#workspace?', ''));
    return params.get('name') || '';
  });
  const [projects, setProjects] = useState<Project[]>([]);

  // Listen for project creation events from workspace windows (via custom events)
  useEffect(() => {
    const handleProjectCreated = (e: CustomEvent) => {
      const newProject = e.detail as Project;
      setProjects(prev => [newProject, ...prev]);
    };
    window.addEventListener('project-created', handleProjectCreated as EventListener);
    return () => window.removeEventListener('project-created', handleProjectCreated as EventListener);
  }, []);

  const handleCreateConfirm = (name: string) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name,
      lastUpdated: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-'),
    };

    setProjects(prev => [newProject, ...prev]);
    setProjectName(name);
    setView('workspace');
    setActiveStep(1);
    setIsModalOpen(false);
  };

  const handleOpenWorkspace = async (name: string) => {
    try {
      const { WebviewWindow } = await import('@tauri-apps/api/webviewWindow');
      const label = `workspace-${Date.now()}`;
      const newProject: Project = {
        id: Date.now().toString(),
        name,
        lastUpdated: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-'),
      };
      setProjects(prev => [newProject, ...prev]);

      const webview = new WebviewWindow(label, {
        url: `/#workspace?name=${encodeURIComponent(name)}`,
        title: `${name} - 虾玩漫剧工厂`,
        width: 1200,
        height: 800,
        minWidth: 900,
        minHeight: 600,
        center: true,
      });

      webview.once('tauri://error', (e) => {
        console.error('Window error:', e);
      });
    } catch (err) {
      console.error('Failed to open workspace window:', err);
      // Fallback: open inline
      setProjectName(name);
      setView('workspace');
      setActiveStep(1);
    }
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
          onLogoClick={isWorkspaceWindow ? undefined : () => setView('dashboard')}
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
              onOpenModal={() => { void handleOpenWorkspace(''); }}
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
          onClose={() => {
            setIsModalOpen(false);
            if (isWorkspaceWindow) {
              import('@tauri-apps/api/window').then(({ getCurrentWindow }) => {
                getCurrentWindow().close();
              });
            }
          }}
          onConfirm={isWorkspaceWindow ? handleCreateConfirm : (name: string) => { void handleOpenWorkspace(name); }}
        />
      )}
    </>
  );
}

export default App;
