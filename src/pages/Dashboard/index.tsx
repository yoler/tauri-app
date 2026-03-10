import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/Header';
import { ContentArea } from '../../components/ContentArea';
import { CreateProjectModal } from '../../components/CreateProjectModal';

export interface Project {
  id: string;
  name: string;
  lastUpdated: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleProjectCreated = (e: CustomEvent) => {
      const newProject = e.detail as Project;
      setProjects(prev => [newProject, ...prev]);
    };
    window.addEventListener('project-created', handleProjectCreated as EventListener);
    return () => window.removeEventListener('project-created', handleProjectCreated as EventListener);
  }, []);

  const handleOpenProject = async (name: string) => {
    try {
      const { WebviewWindow } = await import('@tauri-apps/api/webviewWindow');
      const label = `workspace-${Date.now()}`;
      
      const webview = new WebviewWindow(label, {
        url: `/#/workspace?name=${encodeURIComponent(name)}`,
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
      navigate(`/workspace?name=${encodeURIComponent(name)}`);
    }
  };

  const handleCreateConfirm = async (name: string) => {
    setIsModalOpen(false);
    try {
      const { WebviewWindow } = await import('@tauri-apps/api/webviewWindow');
      const label = `workspace-${Date.now()}`;
      const newProject: Project = {
        id: Date.now().toString(),
        name,
        lastUpdated: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-'),
      };
      
      if (!projects.find(p => p.id === newProject.id)) {
        setProjects(prev => [newProject, ...prev]);
      }

      const webview = new WebviewWindow(label, {
        url: `/#/workspace?name=${encodeURIComponent(name)}`,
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
      // Fallback
      const newProject: Project = {
        id: Date.now().toString(),
        name,
        lastUpdated: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-'),
      };
      setProjects(prev => [newProject, ...prev]);
      navigate(`/workspace?name=${encodeURIComponent(name)}`);
    }
  };

  return (
    <>
      <div className="layout-container">
        <div className="main-layout">
          <Header view="dashboard" onToggleSidebar={() => {}} />
          <ContentArea projects={projects} onOpenModal={() => setIsModalOpen(true)} onOpenProject={handleOpenProject} />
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
