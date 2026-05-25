import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription, interval } from 'rxjs';
import { MockDataService, LeaderboardEntry } from '../../../services/mock-data.service';

@Component({
  selector: 'app-battle-mode',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="battle-container">
      <!-- Top Title Area -->
      <header class="battle-header">
        <div class="header-left">
          <h1>Battle Mode <span class="text-gradient">Arena</span></h1>
          <span class="live-pulse-badge">
            <span class="pulse-dot"></span>
            LIVE MATCHMAKING ACTIVE
          </span>
        </div>
        <div class="header-right">
          <!-- Rank Card -->
          <div class="rank-card glass-panel">
            <div class="rank-text">
              <span class="r-sub">CURRENT RANK</span>
              <span class="r-val text-gradient">Grandmaster I</span>
            </div>
            <div class="rank-badge-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gradient">
                <circle cx="12" cy="8" r="7"/>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
              </svg>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Layout Arena Grid -->
      <div class="arena-grid">
        <!-- Left Column: Coding Sandbox & Player Progress -->
        <div class="editor-section">
          <!-- Code Card (matching Image 3) -->
          <div class="editor-card glass-panel">
            <div class="editor-meta">
              <div class="meta-left">
                <span class="difficulty-badge hard">HARD</span>
                <span class="challenge-title">Binary Tree Pathfinding</span>
              </div>
              <div class="meta-right">
                <div class="timer-box">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <span>{{ timerText }}</span>
                </div>
                <button class="btn-primary" style="padding: 6px 14px; font-size: 0.8rem;" (click)="submitCode()">Submit Solution</button>
              </div>
            </div>

            <!-- Editor Wrapper -->
            <div class="editor-wrapper">
              <div class="line-numbers">
                <div *ngFor="let n of [1,2,3,4,5,6,7,8,9,10,11,12]">{{ n | number:'2.0' }}</div>
              </div>
              <div class="code-area">
                <textarea class="code-textarea" [(ngModel)]="code" (ngModelChange)="onCodeChange()"></textarea>
                <!-- AI Assistant overlay -->
                <div class="ai-suggestion-box">
                  <span class="ai-prompt">> AI Suggestion: Consider optimizing BFS here.</span>
                </div>
              </div>
            </div>

            <!-- Editor Footer -->
            <div class="editor-footer">
              <button class="btn-secondary btn-ai-coach" (click)="askCoach()">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
                Ask AI Coach (2 Credits)
              </button>
            </div>
          </div>

          <!-- Players Progress Comparison (below editor) -->
          <div class="players-progress-grid">
            <!-- User Progress -->
            <div class="progress-bar-card glass-panel">
              <div class="card-left">
                <div class="avatar-ring you">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80" alt="You"/>
                </div>
                <div class="progress-info">
                  <span class="user-name">Your Progress</span>
                  <span class="progress-val">{{ userProgress }}%</span>
                </div>
              </div>
              <div class="progress-line-container">
                <div class="progress-line you" [style.width.%]="userProgress"></div>
              </div>
            </div>

            <!-- Opponent Progress -->
            <div class="progress-bar-card glass-panel">
              <div class="card-left">
                <div class="avatar-ring opp">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80" alt="Opponent"/>
                </div>
                <div class="progress-info">
                  <span class="user-name">Opponent: <span class="text-gradient font-semibold">&#64;DevNinja99</span></span>
                  <span class="progress-val">{{ opponentProgress }}%</span>
                </div>
              </div>
              <div class="progress-line-container">
                <div class="progress-line opp" [style.width.%]="opponentProgress"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Stats & Leaderboard -->
        <div class="stats-section">
          <!-- Season Progression -->
          <div class="card glass-panel season-card">
            <span class="card-subtitle">Season Progression</span>
            
            <div class="xp-display">
              <span class="xp-val text-gradient">4,280 <span class="xp-unit">XP</span></span>
              <span class="xp-next">Next Rank: 5,000 XP</span>
            </div>

            <div class="xp-bar-container">
              <div class="xp-bar" style="width: 85%"></div>
            </div>

            <div class="stats-row">
              <div class="stat-box">
                <span class="stat-lbl">WIN STREAK</span>
                <span class="stat-val text-gradient">5 Matches</span>
              </div>
              <div class="stat-box">
                <span class="stat-lbl">ACCURACY</span>
                <span class="stat-val text-gradient">94.2%</span>
              </div>
            </div>
          </div>

          <!-- Global Leaderboard -->
          <div class="card glass-panel leaderboard-card">
            <div class="lead-header">
              <span class="card-subtitle">Live Leaderboard (Global)</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </div>

            <div class="leaderboard-list">
              <div class="lead-item glass-panel" *ngFor="let item of leaderboard" [class.highlight]="item.isMe">
                <div class="item-left">
                  <span class="item-rank" [class.rank-gold]="item.rank === '01'" [class.rank-silver]="item.rank === '02'">{{ item.rank }}</span>
                  <img [src]="item.avatar" alt="Avatar" class="item-avatar"/>
                  <span class="item-name">{{ item.username }}</span>
                </div>
                <span class="item-xp">{{ item.xp }}</span>
              </div>
            </div>

            <button class="btn-secondary w-full text-center mt-10" style="padding: 10px; font-size: 0.8rem;">VIEW FULL LEADERBOARD</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .battle-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
      text-align: left;
    }

    .battle-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .battle-header h1 {
      font-size: 2.25rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: white;
    }

    .live-pulse-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
      border: 1px solid var(--border-color);
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.01);
      margin-top: 6px;
    }

    .pulse-dot {
      width: 6px;
      height: 6px;
      background: var(--accent-pink);
      border-radius: 50%;
      box-shadow: 0 0 8px var(--accent-pink);
      animation: blink 1.5s infinite ease;
    }

    @keyframes blink {
      0%, 100% { opacity: 0.2; }
      50% { opacity: 1; }
    }

    /* Rank Card */
    .rank-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 10px 20px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.02);
    }

    .rank-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .r-sub {
      font-size: 0.6rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    .r-val {
      font-size: 0.95rem;
      font-weight: 800;
    }

    .rank-badge-box {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(139, 92, 246, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(139, 92, 246, 0.2);
    }

    /* Arena Grid */
    .arena-grid {
      display: grid;
      grid-template-columns: 1.8fr 1fr;
      gap: 20px;
    }

    .editor-section {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    /* Code Card details */
    .editor-card {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border-radius: 16px;
    }

    .editor-meta {
      padding: 16px 24px;
      background: rgba(0, 0, 0, 0.3);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .meta-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .difficulty-badge {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 4px;
      letter-spacing: 0.05em;
    }

    .difficulty-badge.hard {
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      color: #ef4444;
    }

    .challenge-title {
      font-size: 0.95rem;
      font-weight: 600;
      color: white;
    }

    .meta-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .timer-box {
      font-size: 0.85rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
      display: flex;
      align-items: center;
    }

    /* Editor Window */
    .editor-wrapper {
      background: #090a0f;
      display: grid;
      grid-template-columns: 50px 1fr;
      min-height: 280px;
      font-family: var(--font-mono);
      font-size: 0.85rem;
      position: relative;
    }

    .line-numbers {
      background: rgba(0, 0, 0, 0.2);
      border-right: 1px solid var(--border-color);
      padding: 16px 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      color: var(--text-muted);
      user-select: none;
      line-height: 20px;
    }

    .code-area {
      padding: 16px;
      position: relative;
      display: flex;
      flex-direction: column;
    }

    .code-textarea {
      width: 100%;
      flex: 1;
      background: none;
      border: none;
      resize: none;
      outline: none;
      color: #94a3b8;
      font-family: var(--font-mono);
      font-size: 0.85rem;
      line-height: 20px;
      min-height: 200px;
    }

    .ai-suggestion-box {
      margin-top: 12px;
      background: rgba(139, 92, 246, 0.05);
      border: 1px dashed rgba(139, 92, 246, 0.2);
      padding: 8px 12px;
      border-radius: 6px;
      align-self: flex-start;
    }

    .ai-prompt {
      color: #c084fc;
      font-size: 0.8rem;
    }

    .editor-footer {
      padding: 14px 20px;
      background: rgba(0, 0, 0, 0.2);
      border-top: 1px solid var(--border-color);
      display: flex;
      justify-content: flex-end;
    }

    .btn-ai-coach {
      font-size: 0.8rem;
      padding: 8px 14px;
    }

    /* Players Progress (compare avatar bars) */
    .players-progress-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .progress-bar-card {
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .card-left {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .avatar-ring {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2px;
    }

    .avatar-ring.you { background: var(--primary); }
    .avatar-ring.opp { background: var(--accent-pink); }

    .avatar-ring img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
    }

    .progress-info {
      display: flex;
      justify-content: space-between;
      width: calc(100% - 44px);
    }

    .user-name {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .progress-val {
      font-size: 0.85rem;
      font-family: var(--font-mono);
      font-weight: 700;
      color: white;
    }

    .progress-line-container {
      height: 6px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .progress-line {
      height: 100%;
      border-radius: 99px;
      transition: width 0.5s ease;
    }

    .progress-line.you {
      background: var(--primary);
      box-shadow: 0 0 8px var(--primary);
    }

    .progress-line.opp {
      background: var(--accent-pink);
      box-shadow: 0 0 8px var(--accent-pink);
    }

    /* Right column stats */
    .card {
      padding: 30px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .card-subtitle {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .season-card {
      gap: 20px;
    }

    .xp-display {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }

    .xp-val {
      font-size: 1.8rem;
      font-weight: 800;
      line-height: 1;
    }

    .xp-unit {
      font-size: 0.95rem;
      font-weight: 400;
      color: var(--text-secondary);
    }

    .xp-next {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    .xp-bar-container {
      height: 6px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .xp-bar {
      height: 100%;
      background: var(--gradient-main);
      border-radius: 99px;
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.4);
    }

    .stats-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 8px;
    }

    .stat-box {
      background: rgba(255, 255, 255, 0.01);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .stat-lbl {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    .stat-val {
      font-size: 1.1rem;
      font-weight: 700;
    }

    /* Leaderboard */
    .leaderboard-card {
      gap: 20px;
    }

    .lead-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .leaderboard-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .lead-item {
      padding: 10px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(255, 255, 255, 0.01);
      border-radius: 8px;
      border: 1px solid var(--border-color);
    }

    .lead-item.highlight {
      border-color: var(--border-glow);
      background: rgba(139, 92, 246, 0.04);
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .item-rank {
      font-size: 0.8rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      width: 20px;
    }

    .rank-gold { color: #f59e0b; text-shadow: 0 0 6px rgba(245, 158, 11, 0.3); }
    .rank-silver { color: #94a3b8; }

    .item-avatar {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
    }

    .item-name {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--text-primary);
    }

    .item-xp {
      font-size: 0.8rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
    }

    .mt-10 { margin-top: 10px; }

    @media (max-width: 900px) {
      .arena-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class BattleMode implements OnInit, OnDestroy {
  public code = '';
  public leaderboard: LeaderboardEntry[] = [];
  public timerText = '14:52';
  public userProgress = 78;
  public opponentProgress = 45;

  private secondsLeft = 14 * 60 + 52;
  private sub: Subscription | null = null;
  private matchSub: Subscription | null = null;

  constructor(private mockService: MockDataService) {}

  public ngOnInit() {
    this.mockService.battleCode.subscribe(c => this.code = c);
    this.mockService.leaderboard.subscribe(l => this.leaderboard = l);

    // Timer countdown
    this.sub = interval(1000).subscribe(() => {
      if (this.secondsLeft > 0) {
        this.secondsLeft--;
        const mins = Math.floor(this.secondsLeft / 60);
        const secs = this.secondsLeft % 60;
        this.timerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }
    });

    // Match progress simulation
    this.matchSub = interval(3000).subscribe(() => {
      if (this.userProgress < 100) {
        this.userProgress += Math.floor(Math.random() * 3);
        if (this.userProgress > 100) this.userProgress = 100;
      }
      if (this.opponentProgress < 100) {
        this.opponentProgress += Math.floor(Math.random() * 4);
        if (this.opponentProgress > 100) this.opponentProgress = 100;
      }
    });
  }

  public ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
    if (this.matchSub) this.matchSub.unsubscribe();
  }

  public onCodeChange() {
    this.mockService.battleCode.next(this.code);
  }

  public submitCode() {
    alert('Code solution compiled and queued for evaluation!');
    this.userProgress = 100;
  }

  public askCoach() {
    alert('AI Coach Analysis: Consider traversing the binary tree using depth-first search (DFS) with a recursion boundary, or breadth-first search (BFS) utilizing a shift-buffered array.');
  }
}
