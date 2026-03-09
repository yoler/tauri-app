import { Clapperboard, Check } from 'lucide-react';
import './Sidebar.css';

const steps = [
  '全局设定',
  '故事剧本',
  '场景角色道具',
  '分镜脚本',
  '分镜视频',
  '配音对口型',
  '视频预览',
];

interface SidebarProps {
  isCollapsed: boolean;
  activeStep?: number;
  onStepClick?: (step: number) => void;
  onLogoClick?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, activeStep, onStepClick, onLogoClick }) => {
  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="logo-area" onClick={onLogoClick}>
        <div className="logo-icon">
          <Clapperboard size={24} color="#95f16c" />
        </div>
        <span className="logo-text">虾玩漫剧工厂</span>
      </div>

      <nav className="stepper-nav">
        {steps.map((step, index) => {
          const stepNum = index + 1;
          const isActive = activeStep === stepNum;
          const isCompleted = activeStep ? stepNum < activeStep : false;

          return (
            <div 
              key={index} 
              className={`step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              onClick={() => onStepClick?.(stepNum)}
            >
              <div className="step-number-container">
                <div className="step-number">
                  {isCompleted ? <Check size={12} /> : stepNum}
                </div>
                {index < steps.length - 1 && <div className="step-line"></div>}
              </div>
              <span className="step-label">{step}</span>
              {isActive && <Check className="active-check" size={14} />}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};
