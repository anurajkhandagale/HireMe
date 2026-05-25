import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Candidate {
  id: string;
  name: string;
  avatar: string;
  title: string;
  skills: string[];
  readiness: number;
  accuracy: number;
  matchReason: string;
  shortlisted: boolean;
  type: 'Frontend' | 'Backend' | 'Fullstack' | 'DevOps';
}

@Component({
  selector: 'app-recruiter-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="recruiter-container">
      <!-- Title area -->
      <div class="dashboard-header animate-fade-in">
        <div>
          <h1 class="welcome-text">Talent Acquisition Portal</h1>
          <p class="subtitle-text">Filter and match high-performing candidates using real-time AI performance stats.</p>
        </div>
        <div class="stats-panel glass-panel">
          <div class="stat-unit">
            <span class="stat-lbl">SHORTLISTED</span>
            <span class="stat-val text-gradient font-bold">{{ getShortlistedCount() }}</span>
          </div>
          <div class="divider-v"></div>
          <div class="stat-unit">
            <span class="stat-lbl">OPEN REQS</span>
            <span class="stat-val text-gradient font-bold">12</span>
          </div>
        </div>
      </div>

      <!-- Filters & Search Toolbar -->
      <div class="toolbar-section glass-panel">
        <div class="search-box">
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input 
            type="text" 
            [(ngModel)]="searchQuery" 
            (ngModelChange)="filterCandidates()" 
            class="search-input" 
            placeholder="Search candidates by name, stack, or role..."
          />
        </div>
        
        <div class="filter-tabs">
          <button 
            class="tab-btn" 
            *ngFor="let t of ['All', 'Frontend', 'Backend', 'Fullstack', 'DevOps']"
            [class.active]="selectedType === t"
            (click)="selectType(t)"
          >
            {{ t }}
          </button>
        </div>
      </div>

      <!-- Candidates Grid -->
      <div class="candidates-grid">
        <div 
          class="candidate-card glass-panel glass-panel-glow" 
          *ngFor="let candidate of filteredCandidates"
          [class.shortlisted]="candidate.shortlisted"
        >
          <!-- Top Row info -->
          <div class="card-top">
            <div class="c-profile">
              <img [src]="candidate.avatar" alt="Avatar" class="c-avatar"/>
              <div class="c-info">
                <span class="c-name">{{ candidate.name }}</span>
                <span class="c-title">{{ candidate.title }}</span>
              </div>
            </div>
            <button 
              class="btn-shortlist" 
              [class.active]="candidate.shortlisted" 
              (click)="toggleShortlist(candidate)"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <span>{{ candidate.shortlisted ? 'SHORTLISTED' : 'SHORTLIST' }}</span>
            </button>
          </div>

          <!-- Mid Row: Core Stats -->
          <div class="card-stats">
            <div class="c-stat-box">
              <span class="c-stat-lbl">Readiness Score</span>
              <div class="readiness-flex">
                <div class="progress-bar-small">
                  <div class="fill" [style.width.%]="candidate.readiness"></div>
                </div>
                <span class="c-stat-val text-gradient font-bold">{{ candidate.readiness }}%</span>
              </div>
            </div>

            <div class="c-stat-box">
              <span class="c-stat-lbl">Code Accuracy</span>
              <span class="c-stat-val text-accent">{{ candidate.accuracy }}%</span>
            </div>
          </div>

          <!-- Skills list -->
          <div class="card-skills">
            <span class="skill-tag" *ngFor="let skill of candidate.skills">{{ skill }}</span>
          </div>

          <!-- AI matching logic explanation -->
          <div class="card-ai-note">
            <div class="ai-header-sm">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
              <span>AI CALIBRATION HIGHLIGHT</span>
            </div>
            <p class="ai-desc">{{ candidate.matchReason }}</p>
          </div>

          <!-- Actions footer -->
          <div class="card-footer">
            <button class="btn-secondary btn-sm" (click)="viewReport(candidate)">VIEW INTERVIEW REPORT</button>
            <button class="btn-primary btn-sm" (click)="scheduleInterview(candidate)">SCHEDULE LIVE ROOM</button>
          </div>
        </div>

        <div class="empty-state glass-panel" *ngIf="filteredCandidates.length === 0">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.5" style="margin-bottom: 12px;">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <span class="empty-lbl">No candidates match your queries.</span>
          <span class="empty-sub">Try adjusting the filter keyword or selection category.</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .recruiter-container {
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      text-align: left;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .welcome-text {
      font-size: 2.2rem;
      font-weight: 800;
      color: white;
      letter-spacing: -0.02em;
    }

    .subtitle-text {
      font-size: 0.95rem;
      color: var(--text-secondary);
    }

    .stats-panel {
      display: flex;
      padding: 10px 24px;
      border-radius: 12px;
      align-items: center;
      gap: 20px;
    }

    .stat-unit {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .stat-lbl {
      font-size: 0.6rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.1em;
    }

    .stat-val {
      font-size: 1.4rem;
    }

    .divider-v {
      width: 1px;
      height: 30px;
      background: var(--border-color);
    }

    /* Toolbar Section */
    .toolbar-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      border-radius: 12px;
      gap: 16px;
      flex-wrap: wrap;
    }

    .search-box {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(0,0,0,0.2);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 4px 12px;
      max-width: 480px;
    }

    .search-icon {
      color: var(--text-muted);
    }

    .search-input {
      flex: 1;
      background: none;
      border: none;
      outline: none;
      color: white;
      font-family: var(--font-sans);
      font-size: 0.9rem;
      padding: 8px 0;
    }

    .filter-tabs {
      display: flex;
      gap: 8px;
    }

    .tab-btn {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.85rem;
      font-family: var(--font-sans);
      font-weight: 500;
      transition: all 0.2s ease;
    }

    .tab-btn:hover {
      background: rgba(255,255,255,0.05);
      color: white;
    }

    .tab-btn.active {
      background: var(--gradient-main);
      color: white;
      border-color: transparent;
      box-shadow: 0 0 12px rgba(139, 92, 246, 0.2);
    }

    /* Candidates list */
    .candidates-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
      gap: 20px;
    }

    .candidate-card {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      text-align: left;
      border-radius: 16px;
      position: relative;
    }

    .candidate-card.shortlisted {
      border-color: rgba(139, 92, 246, 0.35);
      box-shadow: 0 0 20px rgba(139, 92, 246, 0.1);
    }

    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .c-profile {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .c-avatar {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      object-fit: cover;
    }

    .c-info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .c-name {
      font-weight: 700;
      color: white;
      font-size: 1rem;
    }

    .c-title {
      font-size: 0.8rem;
      color: var(--text-secondary);
    }

    .btn-shortlist {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.75rem;
      font-family: var(--font-mono);
      transition: all 0.2s ease;
    }

    .btn-shortlist:hover {
      background: rgba(255,255,255,0.06);
      color: white;
    }

    .btn-shortlist.active {
      color: var(--secondary);
      border-color: rgba(139, 92, 246, 0.3);
      background: rgba(139, 92, 246, 0.1);
    }

    .btn-shortlist.active svg {
      fill: var(--secondary);
    }

    /* Stats box */
    .card-stats {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 16px;
      background: rgba(0,0,0,0.15);
      padding: 12px;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.02);
    }

    .c-stat-box {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }

    .c-stat-lbl {
      font-size: 0.7rem;
      color: var(--text-muted);
    }

    .readiness-flex {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
    }

    .progress-bar-small {
      flex: 1;
      height: 4px;
      background: rgba(255,255,255,0.05);
      border-radius: 99px;
      overflow: hidden;
    }

    .progress-bar-small .fill {
      height: 100%;
      background: var(--gradient-main);
      border-radius: 99px;
    }

    .c-stat-val {
      font-size: 0.9rem;
      font-weight: 700;
    }

    .c-stat-val.text-accent {
      color: var(--accent-teal);
    }

    /* Skills list */
    .card-skills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .skill-tag {
      font-size: 0.7rem;
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      padding: 4px 8px;
      border-radius: 4px;
      font-family: var(--font-sans);
    }

    /* AI note */
    .card-ai-note {
      border-left: 2px solid var(--primary);
      padding-left: 10px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }

    .ai-header-sm {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 0.65rem;
      font-family: var(--font-mono);
      color: var(--primary);
      font-weight: bold;
    }

    .ai-desc {
      font-size: 0.8rem;
      color: var(--text-secondary);
      line-height: 1.45;
      text-align: left;
    }

    /* Footer Buttons */
    .card-footer {
      display: flex;
      gap: 10px;
      margin-top: auto;
    }

    .btn-sm {
      flex: 1;
      padding: 10px;
      font-size: 0.8rem;
      justify-content: center;
    }

    .empty-state {
      grid-column: 1 / -1;
      padding: 60px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
    }

    .empty-lbl {
      font-weight: 600;
      color: white;
      font-size: 1rem;
    }

    .empty-sub {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-top: 4px;
    }
  `]
})
export class RecruiterDashboard implements OnInit {
  public searchQuery = '';
  public selectedType = 'All';

  public candidates: Candidate[] = [
    {
      id: 'c1',
      name: 'Sarah Connor',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      title: 'Senior Frontend Architect',
      skills: ['Angular', 'RxJS', 'TypeScript', 'Web Workers', 'Performance'],
      readiness: 94,
      accuracy: 96,
      matchReason: 'Scored top 2% globally in modular sandbox state-flow tests. Displayed high confidence index in live coding whiteboard mock.',
      shortlisted: false,
      type: 'Frontend'
    },
    {
      id: 'c2',
      name: 'Ethan Hunt',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
      title: 'Backend Engineer (Node/Rust)',
      skills: ['NodeJS', 'Rust', 'GraphQL', 'gRPC', 'PostgreSQL'],
      readiness: 88,
      accuracy: 91,
      matchReason: 'Exceptional multithreaded queue performance matching in rust sandbox algorithms. Biometrics timeline shows very stable stress response.',
      shortlisted: true,
      type: 'Backend'
    },
    {
      id: 'c3',
      name: 'Natasha Romanoff',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150',
      title: 'Full Stack Tech Lead',
      skills: ['React', 'NestJS', 'TypeScript', 'Docker', 'AWS'],
      readiness: 96,
      accuracy: 94,
      matchReason: 'Strong cognitive flow in system architecture whiteboard segments. Perfect Eye Focus metrics throughout live mock loops.',
      shortlisted: false,
      type: 'Fullstack'
    },
    {
      id: 'c4',
      name: 'Bruce Banner',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      title: 'DevOps & Site Reliability Lead',
      skills: ['Terraform', 'Kubernetes', 'Ansible', 'Prometheus', 'CI/CD'],
      readiness: 91,
      accuracy: 89,
      matchReason: 'Handled intense mock production outage simulation with clean recovery times and highly structured communication notes.',
      shortlisted: false,
      type: 'DevOps'
    }
  ];

  public filteredCandidates: Candidate[] = [];

  public ngOnInit() {
    this.filterCandidates();
  }

  public selectType(type: string) {
    this.selectedType = type;
    this.filterCandidates();
  }

  public filterCandidates() {
    this.filteredCandidates = this.candidates.filter(c => {
      const matchesSearch = 
        c.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        c.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        c.skills.some(s => s.toLowerCase().includes(this.searchQuery.toLowerCase()));
      
      const matchesType = this.selectedType === 'All' || c.type === this.selectedType;
      
      return matchesSearch && matchesType;
    });
  }

  public toggleShortlist(candidate: Candidate) {
    candidate.shortlisted = !candidate.shortlisted;
  }

  public getShortlistedCount(): number {
    return this.candidates.filter(c => c.shortlisted).length;
  }

  public viewReport(candidate: Candidate) {
    alert(`Generating complete AI Calibration & Biometrics Report for ${candidate.name}. Profile metrics: ${candidate.readiness}% Readiness Index, ${candidate.accuracy}% Accuracy.`);
  }

  public scheduleInterview(candidate: Candidate) {
    const time = prompt(`Propose an interview time slot for ${candidate.name}:`, 'May 25, 03:00 PM');
    if (time) {
      alert(`Meeting invitation sent to ${candidate.name} for ${time}. Real-time Live room slot pre-allocated.`);
    }
  }
}
