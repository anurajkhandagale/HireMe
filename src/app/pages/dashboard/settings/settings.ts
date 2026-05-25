import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService, UserProfile } from '../../../services/mock-data.service';

@Component({
  selector: 'app-settings-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="settings-container animate-fade-in">
      <div class="dashboard-header">
        <div>
          <h1 class="welcome-text">Configuration Panel</h1>
          <p class="subtitle-text">Tune your AI model settings, calibration thresholds, and profile credentials.</p>
        </div>
      </div>

      <div class="settings-grid">
        <!-- Profile Customization -->
        <div class="glass-panel settings-card">
          <h3 class="section-title">Developer Credentials</h3>
          <p class="section-desc">Manage the primary identification tokens displayed to recruiters.</p>
          
          <div class="form-group" style="margin-top: 16px;">
            <label class="form-label">Full Name</label>
            <input type="text" [(ngModel)]="fullName" class="form-input" placeholder="e.g. Alex Chen"/>
          </div>

          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" [(ngModel)]="email" class="form-input" placeholder="e.g. alex@hiring.com"/>
          </div>

          <div class="form-group">
            <label class="form-label">Active Rank Title</label>
            <input type="text" [(ngModel)]="rank" class="form-input" placeholder="e.g. Grandmaster I"/>
          </div>

          <button class="btn-primary" style="margin-top: 8px;" (click)="saveProfile()">
            SAVE CREDENTIALS
          </button>
        </div>

        <!-- AI Coach Calibration -->
        <div class="glass-panel settings-card">
          <h3 class="section-title">AI Calibration Presets</h3>
          <p class="section-desc">Adjust stress calibration sensitivity and selection voice models.</p>

          <div class="form-group" style="margin-top: 16px;">
            <label class="form-label">AI Coach Voice Persona</label>
            <select [(ngModel)]="voiceModel" class="form-input select-el">
              <option value="Ava">Ava (Empathetic & Constructive)</option>
              <option value="Marcus">Marcus (Technical & Highly Rigorous)</option>
              <option value="Sophia">Sophia (Direct, High Speed & Brief)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Calibration Stress Level Threshold</label>
            <div class="slider-wrapper">
              <input type="range" min="30" max="95" [(ngModel)]="stressThreshold" class="slider-el"/>
              <span class="slider-val">{{ stressThreshold }}%</span>
            </div>
            <span class="input-hint">Threshold above which the AI coach flags anomalies in biometrics.</span>
          </div>

          <div class="toggle-group">
            <label class="toggle-container">
              <input type="checkbox" [(ngModel)]="captureBiometrics"/>
              <span class="checkmark"></span>
            </label>
            <div class="toggle-labels">
              <span class="toggle-lbl">Passive Webcam Emotion Scan</span>
              <span class="toggle-sub">Permit browser to track spatial eye movements during IDE tasks.</span>
            </div>
          </div>

          <div class="toggle-group" style="margin-top: 12px;">
            <label class="toggle-container">
              <input type="checkbox" [(ngModel)]="recordAudio"/>
              <span class="checkmark"></span>
            </label>
            <div class="toggle-labels">
              <span class="toggle-lbl">Real-time Audio Pitch Analytics</span>
              <span class="toggle-sub">Evaluate speaking speed and cadence variations.</span>
            </div>
          </div>
        </div>

        <!-- Global Action Card -->
        <div class="glass-panel settings-card full-width">
          <h3 class="section-title" style="color: #ef4444;">Danger Operations Area</h3>
          <p class="section-desc">Resetting your dashboard data clears state and reloads initial mock indicators.</p>
          
          <div class="danger-actions">
            <button class="btn-secondary" style="border-color: rgba(239, 68, 68, 0.2); color: #f87171;" (click)="resetStats()">
              RESET PERFORMANCE RECORDS
            </button>
            <button class="btn-primary" style="background: #ef4444; box-shadow: 0 4px 15px rgba(239, 68, 68, 0.2);" (click)="deactivateProfile()">
              DEACTIVATE COGNITIVE PROFILE
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings-container {
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      text-align: left;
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

    .settings-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    .settings-card {
      padding: 24px;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .settings-card.full-width {
      grid-column: 1 / -1;
    }

    .section-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: white;
    }

    .section-desc {
      font-size: 0.85rem;
      color: var(--text-secondary);
      margin-top: 4px;
      line-height: 1.4;
    }

    .select-el {
      background-color: var(--bg-darker);
      cursor: pointer;
    }

    .select-el option {
      background: var(--bg-darker);
      color: white;
    }

    .slider-wrapper {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
    }

    .slider-el {
      flex: 1;
      height: 6px;
      background: rgba(255,255,255,0.05);
      border-radius: 4px;
      outline: none;
      -webkit-appearance: none;
    }

    .slider-el::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--primary);
      cursor: pointer;
      box-shadow: 0 0 8px var(--primary);
    }

    .slider-val {
      font-family: var(--font-mono);
      font-size: 0.85rem;
      font-weight: bold;
      color: white;
      background: rgba(255,255,255,0.03);
      padding: 2px 8px;
      border-radius: 4px;
      border: 1px solid var(--border-color);
    }

    .input-hint {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-top: 4px;
    }

    /* Custom Switch / Checkbox */
    .toggle-group {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-top: 8px;
    }

    .toggle-container {
      display: inline-block;
      position: relative;
      width: 44px;
      height: 22px;
      margin-top: 2px;
    }

    .toggle-container input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .checkmark {
      position: absolute;
      cursor: pointer;
      top: 0; left: 0; right: 0; bottom: 0;
      background-color: rgba(255,255,255,0.05);
      border: 1px solid var(--border-color);
      transition: .3s;
      border-radius: 34px;
    }

    .checkmark:before {
      position: absolute;
      content: "";
      height: 14px;
      width: 14px;
      left: 3px;
      bottom: 3px;
      background-color: var(--text-secondary);
      transition: .3s;
      border-radius: 50%;
    }

    .toggle-container input:checked + .checkmark {
      background-color: var(--primary);
      border-color: transparent;
      box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
    }

    .toggle-container input:checked + .checkmark:before {
      transform: translateX(22px);
      background-color: white;
    }

    .toggle-labels {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
    }

    .toggle-lbl {
      font-size: 0.85rem;
      font-weight: 600;
      color: white;
    }

    .toggle-sub {
      font-size: 0.75rem;
      color: var(--text-secondary);
      line-height: 1.35;
    }

    .danger-actions {
      display: flex;
      gap: 12px;
      margin-top: 16px;
      flex-wrap: wrap;
    }

    @media (max-width: 900px) {
      .settings-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SettingsDashboard implements OnInit {
  public fullName = '';
  public email = '';
  public rank = '';
  
  public voiceModel = 'Ava';
  public stressThreshold = 75;
  public captureBiometrics = true;
  public recordAudio = false;

  constructor(private mockService: MockDataService) {}

  public ngOnInit() {
    this.mockService.currentUser.subscribe(u => {
      if (u) {
        this.fullName = u.fullName;
        this.email = u.email;
        this.rank = u.rank;
      }
    });
  }

  public saveProfile() {
    this.mockService.updateProfile({
      fullName: this.fullName,
      email: this.email,
      rank: this.rank
    });
    alert('Credentials updated successfully in local session memory!');
  }

  public resetStats() {
    if (confirm('Are you sure you want to reset your leaderboard rankings and accuracy indexes? This action is irreversible.')) {
      this.mockService.currentUser.next({
        id: 'user_alex',
        fullName: 'Alex Chen',
        email: 'alex.chen@elite.com',
        role: 'candidate',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        skills: ['Angular', 'TypeScript', 'Reactive Programming', 'System Design', 'Algorithms'],
        rank: 'Grandmaster I',
        xp: 4280,
        accuracy: 94.2,
        streak: 5
      });
      alert('Dashboard metrics restored to initial baseline profiles.');
    }
  }

  public deactivateProfile() {
    if (confirm('Deactivating your cognitive profile will log you out and delete your calibration files. Proceed?')) {
      this.mockService.logout();
      window.location.hash = '/';
      window.location.reload();
    }
  }
}
