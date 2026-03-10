import React from 'react';
import { Plus, Share2, MoreHorizontal, Network } from 'lucide-react';
import './index.css';

interface Project {
  id: string;
  name: string;
  lastUpdated: string;
}

interface ContentAreaProps {
  projects: Project[];
  onOpenModal: () => void;
  onOpenProject: (name: string) => void;
}

export const ContentArea: React.FC<ContentAreaProps> = ({ projects, onOpenModal, onOpenProject }) => {
  return (
    <main className="content-area">
      <div className="projects-grid">
        
        {/* Create New Card */}
        <div className="project-card create-card" onClick={onOpenModal}>
          <div className="create-icon-wrapper">
            <Plus size={24} color="#111" />
          </div>
          <span className="create-text">创建视频</span>
        </div>

        {/* Existing Projects */}
        {projects.map(project => (
          <div key={project.id} className="project-card" onClick={() => onOpenProject(project.name)} style={{ cursor: 'pointer' }}>
            <div className="project-thumbnail">
              <Network size={40} color="rgba(255,255,255,0.4)" />
            </div>
            <div className="project-meta">
              <div className="project-title-row">
                <span className="project-name">{project.name}</span>
              </div>
              <div className="project-footer-row">
                <span className="project-date">最后更新：{project.lastUpdated}</span>
                <div className="project-actions">
                  <Share2 size={16} className="action-icon" />
                  <MoreHorizontal size={16} className="action-icon" />
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>

      <div className="loading-indicator">
        <div className="spinner"></div>
        <span>已加载全部内容</span>
      </div>
    </main>
  );
};
