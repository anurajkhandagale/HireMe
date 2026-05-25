import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-ai-coach-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="coach-container">
      <!-- Header Area (matching Image 2) -->
      <header class="coach-header">
        <div class="header-left">
          <h1>AI Coach <span class="text-gradient">Analysis</span></h1>
          <p class="subtitle">Post-interview deep dive for Session #249: Technical Lead Role</p>
        </div>
        <div class="header-actions">
          <button class="btn-secondary" style="padding: 10px 20px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;">
              <path d="M12 8v4l3 3M12 2a10 10 0 1 0 10 10h-2A8 8 0 1 1 12 4V2Z"/>
            </svg>
            View History
          </button>
          <a routerLink="/dashboard/live-interview" class="btn-primary" style="padding: 10px 20px;">
            Start New Mock
          </a>
        </div>
      </header>

      <!-- Row 1: Executive Summary & Eye Contact -->
      <div class="row-1">
        <!-- Executive Summary -->
        <div class="card glass-panel exec-summary">
          <div class="exec-left">
            <span class="card-subtitle flex-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.5" style="margin-right: 6px;">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              Executive Summary
            </span>
            <p class="summary-text">
              Your performance demonstrated exceptional clarity in system design. However, your stress levels spiked during the "Conflict Resolution" segment. The AI recommends practicing rhythmic breathing when discussing past team disagreements.
            </p>
            
            <div class="metric-circles">
              <div class="sub-circle">
                <span class="sub-val text-gradient">94%</span>
                <span class="sub-lbl">OVERALL READINESS</span>
              </div>
              <div class="sub-circle">
                <span class="sub-val" style="color: #34d399">High</span>
                <span class="sub-lbl">HIRE PROBABILITY</span>
              </div>
              <div class="sub-circle">
                <span class="sub-val" style="color: var(--accent-orange)">Optimal</span>
                <span class="sub-lbl">COGNITIVE LOAD</span>
              </div>
            </div>
          </div>
          
          <div class="exec-right">
            <div class="circular-progress-large">
              <svg viewBox="0 0 100 100">
                <circle class="ring-bg" cx="50" cy="50" r="42"></circle>
                <circle class="ring-fill" cx="50" cy="50" r="42" stroke-dasharray="264" stroke-dashoffset="15"></circle>
              </svg>
              <div class="circle-content">
                <span class="c-num text-gradient">94</span>
                <span class="c-lbl">ELITE</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Eye Contact Analytics -->
        <div class="card glass-panel eye-contact">
          <div class="eye-header">
            <div class="eye-icon-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <span class="eye-badge">+12% vs last</span>
          </div>

          <h3 class="card-title">Eye Contact</h3>
          <p class="eye-desc">
            Maintained focus for 88% of the session. Engagement peaked during technical explanations.
          </p>

          <div class="slider-progress-wrapper">
            <div class="slider-bar">
              <div class="slider-fill" style="width: 88%"></div>
            </div>
            <div class="slider-labels">
              <span>PASSIVE</span>
              <span>HYPER-FOCUS</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 2: Biometric Stress Timeline (matching Image 2) -->
      <div class="card glass-panel stress-card">
        <span class="card-subtitle">Biometric Stress Timeline</span>
        <h3 class="stress-title">Real-time cortisol proxy detection via micro-expression analysis</h3>

        <!-- Chart Legend -->
        <div class="chart-legend">
          <div class="legend-item">
            <span class="dot bg-primary"></span>
            <span>Pulse Rate</span>
          </div>
          <div class="legend-item">
            <span class="dot bg-orange"></span>
            <span>Stress Level</span>
          </div>
        </div>

        <!-- Timeline Bar Graph -->
        <div class="stress-graph-wrapper">
          <div class="stress-bars">
            <div class="s-bar-col" *ngFor="let value of timelineData; let i = index">
              <!-- High-stress highlight marker on bar #6 -->
              <div class="spike-annotation" *ngIf="i === 6">
                <span class="anno-text">CRITICAL QUESTION: "Why did you leave?"</span>
                <div class="anno-line"></div>
                <div class="anno-dot"></div>
              </div>
              <div class="s-bar" [class.highlight]="i === 6" [style.height.%]="value"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .coach-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
      text-align: left;
    }

    .coach-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .coach-header h1 {
      font-size: 2.25rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: white;
    }

    .subtitle {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .card-subtitle {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
      display: block;
      margin-bottom: 12px;
    }

    .flex-row {
      display: flex;
      align-items: center;
    }

    /* Row 1 Layout */
    .row-1 {
      display: grid;
      grid-template-columns: 1.8fr 1fr;
      gap: 20px;
    }

    .card {
      padding: 32px;
    }

    /* Executive Summary details */
    .exec-summary {
      display: grid;
      grid-template-columns: 1fr 180px;
      gap: 30px;
    }

    .exec-left {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 20px;
    }

    .summary-text {
      font-size: 1.05rem;
      color: var(--text-primary);
      line-height: 1.6;
    }

    .metric-circles {
      display: flex;
      gap: 28px;
    }

    .sub-circle {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .sub-val {
      font-size: 1.5rem;
      font-weight: 800;
    }

    .sub-lbl {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    /* Circular Progress Circle Large */
    .exec-right {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .circular-progress-large {
      position: relative;
      width: 150px;
      height: 150px;
    }

    .circular-progress-large svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    .ring-bg {
      fill: none;
      stroke: rgba(255, 255, 255, 0.03);
      stroke-width: 6;
    }

    .ring-fill {
      fill: none;
      stroke: var(--primary);
      stroke-width: 6;
      stroke-linecap: round;
      filter: drop-shadow(0 0 8px var(--primary));
    }

    .circle-content {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .c-num {
      font-size: 2.75rem;
      font-weight: 800;
      line-height: 1;
    }

    .c-lbl {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      font-weight: 800;
      color: var(--text-secondary);
      letter-spacing: 0.1em;
      margin-top: 4px;
    }

    /* Eye Contact Card */
    .eye-contact {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }

    .eye-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .eye-icon-box {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background: rgba(139, 92, 246, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(139, 92, 246, 0.15);
    }

    .eye-badge {
      font-size: 0.75rem;
      background: rgba(139, 92, 246, 0.1);
      border: 1px solid rgba(139, 92, 246, 0.2);
      color: #c084fc;
      padding: 3px 10px;
      border-radius: 999px;
      font-weight: 600;
    }

    .card-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: white;
    }

    .eye-desc {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    .slider-progress-wrapper {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .slider-bar {
      height: 6px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .slider-fill {
      height: 100%;
      background: var(--gradient-main);
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.4);
      border-radius: 99px;
    }

    .slider-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    /* Row 2: Biometric Stress Timeline */
    .stress-card {
      display: flex;
      flex-direction: column;
      gap: 12px;
      position: relative;
    }

    .stress-title {
      font-size: 1.15rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 12px;
    }

    .chart-legend {
      display: flex;
      gap: 20px;
      font-size: 0.8rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
      margin-bottom: 20px;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .legend-item .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }

    .legend-item .dot.bg-primary { background: var(--primary); }
    .legend-item .dot.bg-orange { background: var(--accent-orange); }

    .stress-graph-wrapper {
      height: 240px;
      display: flex;
      align-items: flex-end;
      position: relative;
      margin-top: 40px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 2px;
    }

    .stress-bars {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      position: relative;
    }

    .s-bar-col {
      width: calc(100% / 12);
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: center;
      position: relative;
    }

    .s-bar {
      width: 36px;
      height: 0%;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border-color);
      border-radius: 6px 6px 0 0;
      transition: height 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
    }

    .s-bar.highlight {
      background: linear-gradient(180deg, var(--accent-orange) 0%, rgba(249, 115, 22, 0.1) 100%);
      border-color: var(--accent-orange);
      box-shadow: 0 0 15px rgba(249, 115, 22, 0.3);
    }

    /* Annotation box exact replica */
    .spike-annotation {
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 10px;
      z-index: 10;
      pointer-events: none;
      width: max-content;
    }

    .anno-text {
      background: #08090d;
      border: 1px solid var(--accent-orange);
      color: var(--accent-orange);
      font-size: 0.75rem;
      font-family: var(--font-mono);
      padding: 6px 12px;
      border-radius: 999px;
      box-shadow: 0 0 10px rgba(249, 115, 22, 0.2);
    }

    .anno-line {
      width: 1px;
      height: 32px;
      background: var(--accent-orange);
    }

    .anno-dot {
      width: 6px;
      height: 6px;
      background: var(--accent-orange);
      border-radius: 50%;
      box-shadow: 0 0 6px var(--accent-orange);
      margin-top: -3px;
    }

    @media (max-width: 900px) {
      .row-1 {
        grid-template-columns: 1fr;
      }
      .exec-summary {
        grid-template-columns: 1fr;
      }
      .exec-right {
        margin-top: 20px;
      }
    }
  `]
})
export class AICoachDashboard implements OnInit, OnDestroy {
  public timelineData: number[] = [];
  private sub: Subscription | null = null;

  constructor(private mockService: MockDataService) {}

  public ngOnInit() {
    this.sub = this.mockService.stressTimeline.subscribe(data => {
      this.timelineData = data;
    });
  }

  public ngOnDestroy() {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
