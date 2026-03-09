import React, { useState } from 'react';
import { X, ChevronRight } from 'lucide-react';
import './CreateProjectModal.css';

interface CreateProjectModalProps {
  onClose: () => void;
  onConfirm: (name: string) => void;
}

export const CreateProjectModal: React.FC<CreateProjectModalProps> = ({ onClose, onConfirm }) => {
  const [projectName, setProjectName] = useState('');

  const handleConfirm = () => {
    if (projectName.trim()) {
      onConfirm(projectName);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <header className="modal-header">
          <h2 className="modal-title">新建作品</h2>
          <p className="modal-subtitle">仅需填写名称，即可新建作品（所有作品素材将自动保存至资产库）</p>
        </header>

        <div className="modal-body">
          <div className="form-group">
            <label className="input-label">
              作品名称(单集) <span className="required-star">*</span>
              <span className="label-note">(适用于有连续剧剧情的作品)</span>
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                className="project-name-input"
                placeholder="请填写本集作品名称"
                maxLength={25}
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
              <span className="char-count">{projectName.length} / 25</span>
            </div>
          </div>

          <div className="creation-steps">
            <p className="steps-title">作品创作，仅需4步</p>
            <div className="steps-list">
              <div className="step-item active">
                <div className="step-circle">1</div>
                <span className="step-text">全局设定</span>
              </div>
              <ChevronRight className="step-arrow" size={16} />
              <div className="step-item">
                <div className="step-circle">2</div>
                <span className="step-text">添加剧本(单集)</span>
              </div>
              <ChevronRight className="step-arrow" size={16} />
              <div className="step-item">
                <div className="step-circle">3</div>
                <span className="step-text">生成资产</span>
              </div>
              <ChevronRight className="step-arrow" size={16} />
              <div className="step-item">
                <div className="step-circle">4</div>
                <span className="step-text">生成视频</span>
              </div>
            </div>
          </div>
        </div>

        <footer className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>取消</button>
          <button className="btn-confirm" disabled={!projectName.trim()} onClick={handleConfirm}>
            确定新建
          </button>
        </footer>
      </div>
    </div>
  );
};
