import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MockDataService, UserProfile } from '../../../services/mock-data.service';

@Component({
  selector: 'app-candidate-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="candidate-container">
      <!-- Top Welcome Banner -->
      <header class="dashboard-header" *ngIf="user">
        <div class="header-left">
          <span class="header-pre">WELCOME BACK, COMMANDER</span>
          <h1>{{ user.fullName }}</h1>
        </div>
        <div class="header-actions">
          <a routerLink="/dashboard/live-interview" class="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="2" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            Enter Live Room
          </a>
        </div>
      </header>

      <!-- Dashboard Grid -->
      <div class="dashboard-grid">
        <!-- AI Confidence Score -->
        <div class="grid-card glass-panel flex-col flex-center">
          <span class="card-subtitle">AI Confidence Index</span>
          <div class="circular-score-wrapper">
            <svg class="score-ring" viewBox="0 0 100 100">
              <circle class="ring-bg" cx="50" cy="50" r="45"></circle>
              <circle class="ring-active" cx="50" cy="50" r="45" [style.strokeDashoffset]="141"></circle>
            </svg>
            <div class="score-label">
              <span class="score-num text-gradient">92%</span>
              <span class="score-sub font-gradient">ELITE</span>
            </div>
          </div>
          <p class="score-desc">Overall capability mapping placing you in the top 1.5% of senior applicants.</p>
        </div>

        <!-- Resume Analysis -->
        <div class="grid-card glass-panel">
          <span class="card-subtitle">Resume Indexing Analysis</span>
          <h3 class="card-title text-gradient">Match Confidence: 94%</h3>
          <p class="card-desc">Your resume parses with high technical weight matching FAANG compiler requirements. Skill coverage is solid.</p>
          
          <div class="resume-metrics">
            <div class="r-metric">
              <span>Readability</span>
              <div class="bar-container"><div class="bar bg-green" style="width: 95%"></div></div>
              <span>95%</span>
            </div>
            <div class="r-metric">
              <span>Semantic Depth</span>
              <div class="bar-container"><div class="bar bg-primary" style="width: 88%"></div></div>
              <span>88%</span>
            </div>
            <div class="r-metric">
              <span>Action Verbs</span>
              <div class="bar-container"><div class="bar bg-purple" style="width: 90%"></div></div>
              <span>90%</span>
            </div>
          </div>
        </div>

        <!-- Interview Readiness & Suggestions -->
        <div class="grid-card glass-panel">
          <span class="card-subtitle">AI Vector Recommendations</span>
          <ul class="rec-list">
            <li>
              <span class="bullet font-gradient">●</span>
              <div>
                <strong>Optimize dynamic programming responses:</strong>
                <p>AI Coach detected a minor delay (14s) when modeling the DP subproblems in the whiteboard tab.</p>
              </div>
            </li>
            <li>
              <span class="bullet font-gradient">●</span>
              <div>
                <strong>Consolidate BFS graphs:</strong>
                <p>Increase pathfinding accuracy by writing edge conditions for multi-source vertices.</p>
              </div>
            </li>
            <li>
              <span class="bullet font-gradient">●</span>
              <div>
                <strong>Calibrate speech speed:</strong>
                <p>Maintain an average of 130 words per minute during structural explanations.</p>
              </div>
            </li>
          </ul>
        </div>

        <!-- Upcoming Interviews -->
        <div class="grid-card glass-panel">
          <span class="card-subtitle">Upcoming Simulated Sessions</span>
          <div class="session-list">
            <div class="session-item glass-panel">
              <div class="s-left">
                <span class="s-logo bg-primary-glow text-gradient">FAANG</span>
                <div>
                  <h4>Technical Lead Review</h4>
                  <p>Mock Loop with Sarah Miller</p>
                </div>
              </div>
              <span class="s-time">Today, 14:00</span>
            </div>

            <div class="session-item glass-panel">
              <div class="s-left">
                <span class="s-logo bg-purple-glow" style="color: var(--secondary)">STRIPE</span>
                <div>
                  <h4>System Design Matrix</h4>
                  <p>Mock Loop with Expert Coach</p>
                </div>
              </div>
              <span class="s-time">May 24, 11:30</span>
            </div>
          </div>
        </div>

        <!-- Skill Heatmap -->
        <div class="grid-card glass-panel">
          <span class="card-subtitle">Technical Vector Depth</span>
          <div class="skills-heatmap">
            <div class="skill-bar" *ngFor="let s of (user ? user.skills : ['Algorithms', 'Systems'])">
              <span class="s-name">{{ s }}</span>
              <div class="s-bar-bg">
                <div class="s-bar-val" [style.width.%]="80 + Math.random() * 18"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Activity Graph -->
        <div class="grid-card glass-panel col-span-2">
          <span class="card-subtitle">Activity & Progression Vector</span>
          <div class="activity-bars">
            <div class="bar-col" *ngFor="let h of activityDays">
              <div class="bar-fill" [style.height.px]="h"></div>
              <span class="bar-day">{{ randDay() }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .candidate-container {
      display: flex;
      flex-direction: column;
      gap: 32px;
      text-align: left;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header-pre {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      letter-spacing: 0.15em;
      color: var(--text-muted);
    }

    .dashboard-header h1 {
      font-size: 2.25rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      margin-top: 4px;
      color: white;
    }

    /* Grid Layout */
    .dashboard-grid {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 20px;
    }

    .grid-card {
      padding: 30px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-height: 260px;
    }

    .col-span-2 {
      grid-column: span 2;
    }

    .card-subtitle {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .card-title {
      font-size: 1.5rem;
      font-weight: 700;
    }

    .card-desc {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    .flex-col { flex-direction: column; }
    .flex-center { align-items: center; justify-content: center; text-align: center; }

    /* Circular Score Radial */
    .circular-score-wrapper {
      position: relative;
      width: 130px;
      height: 130px;
      margin: 10px 0;
    }

    .score-ring {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    .ring-bg {
      fill: none;
      stroke: rgba(255, 255, 255, 0.03);
      stroke-width: 6;
    }

    .ring-active {
      fill: none;
      stroke: var(--primary);
      stroke-width: 6;
      stroke-linecap: round;
      stroke-dasharray: 283; /* 2 * PI * r (r=45) = 282.7 */
      filter: drop-shadow(0 0 6px var(--primary));
      transition: stroke-dashoffset 1s ease;
    }

    .score-label {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .score-num {
      font-size: 1.8rem;
      font-weight: 800;
    }

    .score-sub {
      font-size: 0.6rem;
      font-weight: 800;
      letter-spacing: 0.1em;
    }

    .score-desc {
      font-size: 0.85rem;
      color: var(--text-muted);
      max-width: 250px;
    }

    /* Resume metrics */
    .resume-metrics {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 10px;
    }

    .r-metric {
      display: grid;
      grid-template-columns: 100px 1fr 40px;
      align-items: center;
      gap: 12px;
      font-size: 0.85rem;
      color: var(--text-secondary);
    }

    .bar-container {
      height: 6px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .bar {
      height: 100%;
      border-radius: 99px;
    }

    .bg-green { background: var(--accent-green); box-shadow: 0 0 8px rgba(16, 185, 129, 0.3); }
    .bg-primary { background: var(--primary); box-shadow: 0 0 8px rgba(59, 130, 246, 0.3); }
    .bg-purple { background: var(--secondary); box-shadow: 0 0 8px rgba(139, 92, 246, 0.3); }

    /* Recommendations list */
    .rec-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 16px;
      text-align: left;
    }

    .rec-list li {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      font-size: 0.9rem;
      line-height: 1.5;
    }

    .bullet {
      font-size: 0.7rem;
      margin-top: 4px;
    }

    .rec-list li strong {
      color: white;
    }

    .rec-list li p {
      color: var(--text-secondary);
      font-size: 0.85rem;
      margin-top: 2px;
    }

    /* Session List */
    .session-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .session-item {
      padding: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(255,255,255,0.01);
    }

    .s-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .s-logo {
      width: 48px;
      height: 48px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-family: var(--font-mono);
      font-weight: 700;
      border: 1px solid var(--border-color);
    }

    .bg-primary-glow { background: rgba(59, 130, 246, 0.05); }
    .bg-purple-glow { background: rgba(139, 92, 246, 0.05); }

    .s-left h4 {
      font-size: 0.95rem;
      font-weight: 600;
      color: white;
    }

    .s-left p {
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .s-time {
      font-size: 0.85rem;
      font-family: var(--font-mono);
      color: var(--primary);
    }

    /* Skills Heatmap */
    .skills-heatmap {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .skill-bar {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .s-name {
      font-size: 0.85rem;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .s-bar-bg {
      height: 6px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .s-bar-val {
      height: 100%;
      background: var(--gradient-main);
      border-radius: 99px;
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.3);
    }

    /* Activity Graph */
    .activity-bars {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      height: 140px;
      padding-top: 20px;
      border-bottom: 1px solid var(--border-color);
    }

    .bar-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      width: calc(100% / 15);
    }

    .bar-fill {
      width: 12px;
      background: linear-gradient(180deg, var(--secondary) 0%, rgba(59, 130, 246, 0.1) 100%);
      border-radius: 4px;
      transition: height 1s ease;
      position: relative;
    }

    .bar-fill:hover {
      background: var(--gradient-main);
      box-shadow: 0 0 10px var(--secondary);
    }

    .bar-day {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    @media (max-width: 768px) {
      .dashboard-grid {
        grid-template-columns: 1fr;
      }
      .col-span-2 {
        grid-column: span 1;
      }
    }
  `]
})
export class CandidateDashboard implements OnInit {
  public user: UserProfile | null = null;
  public Math = Math;

  // Mock graph heights
  public activityDays = [60, 45, 80, 50, 95, 40, 75, 110, 85, 90, 105, 55, 70, 90, 80];

  constructor(private mockService: MockDataService) {}

  public ngOnInit() {
    this.mockService.currentUser.subscribe(u => {
      this.user = u;
    });
  }

  public randDay() {
    const days = ['05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19'];
    return days[Math.floor(Math.random() * days.length)];
  }
}
