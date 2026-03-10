import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';

export default function Workspace() {
  const [searchParams] = useSearchParams();
  const name = searchParams.get('name') || '';
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className={`layout-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        isCollapsed={isCollapsed}
        activeStep={activeStep}
        onStepClick={setActiveStep}
      />
      <div className="main-layout">
        <Header
          onToggleSidebar={() => setIsCollapsed(!isCollapsed)}
          view="workspace"
          projectName={name}
          onNextStep={() => setActiveStep(prev => Math.min(prev + 1, 6))}
        />
        <div className="workspace-view">
          <div className="workspace-placeholder">
            <div className="placeholder-content">
              <h3>步骤 {activeStep}</h3>
              <p>该功能模块正在开发中，按图中 UI 演示目前先留空。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
