import React from 'react';
import { Monitor, Smartphone, Info } from 'lucide-react';
import './GlobalSettings.css';

export const GlobalSettings: React.FC = () => {
  return (
    <div className="global-settings">
      <section className="settings-section">
        <h3 className="section-title">选择画面比例</h3>
        <div className="options-grid ratios">
          <button className="option-btn active">
            <Monitor size={20} />
            <span>16:9</span>
          </button>
          <button className="option-btn">
            <Smartphone size={20} />
            <span>9:16</span>
          </button>
          <button className="option-btn">
            <Monitor size={20} style={{transform: 'rotate(90deg)'}} />
            <span>4:3</span>
          </button>
          <button className="option-btn">
            <Smartphone size={20} style={{transform: 'rotate(90deg)'}} />
            <span>3:4</span>
          </button>
          <button className="option-btn">
            <Smartphone size={20} />
            <span>1:1</span>
          </button>
          <button className="option-btn">
            <Monitor size={20} />
            <span>21:9</span>
          </button>
        </div>
      </section>

      <section className="settings-section">
        <h3 className="section-title">选择剧本类型</h3>
        <div className="options-grid">
          <button className="option-btn active">剧情演绎</button>
          <button className="option-btn">真人解说漫</button>
        </div>
      </section>

      <section className="settings-section">
        <h3 className="section-title">选择模型策略</h3>
        <div className="options-grid">
          <button className="option-btn active">省钱优先</button>
          <button className="option-btn">画质优先</button>
        </div>
      </section>

      <section className="settings-section">
        <div className="section-header">
          <h3 className="section-title">选择创作模式</h3>
          <Info size={14} className="info-icon" />
        </div>
        <div className="options-grid">
          <button className="option-btn active">图生视频模式</button>
          <button className="option-btn">多参生视频模式</button>
        </div>
      </section>

      <section className="settings-section">
        <div className="section-header">
          <h3 className="section-title">选择分镜图生成模式</h3>
          <Info size={14} className="info-icon" />
        </div>
        <div className="options-grid">
          <button className="option-btn active">自动生成单张分镜图</button>
          <button className="option-btn">自动生成九宫格机位分镜图</button>
        </div>
      </section>

      <section className="settings-section">
        <div className="section-header">
          <h3 className="section-title">选择画面风格</h3>
          <Info size={14} className="info-icon" />
        </div>
        <p className="sub-text">已选风格</p>
        <div className="style-placeholder">
           <div className="style-card">
              <div className="style-img"></div>
           </div>
        </div>
      </section>
    </div>
  );
};
