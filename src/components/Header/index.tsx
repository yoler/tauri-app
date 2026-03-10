import React from 'react';
import { AlignJustify, Box, Folder, User, Building2 } from 'lucide-react';
import './index.css';

interface HeaderProps {
  onToggleSidebar: () => void;
  view?: 'dashboard' | 'workspace';
  projectName?: string;
  onNextStep?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onToggleSidebar, 
  view = 'dashboard', 
  projectName, 
  onNextStep 
}) => {
  return (
    <header className="header">
      {view === 'workspace' && (
        <button className="menu-toggle" onClick={onToggleSidebar}>
          <AlignJustify size={20} />
        </button>
      )}

      {view === 'dashboard' ? (
        <div className="tab-group">
          <button className="tab-btn">
            <Box size={16} />
            案例广场
          </button>
          <button className="tab-btn active">
            <Folder size={16} />
            我的作品
          </button>
          <button className="tab-btn">
            <User size={16} />
            个人资产库
          </button>
          <button className="tab-btn">
            <Building2 size={16} />
            公司资产库
          </button>
        </div>
      ) : (
        <div className="workspace-header">
          <span className="workspace-title">{projectName}</span>
          <button className="next-step-btn" onClick={onNextStep}>下一步</button>
        </div>
      )}
    </header>
  );
};
