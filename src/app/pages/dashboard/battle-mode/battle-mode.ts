import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription, interval } from 'rxjs';
import { MockDataService, LeaderboardEntry } from '../../../services/mock-data.service';

export interface CodingQuestion {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  starterCode: string;
  inputExample: string;
  outputExample: string;
  constraints?: string[];
}

@Component({
  selector: 'app-battle-mode',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="battle-container">
      <!-- Top Title Area -->
      <header class="battle-header">
        <div class="header-left">
          <div style="display: flex; align-items: center; gap: 12px;">
            <button 
              class="btn-secondary toggle-sidebar-btn" 
              [class.collapsed-btn]="!isQuestionExplorerExpanded"
              (click)="isQuestionExplorerExpanded = !isQuestionExplorerExpanded" 
              title="Toggle Challenge Sidebar">
              <svg *ngIf="isQuestionExplorerExpanded" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
              <svg *ngIf="!isQuestionExplorerExpanded" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
            <h1>Battle Mode <span class="text-gradient">Arena</span></h1>
          </div>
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

      <!-- Main Layout Arena Grid (Flexbox workspace) -->
      <div class="arena-layout">
        
        <!-- Left Panel: Collapsible Question Explorer -->
        <div class="question-sidebar" [class.collapsed]="!isQuestionExplorerExpanded">
          <div class="questions-explorer glass-panel">
            <div class="explorer-header">
              <span class="card-subtitle">CHALLENGE TOPICS</span>
              <div class="topic-filters">
                <button 
                  *ngFor="let t of topics" 
                  class="filter-tab" 
                  [class.active]="selectedTopic === t" 
                  (click)="selectTopic(t)">
                  {{ t }}
                </button>
              </div>
            </div>
            <div class="question-list-scroll">
              <div 
                *ngFor="let q of filteredQuestions" 
                class="question-list-item glass-panel" 
                [class.active]="selectedQuestion.id === q.id"
                (click)="selectQuestion(q)">
                <div class="q-list-meta">
                  <span class="q-title">{{ q.title }}</span>
                  <span class="diff-tag" [class.easy]="q.difficulty === 'Easy'" [class.medium]="q.difficulty === 'Medium'" [class.hard]="q.difficulty === 'Hard'">
                    {{ q.difficulty }}
                  </span>
                </div>
                <span class="q-topic-tag">{{ q.topic }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Split Workspace Container -->
        <div class="split-workspace">
          
          <!-- Left side of editor: Problem Details & Rival Stats panel -->
          <div class="problem-panel glass-panel">
            <!-- Tabs Header -->
            <div class="panel-tabs">
              <button 
                class="panel-tab-btn" 
                [class.active]="selectedQuestionTab === 'description'"
                (click)="selectedQuestionTab = 'description'">
                Description
              </button>
              <button 
                class="panel-tab-btn" 
                [class.active]="selectedQuestionTab === 'testcases'"
                (click)="selectedQuestionTab = 'testcases'">
                Test Cases
              </button>
              <button 
                class="panel-tab-btn" 
                [class.active]="selectedQuestionTab === 'rival'"
                (click)="selectedQuestionTab = 'rival'">
                Match Standings
              </button>
            </div>

            <!-- Tab Contents -->
            <div class="panel-body">
              
              <!-- DESCRIPTION TAB -->
              <div *ngIf="selectedQuestionTab === 'description'" class="tab-desc-content">
                <div class="desc-header">
                  <h2 class="desc-title">{{ selectedQuestion.title }}</h2>
                  <div class="desc-meta">
                    <span class="difficulty-badge" [class.easy]="selectedQuestion.difficulty === 'Easy'" [class.medium]="selectedQuestion.difficulty === 'Medium'" [class.hard]="selectedQuestion.difficulty === 'Hard'">
                      {{ selectedQuestion.difficulty }}
                    </span>
                    <span class="q-topic-tag border-tag">{{ selectedQuestion.topic }}</span>
                  </div>
                </div>

                <div class="desc-body-text">
                  <p style="white-space: pre-wrap; margin-bottom: 20px;">{{ selectedQuestion.description }}</p>
                  
                  <div class="desc-section">
                    <h3>Examples</h3>
                    <div class="desc-example-box">
                      <div class="example-line">
                        <span class="ex-lbl">Input:</span>
                        <code>{{ selectedQuestion.inputExample }}</code>
                      </div>
                      <div class="example-line" style="margin-top: 6px;">
                        <span class="ex-lbl">Output:</span>
                        <code>{{ selectedQuestion.outputExample }}</code>
                      </div>
                    </div>
                  </div>

                  <div class="desc-section" *ngIf="selectedQuestion.constraints && selectedQuestion.constraints.length > 0">
                    <h3>Constraints</h3>
                    <ul class="constraints-list">
                      <li *ngFor="let c of selectedQuestion.constraints">
                        <code>{{ c }}</code>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <!-- TEST CASES TAB -->
              <div *ngIf="selectedQuestionTab === 'testcases'" class="tab-testcases-content">
                <h3 style="margin-bottom: 12px; font-size: 1rem;">Public Test Datasets</h3>
                <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 20px;">
                  These input datasets are evaluated when you run the code. Use them to debug your logic.
                </p>
                <div class="testcase-item" *ngFor="let tc of publicTestCases; let idx = index">
                  <div class="tc-item-header">
                    <span>Case {{ idx + 1 }}</span>
                  </div>
                  <div class="tc-item-body">
                    <div class="tc-field">
                      <span class="tc-lbl">Input:</span>
                      <code>{{ tc.input }}</code>
                    </div>
                    <div class="tc-field">
                      <span class="tc-lbl">Expected Output:</span>
                      <code>{{ tc.expected }}</code>
                    </div>
                  </div>
                </div>
              </div>

              <!-- RIVAL STANDINGS TAB -->
              <div *ngIf="selectedQuestionTab === 'rival'" class="tab-rival-content">
                <div class="stats-section-inline">
                  <!-- Season Progression -->
                  <div class="card season-card-inline">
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
                  <div class="card leaderboard-card-inline">
                    <div class="lead-header">
                      <span class="card-subtitle">Live Leaderboard (Global)</span>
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
                  </div>
                </div>
              </div>

            </div>
          </div>

          <!-- Right side of editor: IDE Editor panel -->
          <div class="editor-panel">
            
            <!-- Live Match Players Progress Header -->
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

            <!-- Solution IDE Card -->
            <div class="editor-card glass-panel">
              <!-- IDE Toolbar -->
              <div class="editor-toolbar">
                <div class="toolbar-left">
                  <span class="lang-tag">JavaScript</span>
                  <button class="btn-icon" (click)="resetStarterCode()" title="Reset Starter Code">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M2.5 2v6h6M21.5 22v-6h-6"/>
                      <path d="M22 11.5A10 10 0 0 0 9.5 2.5M2 12.5a10 10 0 0 0 12.5 9"/>
                    </svg>
                  </button>
                  <div class="timer-box">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span>{{ timerText }}</span>
                  </div>
                </div>
                <div class="toolbar-right">
                  <button 
                    class="btn-secondary" 
                    style="padding: 6px 14px; font-size: 0.8rem;" 
                    (click)="executeSandbox(false)" 
                    [disabled]="runningCode">
                    Run Code
                  </button>
                  <button 
                    class="btn-primary" 
                    style="padding: 6px 14px; font-size: 0.8rem;" 
                    (click)="executeSandbox(true)" 
                    [disabled]="runningCode">
                    <span *ngIf="!runningCode">Submit Solution</span>
                    <span *ngIf="runningCode">Compiling...</span>
                  </button>
                </div>
              </div>

              <!-- Editor Workspace -->
              <div class="editor-inner-wrapper">
                <div class="line-numbers">
                  <div *ngFor="let n of lineNumbers">{{ n | number:'2.0' }}</div>
                </div>
                <div class="editor-textarea-wrapper">
                  <textarea 
                    class="code-textarea" 
                    [(ngModel)]="code" 
                    (keydown.tab)="handleTabKey($event)"
                    (ngModelChange)="onCodeChange()"></textarea>

                  <!-- AI Assistant Suggestion float -->
                  <div class="ai-suggestion-box">
                    <span class="ai-prompt">> AI Suggestion: Optimize space complexity where possible.</span>
                  </div>
                </div>

                <!-- Expandable Console & Test Results Drawer -->
                <div class="console-drawer" [class.expanded]="isConsoleDrawerExpanded">
                  <!-- Header toggler -->
                  <div class="console-drawer-header">
                    <div class="console-drawer-tabs">
                      <button 
                        class="console-drawer-tab-btn" 
                        [class.active]="selectedConsoleTab === 'console'"
                        (click)="selectedConsoleTab = 'console'; isConsoleDrawerExpanded = true;">
                        Console stdout
                      </button>
                      <button 
                        class="console-drawer-tab-btn" 
                        [class.active]="selectedConsoleTab === 'results'"
                        (click)="selectedConsoleTab = 'results'; isConsoleDrawerExpanded = true;">
                        Test Results 
                        <span class="tc-badge-count" *ngIf="testResults.length > 0">
                          {{ countPassedCases() }}/{{ testResults.length }}
                        </span>
                      </button>
                    </div>
                    <div class="console-drawer-controls">
                      <button class="console-ctrl-btn" (click)="isConsoleDrawerExpanded = !isConsoleDrawerExpanded">
                        <svg *ngIf="isConsoleDrawerExpanded" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="6 9 12 15 18 9"/>
                        </svg>
                        <svg *ngIf="!isConsoleDrawerExpanded" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="18 15 12 9 6 15"/>
                        </svg>
                      </button>
                      <button class="console-ctrl-btn" (click)="clearConsole()">Clear</button>
                    </div>
                  </div>

                  <!-- Drawer Body -->
                  <div class="console-drawer-body" *ngIf="isConsoleDrawerExpanded">
                    
                    <!-- Console Stdout View -->
                    <pre 
                      *ngIf="selectedConsoleTab === 'console'" 
                      class="console-body-plain" 
                      [class.error]="!!consoleError">{{ consoleOutput || consoleError || 'No output recorded yet. Run your code to compile.' }}</pre>

                    <!-- Test Results LeetCode Tabs View -->
                    <div *ngIf="selectedConsoleTab === 'results'" class="console-results-container">
                      <div class="results-fail-crash" *ngIf="!!consoleError && testResults.length === 0">
                        <pre class="console-body-plain error">{{ consoleError }}</pre>
                      </div>

                      <div class="results-tabbed-layout" *ngIf="testResults.length > 0">
                        <!-- Left Case Select Tabs -->
                        <div class="results-case-tabs">
                          <button 
                            *ngFor="let tc of testResults; let i = index"
                            class="case-tab-btn" 
                            [class.active]="selectedTestcaseIndex === i"
                            (click)="selectedTestcaseIndex = i">
                            <span class="tc-status-dot" [class.passed]="tc.status === 'passed'" [class.failed]="tc.status === 'failed'"></span>
                            Case {{ tc.index }}
                          </button>
                        </div>

                        <!-- Right Case Detail Display -->
                        <div class="results-case-details" *ngIf="testResults[selectedTestcaseIndex] as activeTc">
                          <div class="tc-detail-status-bar">
                            <span class="tc-status-tag" [class.passed]="activeTc.status === 'passed'" [class.failed]="activeTc.status === 'failed'">
                              {{ activeTc.status | uppercase }}
                            </span>
                            <span style="font-size: 0.75rem; color: var(--text-muted);">
                              Evaluation Status for Case {{ activeTc.index }}
                            </span>
                          </div>

                          <div class="tc-details-scroll">
                            <div class="tc-block">
                              <span class="tc-block-lbl">Input Arguments</span>
                              <div class="tc-block-val">{{ activeTc.input }}</div>
                            </div>

                            <div class="tc-block">
                              <span class="tc-block-lbl">Expected Output</span>
                              <div class="tc-block-val expected">{{ activeTc.expected }}</div>
                            </div>

                            <div class="tc-block">
                              <span class="tc-block-lbl">Your Output</span>
                              <div class="tc-block-val" [class.actual]="activeTc.status === 'failed'" [class.passed-val]="activeTc.status === 'passed'">
                                {{ activeTc.output }}
                              </div>
                            </div>

                            <div class="tc-block" *ngIf="activeTc.logs && activeTc.logs.length > 0">
                              <span class="tc-block-lbl">Console logs stdout</span>
                              <div class="tc-block-val font-mono" style="color: var(--text-secondary)">{{ activeTc.logs }}</div>
                            </div>

                            <div class="tc-block" *ngIf="activeTc.error">
                              <span class="tc-block-lbl">Error Stack</span>
                              <div class="tc-block-val error font-mono" style="color: #f87171">{{ activeTc.error }}</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div class="results-empty-state" *ngIf="testResults.length === 0 && !consoleError">
                        <p>No test results available. Run or submit your solution first.</p>
                      </div>

                    </div>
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
          </div>

        </div>
      </div>
    </div>
  `,
  styles: [`
    .battle-container {
      display: flex;
      flex-direction: column;
      gap: 16px;
      text-align: left;
      height: 100vh;
      max-height: 100vh;
      padding-bottom: 20px;
    }

    .battle-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }

    .battle-header h1 {
      font-size: 1.8rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: white;
    }

    .toggle-sidebar-btn {
      width: 36px;
      height: 36px;
      padding: 0 !important;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
    }

    .collapsed-btn {
      background: rgba(139, 92, 246, 0.1);
      border-color: var(--secondary);
    }

    .live-pulse-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
      border: 1px solid var(--border-color);
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.01);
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
      gap: 12px;
      padding: 6px 16px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.02);
    }

    .rank-text {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .r-sub {
      font-size: 0.55rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    .r-val {
      font-size: 0.85rem;
      font-weight: 800;
    }

    .rank-badge-box {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: rgba(139, 92, 246, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(139, 92, 246, 0.2);
    }

    /* Arena Workspace Layout */
    .arena-layout {
      display: flex;
      gap: 16px;
      flex: 1;
      min-height: 0;
    }

    /* Sidebar Challenge Explorer */
    .question-sidebar {
      width: 280px;
      flex-shrink: 0;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
    }

    .question-sidebar.collapsed {
      width: 0;
      opacity: 0;
      pointer-events: none;
      margin: 0;
      padding: 0;
      border: none;
    }

    .questions-explorer {
      display: flex;
      flex-direction: column;
      padding: 16px;
      height: 100%;
      overflow: hidden;
      border-radius: 12px;
    }

    .explorer-header {
      display: flex;
      flex-direction: column;
      gap: 10px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 12px;
      margin-bottom: 12px;
      flex-shrink: 0;
    }

    .topic-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }

    .filter-tab {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      font-size: 0.65rem;
      font-family: var(--font-sans);
      padding: 3px 6px;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .filter-tab:hover {
      background: rgba(255, 255, 255, 0.05);
      color: white;
    }

    .filter-tab.active {
      background: rgba(139, 92, 246, 0.1);
      border-color: var(--border-glow);
      color: white;
    }

    .question-list-scroll {
      flex: 1;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .question-list-item {
      padding: 10px;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 4px;
      border: 1px solid var(--border-color);
      background: rgba(255, 255, 255, 0.01);
      transition: all 0.2s;
      text-align: left;
    }

    .question-list-item:hover {
      background: rgba(255,255,255,0.03);
      border-color: var(--border-hover);
    }

    .question-list-item.active {
      background: rgba(59, 130, 246, 0.04);
      border-color: rgba(59, 130, 246, 0.3);
    }

    .q-list-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
    }

    .q-title {
      font-size: 0.8rem;
      font-weight: 600;
      color: white;
    }

    .diff-tag {
      font-size: 0.6rem;
      font-family: var(--font-mono);
      font-weight: 700;
    }
    .diff-tag.easy { color: var(--accent-green); }
    .diff-tag.medium { color: var(--accent-orange); }
    .diff-tag.hard { color: #ef4444; }

    .q-topic-tag {
      font-size: 0.6rem;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    /* Workspace Split */
    .split-workspace {
      display: flex;
      flex: 1;
      gap: 16px;
      min-width: 0;
      height: 100%;
    }

    /* Left pane: Problem Details Panel */
    .problem-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      height: 100%;
      border-radius: 12px;
    }

    .panel-tabs {
      display: flex;
      background: rgba(0, 0, 0, 0.2);
      border-bottom: 1px solid var(--border-color);
      padding: 0 10px;
      flex-shrink: 0;
    }

    .panel-tab-btn {
      background: none;
      border: none;
      padding: 10px 14px;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.2s;
      position: relative;
    }

    .panel-tab-btn.active {
      color: white;
    }

    .panel-tab-btn.active::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 10%;
      right: 10%;
      height: 2px;
      background: var(--secondary);
      box-shadow: 0 0 6px var(--secondary);
    }

    .panel-body {
      flex: 1;
      overflow-y: auto;
      padding: 18px;
      background: rgba(13, 13, 18, 0.4);
    }

    /* Description styling */
    .desc-header {
      margin-bottom: 16px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 12px;
    }

    .desc-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: white;
      margin-bottom: 6px;
    }

    .desc-meta {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .difficulty-badge {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      letter-spacing: 0.05em;
    }

    .difficulty-badge.easy { background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); color: var(--accent-green); }
    .difficulty-badge.medium { background: rgba(249, 115, 22, 0.1); border: 1px solid rgba(249, 115, 22, 0.2); color: var(--accent-orange); }
    .difficulty-badge.hard { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #ef4444; }

    .border-tag {
      border: 1px solid var(--border-color);
      padding: 2px 6px;
      border-radius: 4px;
    }

    .desc-body-text {
      font-size: 0.85rem;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    .desc-section {
      margin-top: 20px;
    }

    .desc-section h3 {
      font-size: 0.9rem;
      font-weight: 600;
      color: white;
      margin-bottom: 8px;
    }

    .desc-example-box {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 12px;
      font-family: var(--font-mono);
      font-size: 0.75rem;
    }

    .example-line {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .ex-lbl {
      color: var(--primary);
      font-weight: 600;
    }

    .constraints-list {
      padding-left: 20px;
      margin-top: 8px;
    }

    .constraints-list li {
      margin-bottom: 4px;
      color: var(--text-muted);
    }

    /* Testcases Tab */
    .testcase-item {
      background: rgba(255, 255, 255, 0.01);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      margin-bottom: 12px;
      overflow: hidden;
    }

    .tc-item-header {
      background: rgba(0, 0, 0, 0.2);
      padding: 6px 12px;
      font-size: 0.7rem;
      font-family: var(--font-mono);
      font-weight: 600;
      border-bottom: 1px solid var(--border-color);
      color: var(--text-muted);
    }

    .tc-item-body {
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .tc-field {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .tc-lbl {
      font-size: 0.65rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-family: var(--font-mono);
    }

    .tc-field code {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      background: rgba(255, 255, 255, 0.01);
      padding: 4px 6px;
      border-radius: 4px;
      color: var(--text-primary);
    }

    /* Stats Tab */
    .stats-section-inline {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .season-card-inline {
      background: rgba(255, 255, 255, 0.01);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 16px !important;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .leaderboard-card-inline {
      background: rgba(255, 255, 255, 0.01);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 16px !important;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    /* Right pane: IDE Editor Panel */
    .editor-panel {
      flex: 1.3;
      display: flex;
      flex-direction: column;
      gap: 12px;
      height: 100%;
      overflow: hidden;
      min-width: 0;
    }

    .editor-card {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border-radius: 12px;
      position: relative;
    }

    /* Toolbar styling */
    .editor-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 16px;
      background: rgba(0, 0, 0, 0.35);
      border-bottom: 1px solid var(--border-color);
      flex-shrink: 0;
    }

    .toolbar-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .lang-tag {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      background: rgba(139, 92, 246, 0.1);
      border: 1px solid rgba(139, 92, 246, 0.2);
      color: #c084fc;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 600;
    }

    .btn-icon {
      background: none;
      border: none;
      color: var(--text-secondary);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s;
    }

    .btn-icon:hover {
      color: white;
    }

    .timer-box {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 4px;
      background: rgba(255,255,255,0.02);
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid var(--border-color);
    }

    .toolbar-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Editor Wrapper & Input */
    .editor-inner-wrapper {
      flex: 1;
      background: #090a0f;
      display: grid;
      grid-template-columns: 50px 1fr;
      position: relative;
      overflow: hidden;
    }

    .line-numbers {
      background: rgba(0, 0, 0, 0.15);
      border-right: 1px solid var(--border-color);
      padding: 16px 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      color: var(--text-muted);
      user-select: none;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      line-height: 22px;
      overflow-y: hidden;
    }

    .editor-textarea-wrapper {
      padding: 16px;
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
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
      line-height: 22px;
      overflow-y: auto;
      white-space: pre;
    }

    .ai-suggestion-box {
      background: rgba(139, 92, 246, 0.04);
      border: 1px dashed rgba(139, 92, 246, 0.15);
      padding: 6px 12px;
      border-radius: 6px;
      align-self: flex-start;
      margin-top: 8px;
      flex-shrink: 0;
    }

    .ai-prompt {
      color: #c084fc;
      font-size: 0.7rem;
      font-family: var(--font-mono);
    }

    /* EXPANDABLE CONSOLE DRAWER */
    .console-drawer {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 40px; /* Minimized state */
      background: #020203;
      border-top: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      z-index: 20;
      transition: height 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .console-drawer.expanded {
      height: 50%;
    }

    .console-drawer-header {
      background: #08090d;
      height: 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 16px;
      border-bottom: 1px solid var(--border-color);
      flex-shrink: 0;
      user-select: none;
    }

    .console-drawer-tabs {
      display: flex;
      gap: 12px;
      height: 100%;
    }

    .console-drawer-tab-btn {
      background: none;
      border: none;
      padding: 0 8px;
      font-size: 0.7rem;
      font-family: var(--font-mono);
      font-weight: 600;
      color: var(--text-muted);
      cursor: pointer;
      transition: all 0.2s;
      position: relative;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .console-drawer-tab-btn.active {
      color: white;
    }

    .console-drawer-tab-btn.active::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--primary);
    }

    .tc-badge-count {
      background: rgba(255, 255, 255, 0.08);
      font-size: 0.6rem;
      padding: 1px 4px;
      border-radius: 4px;
      color: var(--text-secondary);
    }

    .console-drawer-controls {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .console-ctrl-btn {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 0.7rem;
      font-family: var(--font-mono);
      transition: color 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .console-ctrl-btn:hover {
      color: white;
    }

    .console-drawer-body {
      flex: 1;
      overflow: hidden;
      background: #020204;
      display: flex;
      flex-direction: column;
    }

    /* Plain console / crash logs */
    .console-body-plain {
      padding: 16px;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: #34d399; /* Green for success */
      white-space: pre-wrap;
      margin: 0;
      overflow-y: auto;
      flex: 1;
      text-align: left;
    }

    .console-body-plain.error {
      color: #f87171; /* Red for compile/execution crash errors */
    }

    /* Tabbed results container */
    .console-results-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      height: 100%;
    }

    .results-fail-crash {
      flex: 1;
      overflow-y: auto;
    }

    .results-tabbed-layout {
      flex: 1;
      display: flex;
      min-height: 0;
      height: 100%;
    }

    .results-case-tabs {
      width: 130px;
      background: rgba(0, 0, 0, 0.2);
      border-right: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 12px;
      overflow-y: auto;
      flex-shrink: 0;
    }

    .case-tab-btn {
      background: rgba(255, 255, 255, 0.01);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 8px 10px;
      font-size: 0.7rem;
      color: var(--text-secondary);
      font-family: var(--font-sans);
      cursor: pointer;
      text-align: left;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;
    }

    .case-tab-btn:hover {
      background: rgba(255,255,255,0.03);
    }

    .case-tab-btn.active {
      background: rgba(139, 92, 246, 0.1);
      border-color: var(--secondary);
      color: white;
    }

    .tc-status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .tc-status-dot.passed {
      background: var(--accent-green);
      box-shadow: 0 0 6px var(--accent-green);
    }

    .tc-status-dot.failed {
      background: #ef4444;
      box-shadow: 0 0 6px #ef4444;
    }

    .results-case-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      min-width: 0;
      height: 100%;
    }

    .tc-detail-status-bar {
      padding: 10px 16px;
      border-bottom: 1px solid var(--border-color);
      background: rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }

    .tc-status-tag {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
    }

    .tc-status-tag.passed {
      background: rgba(16, 185, 129, 0.1);
      color: var(--accent-green);
      border: 1px solid rgba(16, 185, 129, 0.2);
    }

    .tc-status-tag.failed {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.2);
    }

    .tc-details-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .tc-block {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .tc-block-lbl {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .tc-block-val {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 8px 12px;
      color: var(--text-primary);
      white-space: pre-wrap;
      word-break: break-all;
    }

    .tc-block-val.expected {
      color: var(--accent-green);
    }

    .tc-block-val.actual {
      color: #ef4444;
    }

    .tc-block-val.passed-val {
      color: var(--accent-green);
    }

    .results-empty-state {
      padding: 40px;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.85rem;
    }

    /* Editor Footer */
    .editor-footer {
      padding: 10px 16px;
      background: rgba(0, 0, 0, 0.25);
      border-top: 1px solid var(--border-color);
      display: flex;
      justify-content: flex-end;
      flex-shrink: 0;
    }

    .btn-ai-coach {
      font-size: 0.75rem;
      padding: 6px 12px;
    }

    /* Players Progress */
    .players-progress-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      flex-shrink: 0;
    }

    .progress-bar-card {
      padding: 10px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      border-radius: 12px;
    }

    .card-left {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .avatar-ring {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5px;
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
      width: calc(100% - 36px);
    }

    .user-name {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .progress-val {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      font-weight: 700;
      color: white;
    }

    .progress-line-container {
      height: 5px;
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
      box-shadow: 0 0 6px var(--primary);
    }

    .progress-line.opp {
      background: var(--accent-pink);
      box-shadow: 0 0 6px var(--accent-pink);
    }

    /* Right column stats & inline cards */
    .card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .card-subtitle {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .xp-display {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }

    .xp-val {
      font-size: 1.4rem;
      font-weight: 800;
      line-height: 1;
    }

    .xp-unit {
      font-size: 0.8rem;
      font-weight: 400;
      color: var(--text-secondary);
    }

    .xp-next {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    .xp-bar-container {
      height: 5px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .xp-bar {
      height: 100%;
      background: var(--gradient-main);
      border-radius: 99px;
      box-shadow: 0 0 8px rgba(139, 92, 246, 0.4);
    }

    .stats-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 4px;
    }

    .stat-box {
      background: rgba(255, 255, 255, 0.01);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .stat-lbl {
      font-size: 0.55rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    .stat-val {
      font-size: 0.85rem;
      font-weight: 700;
    }

    /* Leaderboard */
    .lead-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .leaderboard-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .lead-item {
      padding: 8px 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(255, 255, 255, 0.01);
      border-radius: 6px;
      border: 1px solid var(--border-color);
    }

    .lead-item.highlight {
      border-color: var(--border-glow);
      background: rgba(139, 92, 246, 0.04);
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .item-rank {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      width: 16px;
    }

    .rank-gold { color: #f59e0b; text-shadow: 0 0 6px rgba(245, 158, 11, 0.3); }
    .rank-silver { color: #94a3b8; }

    .item-avatar {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
    }

    .item-name {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--text-primary);
    }

    .item-xp {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
    }

    @media (max-width: 1024px) {
      .split-workspace {
        flex-direction: column;
      }
      .arena-layout {
        flex-direction: column;
      }
      .question-sidebar {
        width: 100%;
      }
    }
  `]
})
export class BattleMode implements OnInit, OnDestroy {
  public code = '';
  public leaderboard: LeaderboardEntry[] = [];
  public timerText = '14:52';
  public userProgress = 0;
  public opponentProgress = 0;

  // Question selection toggler
  public isQuestionExplorerExpanded = true;

  // Problem description panel tabs
  public selectedQuestionTab: 'description' | 'testcases' | 'rival' = 'description';

  // Expandable console drawer properties
  public isConsoleDrawerExpanded = false;
  public selectedConsoleTab: 'console' | 'results' = 'console';
  public selectedTestcaseIndex = 0;
  public testResults: any[] = [];

  public topics: string[] = [
    'All', 
    'Arrays & Hashing', 
    'Two Pointers', 
    'Sliding Window', 
    'Stacks & Queues', 
    'Binary Search', 
    'Trees & Graphs', 
    'Dynamic Programming'
  ];
  public selectedTopic = 'All';

  // Real sandbox properties
  public runningCode = false;
  public consoleOutput = '';
  public consoleError = '';

  public questions: CodingQuestion[] = [
    // Arrays & Hashing
    {
      id: 'twoSum',
      title: 'Two Sum',
      topic: 'Arrays & Hashing',
      difficulty: 'Easy',
      description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
      starterCode: 'function twoSum(nums, target) {\n  // Write your code here\n  \n}',
      inputExample: 'nums = [2,7,11,15], target = 9',
      outputExample: '[0,1]',
      constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', '-10^9 <= target <= 10^9']
    },
    {
      id: 'groupAnagrams',
      title: 'Group Anagrams',
      topic: 'Arrays & Hashing',
      difficulty: 'Medium',
      description: 'Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.\n\nAn Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.',
      starterCode: 'function groupAnagrams(strs) {\n  // Write your code here\n  \n}',
      inputExample: 'strs = ["eat","tea","tan","ate","nat","bat"]',
      outputExample: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
      constraints: ['1 <= strs.length <= 10^4', '0 <= strs[i].length <= 100', 'strs[i] consists of lowercase English letters.']
    },
    {
      id: 'firstMissingPositive',
      title: 'First Missing Positive',
      topic: 'Arrays & Hashing',
      difficulty: 'Hard',
      description: 'Given an unsorted integer array `nums`, return the smallest missing positive integer.\n\nYou must implement an algorithm that runs in `O(n)` time and uses `O(1)` auxiliary space.',
      starterCode: 'function firstMissingPositive(nums) {\n  // Write your code here\n  \n}',
      inputExample: 'nums = [1,2,0]',
      outputExample: '3',
      constraints: ['1 <= nums.length <= 10^5', '-2^31 <= nums[i] <= 2^31 - 1']
    },
    // Two Pointers
    {
      id: 'validPalindrome',
      title: 'Valid Palindrome',
      topic: 'Two Pointers',
      difficulty: 'Easy',
      description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.',
      starterCode: 'function validPalindrome(s) {\n  // Write your code here\n  \n}',
      inputExample: 's = "A man, a plan, a canal: Panama"',
      outputExample: 'true',
      constraints: ['1 <= s.length <= 2 * 10^5', 's consists only of printable ASCII characters.']
    },
    {
      id: 'threeSum',
      title: '3Sum',
      topic: 'Two Pointers',
      difficulty: 'Medium',
      description: 'Given an integer array nums, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.\n\nNotice that the solution set must not contain duplicate triplets.',
      starterCode: 'function threeSum(nums) {\n  // Write your code here\n  \n}',
      inputExample: 'nums = [-1,0,1,2,-1,-4]',
      outputExample: '[[-1,-1,2],[-1,0,1]]',
      constraints: ['3 <= nums.length <= 3000', '-10^5 <= nums[i] <= 10^5']
    },
    {
      id: 'trappingRainWater',
      title: 'Trapping Rain Water',
      topic: 'Two Pointers',
      difficulty: 'Hard',
      description: 'Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
      starterCode: 'function trappingRainWater(height) {\n  // Write your code here\n  \n}',
      inputExample: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
      outputExample: '6',
      constraints: ['n == height.length', '1 <= n <= 2 * 10^4', '0 <= height[i] <= 10^5']
    },
    // Sliding Window
    {
      id: 'bestTimeToBuyStock',
      title: 'Best Time to Buy and Sell Stock',
      topic: 'Sliding Window',
      difficulty: 'Easy',
      description: 'You are given an array `prices` where `prices[i]` is the price of a given stock on the `i-th` day.\n\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.',
      starterCode: 'function maxProfit(prices) {\n  // Write your code here\n  \n}',
      inputExample: 'prices = [7,1,5,3,6,4]',
      outputExample: '5',
      constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4']
    },
    {
      id: 'longestSubstring',
      title: 'Longest Substring Without Repeating Characters',
      topic: 'Sliding Window',
      difficulty: 'Medium',
      description: 'Given a string `s`, find the length of the longest substring without repeating characters.',
      starterCode: 'function lengthOfLongestSubstring(s) {\n  // Write your code here\n  \n}',
      inputExample: 's = "abcabcbb"',
      outputExample: '3',
      constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.']
    },
    {
      id: 'minWindowSubstring',
      title: 'Minimum Window Substring',
      topic: 'Sliding Window',
      difficulty: 'Hard',
      description: 'Given two strings `s` and `t` of lengths `m` and `n` respectively, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string `""`.',
      starterCode: 'function minWindow(s, t) {\n  // Write your code here\n  \n}',
      inputExample: 's = "ADOBECODEBANC", t = "ABC"',
      outputExample: '"BANC"',
      constraints: ['m == s.length, n == t.length', '1 <= m, n <= 10^5', 's and t consist of uppercase and lowercase English letters.']
    },
    // Stacks & Queues
    {
      id: 'validParentheses',
      title: 'Valid Parentheses',
      topic: 'Stacks & Queues',
      difficulty: 'Easy',
      description: 'Given a string `s` containing just the characters `\'(\'`, `\')\'`, `\'{\'`, `\'}\'`, `\'[\'` and `\']\'`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
      starterCode: 'function isValid(s) {\n  // Write your code here\n  \n}',
      inputExample: 's = "()[]{}"',
      outputExample: 'true',
      constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only.']
    },
    {
      id: 'evalRPN',
      title: 'Evaluate Reverse Polish Notation',
      topic: 'Stacks & Queues',
      difficulty: 'Medium',
      description: 'Evaluate the value of an arithmetic expression in Reverse Polish Notation. Valid operators are `+`, `-`, `*`, and `/`. Each operand may be an integer or another expression.\n\nNote that division between two integers should truncate toward zero.',
      starterCode: 'function evalRPN(tokens) {\n  // Write your code here\n  \n}',
      inputExample: 'tokens = ["2","1","+","3","*"]',
      outputExample: '9',
      constraints: ['1 <= tokens.length <= 10^4', 'tokens[i] is either an operator or an integer.']
    },
    {
      id: 'largestRectangle',
      title: 'Largest Rectangle in Histogram',
      topic: 'Stacks & Queues',
      difficulty: 'Hard',
      description: 'Given an array of integers `heights` representing the histogram\'s bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.',
      starterCode: 'function largestRectangleArea(heights) {\n  // Write your code here\n  \n}',
      inputExample: 'heights = [2,1,5,6,2,3]',
      outputExample: '10',
      constraints: ['1 <= heights.length <= 10^5', '0 <= heights[i] <= 10^4']
    },
    // Binary Search
    {
      id: 'binarySearch',
      title: 'Binary Search',
      topic: 'Binary Search',
      difficulty: 'Easy',
      description: 'Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return `-1`.\n\nYou must write an algorithm with `O(log n)` runtime complexity.',
      starterCode: 'function search(nums, target) {\n  // Write your code here\n  \n}',
      inputExample: 'nums = [-1,0,3,5,9,12], target = 9',
      outputExample: '4',
      constraints: ['1 <= nums.length <= 10^4', '-10^4 < nums[i], target < 10^4', 'All elements in nums are unique.']
    },
    {
      id: 'searchRotated',
      title: 'Search in Rotated Sorted Array',
      topic: 'Binary Search',
      difficulty: 'Medium',
      description: 'Given the array `nums` after rotation at some pivot index, and an integer `target`, return the index of `target` if it is in `nums`, or `-1` if it is not in `nums`.\n\nYou must write an algorithm with `O(log n)` runtime complexity.',
      starterCode: 'function search(nums, target) {\n  // Write your code here\n  \n}',
      inputExample: 'nums = [4,5,6,7,0,1,2], target = 0',
      outputExample: '4',
      constraints: ['1 <= nums.length <= 5000', '-10^4 <= nums[i], target <= 10^4', 'All values are unique.']
    },
    {
      id: 'findMedianSortedArrays',
      title: 'Median of Two Sorted Arrays',
      topic: 'Binary Search',
      difficulty: 'Hard',
      description: 'Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be `O(log (m+n))`.',
      starterCode: 'function findMedianSortedArrays(nums1, nums2) {\n  // Write your code here\n  \n}',
      inputExample: 'nums1 = [1,3], nums2 = [2]',
      outputExample: '2.0',
      constraints: ['nums1.length == m, nums2.length == n', '0 <= m, n <= 1000']
    },
    // Trees & Graphs
    {
      id: 'invertTree',
      title: 'Invert Binary Tree',
      topic: 'Trees & Graphs',
      difficulty: 'Easy',
      description: 'Given the root of a binary tree, invert the tree, and return its root.\n\nBinary trees are represented as JavaScript objects: `{val: 4, left: {val: 2}, right: {val: 7}}`. You must return the tree with all left and right children recursively swapped.',
      starterCode: 'function invertTree(root) {\n  // Write your code here\n  \n}',
      inputExample: 'root = {"val":4,"left":{"val":2},"right":{"val":7}}',
      outputExample: '{"val":4,"left":{"val":7},"right":{"val":2}}',
      constraints: ['The number of nodes in the tree is in the range [0, 100].']
    },
    {
      id: 'isValidBST',
      title: 'Validate Binary Search Tree',
      topic: 'Trees & Graphs',
      difficulty: 'Medium',
      description: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST).\n\nA valid BST is defined as:\n1. The left subtree of a node contains only keys less than the node\'s key.\n2. The right subtree of a node contains only keys greater than the node\'s key.\n3. Both left and right subtrees must also be binary search trees.',
      starterCode: 'function isValidBST(root) {\n  // Write your code here\n  \n}',
      inputExample: 'root = {"val":2,"left":{"val":1},"right":{"val":3}}',
      outputExample: 'true',
      constraints: ['The number of nodes in the tree is in the range [1, 1000].']
    },
    {
      id: 'shortestPathMatrix',
      title: 'Shortest Path in Binary Matrix',
      topic: 'Trees & Graphs',
      difficulty: 'Hard',
      description: 'Given an `n x n` binary matrix `grid`, return the length of the shortest clear path in the matrix. If there is no clear path, return `-1`.\n\nA clear path is a path from the top-left cell `(0, 0)` to the bottom-right cell `(n - 1, n - 1)` such that all visited cells are 0 and adjacent cells are 8-directionally connected.',
      starterCode: 'function shortestPathBinaryMatrix(grid) {\n  // Write your code here\n  \n}',
      inputExample: 'grid = [[0,1],[1,0]]',
      outputExample: '2',
      constraints: ['n == grid.length == grid[i].length', '1 <= n <= 100']
    },
    // Dynamic Programming
    {
      id: 'climbStairs',
      title: 'Climbing Stairs',
      topic: 'Dynamic Programming',
      difficulty: 'Easy',
      description: 'You are climbing a staircase. It takes `n` steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
      starterCode: 'function climbStairs(n) {\n  // Write your code here\n  \n}',
      inputExample: 'n = 3',
      outputExample: '3',
      constraints: ['1 <= n <= 45']
    },
    {
      id: 'longestCommonSubsequence',
      title: 'Longest Common Subsequence',
      topic: 'Dynamic Programming',
      difficulty: 'Medium',
      description: 'Given two strings `text1` and `text2`, return the length of their longest common subsequence. If there is no common subsequence, return 0.\n\nA subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.',
      starterCode: 'function longestCommonSubsequence(text1, text2) {\n  // Write your code here\n  \n}',
      inputExample: 'text1 = "abcde", text2 = "ace"',
      outputExample: '3',
      constraints: ['1 <= text1.length, text2.length <= 1000']
    },
    {
      id: 'minDistance',
      title: 'Edit Distance',
      topic: 'Dynamic Programming',
      difficulty: 'Hard',
      description: 'Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`.\n\nYou have the following three operations permitted: Insert, Delete, or Replace a character.',
      starterCode: 'function minDistance(word1, word2) {\n  // Write your code here\n  \n}',
      inputExample: 'word1 = "horse", word2 = "ros"',
      outputExample: '3',
      constraints: ['0 <= word1.length, word2.length <= 500']
    }
  ];

  // Public/Visible Test Cases structure helper for Test Cases Tab
  private allTestcaseMetadata: { [key: string]: { input: string; expected: string }[] } = {
    twoSum: [
      { input: 'nums = [2,7,11,15], target = 9', expected: '[0,1]' },
      { input: 'nums = [3,2,4], target = 6', expected: '[1,2]' },
      { input: 'nums = [3,3], target = 6', expected: '[0,1]' }
    ],
    groupAnagrams: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', expected: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { input: 'strs = [""]', expected: '[[""]]' },
      { input: 'strs = ["a"]', expected: '[["a"]]' }
    ],
    firstMissingPositive: [
      { input: 'nums = [1,2,0]', expected: '3' },
      { input: 'nums = [3,4,-1,1]', expected: '2' },
      { input: 'nums = [7,8,9,11,12]', expected: '1' }
    ],
    validPalindrome: [
      { input: 's = "A man, a plan, a canal: Panama"', expected: 'true' },
      { input: 's = "race a car"', expected: 'false' },
      { input: 's = " "', expected: 'true' }
    ],
    threeSum: [
      { input: 'nums = [-1,0,1,2,-1,-4]', expected: '[[-1,-1,2],[-1,0,1]]' },
      { input: 'nums = [0,1,1]', expected: '[]' },
      { input: 'nums = [0,0,0]', expected: '[[0,0,0]]' }
    ],
    trappingRainWater: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', expected: '6' },
      { input: 'height = [4,2,0,3,2,5]', expected: '9' }
    ],
    bestTimeToBuyStock: [
      { input: 'prices = [7,1,5,3,6,4]', expected: '5' },
      { input: 'prices = [7,6,4,3,1]', expected: '0' }
    ],
    longestSubstring: [
      { input: 's = "abcabcbb"', expected: '3' },
      { input: 's = "bbbbb"', expected: '1' },
      { input: 's = "pwwkew"', expected: '3' }
    ],
    minWindowSubstring: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', expected: '"BANC"' },
      { input: 's = "a", t = "a"', expected: '"a"' },
      { input: 's = "a", t = "aa"', expected: '""' }
    ],
    validParentheses: [
      { input: 's = "()"', expected: 'true' },
      { input: 's = "()[]{}"', expected: 'true' },
      { input: 's = "(]"', expected: 'false' }
    ],
    evalRPN: [
      { input: 'tokens = ["2","1","+","3","*"]', expected: '9' },
      { input: 'tokens = ["4","13","5","/","+"]', expected: '6' }
    ],
    largestRectangle: [
      { input: 'heights = [2,1,5,6,2,3]', expected: '10' },
      { input: 'heights = [2,4]', expected: '4' }
    ],
    binarySearch: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', expected: '4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', expected: '-1' }
    ],
    searchRotated: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', expected: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', expected: '-1' },
      { input: 'nums = [1], target = 0', expected: '-1' }
    ],
    findMedianSortedArrays: [
      { input: 'nums1 = [1,3], nums2 = [2]', expected: '2.0' },
      { input: 'nums1 = [1,2], nums2 = [3,4]', expected: '2.5' }
    ],
    invertTree: [
      { input: 'root = {"val":4,"left":{"val":2},"right":{"val":7}}', expected: '{"val":4,"left":{"val":7},"right":{"val":2}}' },
      { input: 'root = {"val":2,"left":{"val":1},"right":{"val":3}}', expected: '{"val":2,"left":{"val":3},"right":{"val":1}}' }
    ],
    isValidBST: [
      { input: 'root = {"val":2,"left":{"val":1},"right":{"val":3}}', expected: 'true' },
      { input: 'root = {"val":5,"left":{"val":1},"right":{"val":4,"left":{"val":3},"right":{"val":6}}}', expected: 'false' }
    ],
    shortestPathMatrix: [
      { input: 'grid = [[0,1],[1,0]]', expected: '2' },
      { input: 'grid = [[0,0,0],[1,1,0],[1,1,0]]', expected: '4' }
    ],
    climbStairs: [
      { input: 'n = 2', expected: '2' },
      { input: 'n = 3', expected: '3' }
    ],
    longestCommonSubsequence: [
      { input: 'text1 = "abcde", text2 = "ace"', expected: '3' },
      { input: 'text1 = "abc", text2 = "abc"', expected: '3' },
      { input: 'text1 = "abc", text2 = "def"', expected: '0' }
    ],
    minDistance: [
      { input: 'word1 = "horse", word2 = "ros"', expected: '3' },
      { input: 'word1 = "intention", word2 = "execution"', expected: '5' }
    ]
  };

  public filteredQuestions: CodingQuestion[] = [];
  public selectedQuestion!: CodingQuestion;

  private secondsLeft = 15 * 60;
  private sub: Subscription | null = null;
  private matchSub: Subscription | null = null;

  constructor(private mockService: MockDataService) {
    this.selectedQuestion = this.questions[0];
    this.filteredQuestions = [...this.questions];
  }

  public ngOnInit() {
    this.code = this.selectedQuestion.starterCode;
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
    this.matchSub = interval(3500).subscribe(() => {
      if (this.opponentProgress < 90) {
        this.opponentProgress += Math.floor(Math.random() * 8);
        if (this.opponentProgress > 90) this.opponentProgress = 90;
      }
    });
  }

  public ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
    if (this.matchSub) this.matchSub.unsubscribe();
  }

  public get lineNumbers(): number[] {
    const linesCount = this.code.split('\n').length;
    return Array.from({ length: Math.max(15, linesCount) }, (_, i) => i + 1);
  }

  public get publicTestCases() {
    return this.allTestcaseMetadata[this.selectedQuestion.id] || [];
  }

  public selectTopic(topic: string) {
    this.selectedTopic = topic;
    if (topic === 'All') {
      this.filteredQuestions = [...this.questions];
    } else {
      this.filteredQuestions = this.questions.filter(q => q.topic === topic);
    }
  }

  public selectQuestion(q: CodingQuestion) {
    this.selectedQuestion = q;
    this.code = q.starterCode;
    this.clearConsole();
    this.userProgress = 0;
    this.opponentProgress = 0;
    this.secondsLeft = 15 * 60;
    this.selectedQuestionTab = 'description';
  }

  public resetStarterCode() {
    if (confirm(`Are you sure you want to reset the starter code for ${this.selectedQuestion.title}?`)) {
      this.code = this.selectedQuestion.starterCode;
    }
  }

  public handleTabKey(event: any) {
    event.preventDefault();
    const textarea = event.target as HTMLTextAreaElement;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    this.code = this.code.substring(0, start) + '  ' + this.code.substring(end);
    // Move cursor back to correct position
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + 2;
    });
  }

  public onCodeChange() {
    // Optional save state hooks
  }

  public countPassedCases(): number {
    return this.testResults.filter(x => x.status === 'passed').length;
  }

  public executeSandbox(isSubmit: boolean) {
    this.runningCode = true;
    this.consoleOutput = '';
    this.consoleError = '';
    this.isConsoleDrawerExpanded = true;
    this.selectedConsoleTab = 'results';
    this.selectedTestcaseIndex = 0;
    this.testResults = [];

    this.mockService.runCode(this.selectedQuestion.id, this.code).subscribe({
      next: (res) => {
        this.runningCode = false;
        if (res.status === 'success' || res.status === 'fail') {
          const allResults = res.results || [];
          if (isSubmit) {
            this.testResults = allResults;
            const passed = res.passedCount || 0;
            const total = res.totalCount || 0;
            if (passed === total) {
              this.userProgress = 100;
              this.consoleOutput = `[SUCCESS] All ${total}/${total} test cases passed in ${res.duration}.\n\nMatch state: YOU WON! +150 XP`;
              
              // Increment user profile XP on winning battle!
              const currentProfile = this.mockService.currentUser.value;
              if (currentProfile) {
                this.mockService.updateProfile({
                  xp: currentProfile.xp + 150,
                  streak: currentProfile.streak + 1
                });
              }
            } else {
              this.userProgress = Math.floor(Math.random() * 30) + 10;
              this.consoleError = `[FAIL] Evaluated ${total} test cases. Passed: ${passed}, Failed: ${total - passed}.`;
            }
          } else {
            // Run code displays public (non-hidden) test cases
            this.testResults = allResults.filter((x: any) => !x.hidden);
            const passed = this.testResults.filter((x: any) => x.status === 'passed').length;
            const total = this.testResults.length;
            if (passed === total) {
              this.consoleOutput = `[SUCCESS] All public test cases passed (${passed}/${total}) in ${res.duration}.`;
            } else {
              this.consoleError = `[FAIL] Some public test cases failed (${passed}/${total} passed).`;
            }
          }
        } else {
          // Status is 'error' (compiler error)
          this.consoleError = `[ERROR] Compile/Runtime Error:\n${res.error || res.stdout}`;
          this.selectedConsoleTab = 'console';
        }
      },
      error: (err) => {
        this.runningCode = false;
        this.consoleError = `[ERROR] Failed to contact code execution sandbox.\n${err.message}`;
        this.selectedConsoleTab = 'console';
      }
    });
  }

  public clearConsole() {
    this.consoleOutput = '';
    this.consoleError = '';
    this.testResults = [];
    this.isConsoleDrawerExpanded = false;
  }

  public askCoach() {
    alert(`AI Coach Suggestion for ${this.selectedQuestion.title}: \n\n${this.selectedQuestion.description}\n\nCheck for base cases first, then consider the constraints (e.g. constraints indicate whether you need O(N log N) or O(N) complexity).`);
  }
}
