import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService, UserProfile } from '../../../services/mock-data.service';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  id: string;
}

@Component({
  selector: 'app-profile-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="profile-container animate-fade-in" *ngIf="user">
      <!-- Top banner profile card -->
      <div class="profile-banner glass-panel">
        <div class="banner-top">
          <img [src]="user.avatarUrl" alt="Avatar" class="avatar-el"/>
          <div class="banner-meta">
            <div class="title-row">
              <h2 class="name-text">{{ user.fullName }}</h2>
              <span class="rank-badge text-gradient font-bold">{{ user.rank }}</span>
            </div>
            <span class="email-text">{{ user.email }}</span>
            <div class="badge-row">
              <span class="badge-tag">TOP 1% GLOBAL</span>
              <span class="badge-tag">94% MATCH RATIO</span>
              <span class="badge-tag">STREAK: {{ user.streak }} DAYS</span>
            </div>
          </div>
        </div>

        <div class="xp-progress-section">
          <div class="xp-labels">
            <span>LEVEL 12 CANDIDATE</span>
            <span class="xp-fraction">{{ user.xp }} / 5000 XP</span>
          </div>
          <div class="progress-bar-container">
            <div class="progress-fill" [style.width.%]="(user.xp / 5000) * 100"></div>
          </div>
        </div>
      </div>

      <!-- Core columns -->
      <div class="profile-columns">
        <!-- Left: Skills and credentials -->
        <div class="left-col">
          <div class="glass-panel info-card">
            <h3 class="card-title">Cognitive Skill Grid</h3>
            <p class="card-desc">Relative skill calibrator mapped through sandbox battles.</p>

            <div class="skills-mapping">
              <div class="skill-bar-unit" *ngFor="let skill of skillsProficiency">
                <div class="skill-meta">
                  <span class="skill-name">{{ skill.name }}</span>
                  <span class="skill-percent">{{ skill.percentage }}%</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-fill" [style.width.%]="skill.percentage"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="glass-panel info-card" style="margin-top: 24px;">
            <h3 class="card-title">Secured Certificates</h3>
            <p class="card-desc">Verified credentials minted automatically after expert reviews.</p>

            <div class="certs-list">
              <div class="cert-item" *ngFor="let cert of certificates">
                <div class="cert-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div class="cert-meta">
                  <span class="cert-title">{{ cert.title }}</span>
                  <span class="cert-sub">{{ cert.issuer }} &bull; {{ cert.date }}</span>
                </div>
                <span class="cert-id">{{ cert.id }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Recent activity / logs -->
        <div class="right-col">
          <div class="glass-panel info-card">
            <h3 class="card-title">Hiring Timeline & Activity</h3>
            <p class="card-desc">Sandbox matches, live reviews, and training completions.</p>

            <div class="activity-timeline">
              <div class="timeline-unit" *ngFor="let act of activities">
                <span class="act-dot" [class.primary]="act.type === 'battle'" [class.secondary]="act.type === 'interview'"></span>
                <div class="act-content">
                  <span class="act-title">{{ act.title }}</span>
                  <span class="act-time">{{ act.time }} &bull; <span class="xp-gain">+{{ act.xp }} XP</span></span>
                  <p class="act-desc">{{ act.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-container {
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      text-align: left;
    }

    .profile-banner {
      padding: 30px;
      border-radius: 20px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%);
    }

    .banner-top {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .avatar-el {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      border: 2px solid var(--border-color);
      box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
    }

    .banner-meta {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .name-text {
      font-size: 1.8rem;
      font-weight: 800;
      color: white;
      letter-spacing: -0.02em;
    }

    .rank-badge {
      font-size: 0.95rem;
      background: rgba(139, 92, 246, 0.08);
      border: 1px solid rgba(139, 92, 246, 0.15);
      padding: 4px 12px;
      border-radius: 99px;
    }

    .email-text {
      font-size: 0.9rem;
      color: var(--text-secondary);
    }

    .badge-row {
      display: flex;
      gap: 8px;
      margin-top: 6px;
    }

    .badge-tag {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      padding: 3px 10px;
      border-radius: 6px;
      letter-spacing: 0.05em;
    }

    /* XP Progress */
    .xp-progress-section {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border-top: 1px solid var(--border-color);
      padding-top: 20px;
    }

    .xp-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      color: var(--text-secondary);
      font-weight: 600;
    }

    .xp-fraction {
      font-family: var(--font-mono);
      color: var(--primary);
    }

    .progress-bar-container {
      height: 8px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: var(--gradient-main);
      border-radius: 99px;
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.4);
    }

    /* Column Split */
    .profile-columns {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      align-items: flex-start;
    }

    .info-card {
      padding: 24px;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .card-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: white;
    }

    .card-desc {
      font-size: 0.85rem;
      color: var(--text-secondary);
      margin-bottom: 20px;
    }

    /* Skills Grid */
    .skills-mapping {
      display: flex;
      flex-direction: column;
      gap: 14px;
      width: 100%;
    }

    .skill-bar-unit {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .skill-meta {
      display: flex;
      justify-content: space-between;
      font-size: 0.85rem;
    }

    .skill-name {
      font-weight: 600;
      color: white;
    }

    .skill-percent {
      font-family: var(--font-mono);
      color: var(--accent-teal);
    }

    .skill-bar-track {
      height: 6px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .skill-bar-fill {
      height: 100%;
      background: var(--gradient-main);
      border-radius: 99px;
    }

    /* Certificates */
    .certs-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
    }

    .cert-item {
      display: flex;
      align-items: center;
      padding: 12px;
      background: rgba(0,0,0,0.15);
      border: 1px solid var(--border-color);
      border-radius: 10px;
      gap: 12px;
    }

    .cert-icon {
      color: var(--primary);
      filter: drop-shadow(0 0 4px var(--primary));
      display: flex;
    }

    .cert-meta {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
    }

    .cert-title {
      font-weight: 600;
      font-size: 0.85rem;
      color: white;
    }

    .cert-sub {
      font-size: 0.75rem;
      color: var(--text-secondary);
    }

    .cert-id {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--text-muted);
      border: 1px solid var(--border-color);
      padding: 2px 6px;
      border-radius: 4px;
    }

    /* Timeline Activity */
    .activity-timeline {
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: 100%;
      border-left: 1px solid var(--border-color);
      padding-left: 16px;
      margin-left: 8px;
    }

    .timeline-unit {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .act-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      position: absolute;
      left: -21px;
      top: 4px;
      border: 2px solid var(--bg-darker);
    }

    .act-dot.primary {
      background: var(--primary);
      box-shadow: 0 0 6px var(--primary);
    }

    .act-dot.secondary {
      background: var(--secondary);
      box-shadow: 0 0 6px var(--secondary);
    }

    .act-content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
    }

    .act-title {
      font-weight: 600;
      font-size: 0.9rem;
      color: white;
    }

    .act-time {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .xp-gain {
      color: var(--accent-green);
      font-weight: bold;
    }

    .act-desc {
      font-size: 0.8rem;
      color: var(--text-secondary);
      line-height: 1.4;
      margin-top: 4px;
    }

    @media (max-width: 900px) {
      .profile-columns {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProfileDashboard implements OnInit {
  public user: UserProfile | null = null;

  public skillsProficiency = [
    { name: 'Angular Framework & Architecture', percentage: 96 },
    { name: 'TypeScript & Typings System', percentage: 92 },
    { name: 'Reactive RxJS & Dynamic States', percentage: 89 },
    { name: 'Algorithms & Tree Traversal', percentage: 85 }
  ];

  public certificates: Certificate[] = [
    { title: 'AI Calibration Badge: Elite', issuer: 'HireMe Intelligence Suite', date: 'May 2026', id: 'HM-E-9430' },
    { title: 'Modular Architecture Expert', issuer: 'Sarah Miller Calibration', date: 'Apr 2026', id: 'HM-M-3421' }
  ];

  public activities = [
    {
      type: 'interview',
      title: 'Completed Live Technical Mock Session',
      time: 'Today, 2:10 PM',
      xp: 250,
      desc: 'Achieved highly confident rating from sarah miller. Solved Median of Two Sorted Arrays efficiently.'
    },
    {
      type: 'battle',
      title: 'Won Pathfinding Speed Arena Battle',
      time: 'Yesterday, 8:40 PM',
      xp: 150,
      desc: 'Finished BFS optimization program within 3.4 minutes, outpacing opponent @ByteMaster.'
    },
    {
      type: 'battle',
      title: 'Calibrated Biometrics Calibration Profile',
      time: 'May 20, 2:00 PM',
      xp: 100,
      desc: 'Completed onboarding calibration flow. Integrated face-mesh tracking files.'
    }
  ];

  constructor(private mockService: MockDataService) {}

  public ngOnInit() {
    this.mockService.currentUser.subscribe(u => {
      this.user = u;
    });
  }
}
