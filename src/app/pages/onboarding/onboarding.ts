import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="radial-blur-bg">
      <div class="radial-blur-1"></div>
      <div class="radial-blur-2"></div>
    </div>

    <div class="onboarding-container">
      <!-- Progress Header -->
      <div class="onboarding-header">
        <span class="logo-text">Hire<span class="text-gradient font-bold">Me</span></span>
        <div class="progress-bar-container">
          <div class="progress-bar" [style.width.%]="(step() / 4) * 100"></div>
        </div>
        <span class="step-counter">STEP {{ step() }} OF 4</span>
      </div>

      <!-- Step 1: Choose Role -->
      <div *ngIf="step() === 1" class="step-card glass-panel fade-in">
        <h2>Choose Your Dimension</h2>
        <p class="subtitle">Select your primary vector inside the HireMe intelligence suite.</p>
        
        <div class="role-grid">
          <div class="role-card glass-panel-glow" [class.selected]="selectedRole() === 'candidate'" (click)="selectRole('candidate')">
            <div class="role-icon font-gradient">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <h3>Candidate Talent</h3>
            <p>Sharpen technical loops, fight in Battle Mode arenas, and obtain direct FAANG+ matchmaking pathways.</p>
          </div>

          <div class="role-card glass-panel-glow" [class.selected]="selectedRole() === 'expert'" (click)="selectRole('expert')">
            <div class="role-icon font-gradient">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <h3>Industry Expert</h3>
            <p>Conduct mock reviews, analyze biometric markers, write detailed reports, and generate active revenue loops.</p>
          </div>

          <div class="role-card glass-panel-glow" [class.selected]="selectedRole() === 'recruiter'" (click)="selectRole('recruiter')">
            <div class="role-icon font-gradient">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3>Corporate Recruiter</h3>
            <p>Identify candidate scores, browse verified sandbox leaderboards, and hire pre-calibrated engineering staff.</p>
          </div>
        </div>

        <button class="btn-primary mt-30 align-self-end" [disabled]="!selectedRole()" (click)="nextStep()">Continue</button>
      </div>

      <!-- Step 2: Upload Profile Avatar -->
      <div *ngIf="step() === 2" class="step-card glass-panel fade-in">
        <h2>Upload Profile Avatar</h2>
        <p class="subtitle">Provide a high-fidelity headshot to enable face-mesh stress mapping calibration.</p>

        <div class="upload-area" (click)="triggerUpload()" (dragover)="onDragOver($event)" (drop)="onDrop($event)">
          <div class="upload-dashed">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gradient">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
            </svg>
            <p class="upload-text">Drag & drop profile picture or <span class="text-gradient font-semibold">browse files</span></p>
            <p class="upload-subtext">JPEG, PNG up to 5MB (Calibrations require clear lighting)</p>
          </div>
        </div>

        <div class="mock-avatar-preview" *ngIf="avatarUrl()">
          <img [src]="avatarUrl()" alt="Avatar preview"/>
          <span>Scan Verified ✔</span>
        </div>

        <div class="button-row">
          <button class="btn-secondary" (click)="prevStep()">Back</button>
          <button class="btn-primary" (click)="nextStep()">Continue</button>
        </div>
      </div>

      <!-- Step 3: Add Skills -->
      <div *ngIf="step() === 3" class="step-card glass-panel fade-in">
        <h2>Calibrate Technical Stack</h2>
        <p class="subtitle">Select your core engineering vectors to align interview generators.</p>

        <div class="skills-input-wrapper">
          <input type="text" class="form-input w-full" placeholder="Type a skill (e.g. Angular, Node.js) and press Enter" [(ngModel)]="newSkill" (keyup.enter)="addSkill()"/>
          <button class="btn-primary" (click)="addSkill()">Add</button>
        </div>

        <div class="skills-container">
          <div class="skill-tag" *ngFor="let s of skills()">
            <span>{{ s }}</span>
            <button class="remove-btn" (click)="removeSkill(s)">&times;</button>
          </div>
        </div>

        <div class="suggestions-wrapper">
          <span class="sug-title">POPULAR VECTORS:</span>
          <div class="suggestions-grid">
            <button class="btn-sug" *ngFor="let sug of popularSuggestions" (click)="addSuggestedSkill(sug)">+ {{ sug }}</button>
          </div>
        </div>

        <div class="button-row">
          <button class="btn-secondary" (click)="prevStep()">Back</button>
          <button class="btn-primary" (click)="nextStep()">Continue</button>
        </div>
      </div>

      <!-- Step 4: AI Initialization Loader -->
      <div *ngIf="step() === 4" class="step-card glass-panel scan-active">
        <div class="scan-glow"></div>
        <h2>Initializing AI Core Matrix</h2>
        <p class="subtitle">Compiling profile vectors and calibrating neural loops.</p>

        <div class="console-box">
          <div class="console-line" *ngFor="let log of consoleLogs()">
            <span class="c-prompt">></span> {{ log }}
          </div>
          <div class="console-line cursor-line" *ngIf="consoleLogs().length < 4">
            <span class="c-prompt">></span> <span class="typing-cursor">_</span>
          </div>
        </div>

        <div class="loader-ring">
          <div class="ring-core"></div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .onboarding-container {
      max-width: 800px;
      margin: 40px auto;
      padding: 0 20px;
      display: flex;
      flex-direction: column;
      gap: 40px;
      min-height: calc(100vh - 80px);
      justify-content: center;
    }

    .onboarding-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .logo-text {
      font-size: 1.25rem;
      font-weight: 700;
    }

    .progress-bar-container {
      flex: 1;
      height: 6px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 9999px;
      overflow: hidden;
      max-width: 400px;
    }

    .progress-bar {
      height: 100%;
      background: var(--gradient-main);
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
      transition: width 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
    }

    .step-counter {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    .step-card {
      padding: 48px;
      display: flex;
      flex-direction: column;
      text-align: left;
      position: relative;
      overflow: hidden;
    }

    .step-card h2 {
      font-size: 2rem;
      font-weight: 800;
      margin-bottom: 8px;
      color: white;
    }

    .subtitle {
      color: var(--text-secondary);
      font-size: 0.95rem;
      margin-bottom: 36px;
    }

    .role-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
    }

    .role-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 24px;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .role-card:hover {
      background: rgba(255, 255, 255, 0.04);
      transform: translateY(-4px);
    }

    .role-card.selected {
      border-color: var(--primary);
      background: rgba(59, 130, 246, 0.05);
      box-shadow: 0 0 20px rgba(59, 130, 246, 0.15);
    }

    .role-icon {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
    }

    .role-card.selected .role-icon {
      background: var(--gradient-main);
      color: white;
    }

    .role-card h3 {
      font-size: 1.15rem;
      font-weight: 600;
      color: white;
    }

    .role-card p {
      font-size: 0.85rem;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    /* Step 2: Upload area */
    .upload-area {
      border: 2px dashed var(--border-color);
      border-radius: 12px;
      padding: 48px;
      text-align: center;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.01);
      transition: all 0.3s ease;
    }

    .upload-area:hover {
      background: rgba(255, 255, 255, 0.03);
      border-color: var(--border-hover);
    }

    .upload-dashed {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .upload-text {
      font-size: 1rem;
      color: var(--text-primary);
    }

    .upload-subtext {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .mock-avatar-preview {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-top: 24px;
      background: rgba(16, 185, 129, 0.05);
      border: 1px solid rgba(16, 185, 129, 0.2);
      color: #34d399;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .mock-avatar-preview img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 2px solid #34d399;
    }

    .button-row {
      display: flex;
      justify-content: space-between;
      margin-top: 40px;
    }

    /* Step 3: Skills selection */
    .skills-input-wrapper {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
    }

    .skills-container {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      min-height: 80px;
      padding: 16px;
      background: rgba(255,255,255,0.01);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      margin-bottom: 24px;
    }

    .skill-tag {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border-color);
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 8px;
      color: white;
    }

    .remove-btn {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 1rem;
      font-weight: 700;
      line-height: 1;
    }

    .remove-btn:hover {
      color: #ef4444;
    }

    .suggestions-wrapper {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .sug-title {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    .suggestions-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .btn-sug {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      padding: 6px 12px;
      border-radius: 9999px;
      font-family: var(--font-sans);
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-sug:hover {
      border-color: var(--border-hover);
      color: white;
      background: rgba(255, 255, 255, 0.05);
    }

    /* Step 4: Scanning initialization */
    .scan-active {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 60px 48px;
    }

    .scan-glow {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 4px;
      background: var(--gradient-main);
      box-shadow: 0 0 15px var(--primary);
      animation: scan-line 3s infinite linear;
    }

    .console-box {
      width: 100%;
      background: #08090d;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 20px;
      text-align: left;
      font-family: var(--font-mono);
      font-size: 0.85rem;
      color: #34d399;
      height: 160px;
      overflow-y: auto;
      margin-bottom: 40px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .c-prompt {
      color: var(--primary);
    }

    .loader-ring {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      border: 3px solid rgba(139, 92, 246, 0.1);
      border-top-color: var(--secondary);
      animation: spin 1s infinite linear;
      position: relative;
    }

    .ring-core {
      position: absolute;
      top: 50%; left: 50%; width: 16px; height: 16px;
      background: var(--primary);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      box-shadow: 0 0 15px var(--primary);
    }

    @keyframes scan-line {
      0% { top: 0%; }
      50% { top: 100%; }
      100% { top: 0%; }
    }

    @keyframes spin {
      100% { transform: rotate(360deg); }
    }

    .mt-30 { margin-top: 30px; }
    .align-self-end { align-self: flex-end; }
    .fade-in { animation: fadeIn 0.4s ease; }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class OnboardingPage {
  public step = signal(1);
  public selectedRole = signal<'candidate' | 'expert' | 'recruiter' | null>(null);
  public avatarUrl = signal<string>('');
  public skills = signal<string[]>([]);
  public newSkill = '';
  public consoleLogs = signal<string[]>([]);

  public popularSuggestions = ['Angular', 'TypeScript', 'RxJS', 'Node.js', 'System Design', 'Docker', 'AWS', 'Python'];

  constructor(private mockService: MockDataService, private router: Router) {}

  public selectRole(role: 'candidate' | 'expert' | 'recruiter') {
    this.selectedRole.set(role);
  }

  public nextStep() {
    const currentStep = this.step();
    if (currentStep < 4) {
      this.step.set(currentStep + 1);

      if (this.step() === 4) {
        this.runScanLogs();
      }
    }
  }

  public prevStep() {
    const currentStep = this.step();
    if (currentStep > 1) {
      this.step.set(currentStep - 1);
    }
  }

  public triggerUpload() {
    // Generate a beautiful mock user face-mesh avatar instantly
    this.avatarUrl.set('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150');
    this.mockService.updateProfile({ avatarUrl: this.avatarUrl() });
  }

  public onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  public onDrop(event: DragEvent) {
    event.preventDefault();
    this.triggerUpload();
  }

  public addSkill() {
    const skill = this.newSkill.trim();
    if (skill && !this.skills().includes(skill)) {
      this.skills.set([...this.skills(), skill]);
      this.newSkill = '';
      this.mockService.updateProfile({ skills: this.skills() });
    }
  }

  public addSuggestedSkill(skill: string) {
    if (!this.skills().includes(skill)) {
      this.skills.set([...this.skills(), skill]);
      this.mockService.updateProfile({ skills: this.skills() });
    }
  }

  public removeSkill(skill: string) {
    this.skills.set(this.skills().filter(s => s !== skill));
    this.mockService.updateProfile({ skills: this.skills() });
  }

  private runScanLogs() {
    const logs = [
      'Booting intelligence core nodes...',
      'Mapping technical vectors for candidate Alex Chen...',
      'Calibrating biometrics camera matrix overlays...',
      'Profile setup compiled. Redirecting to your console.'
    ];

    let delay = 0;
    logs.forEach((log, index) => {
      delay += 800 + Math.random() * 400;
      setTimeout(() => {
        this.consoleLogs.set([...this.consoleLogs(), log]);
        
        // Final completion redirection
        if (index === logs.length - 1) {
          setTimeout(() => {
            const role = this.selectedRole();
            if (role === 'expert') {
              this.router.navigate(['/dashboard/expert']);
            } else if (role === 'recruiter') {
              this.router.navigate(['/dashboard/recruiter']);
            } else {
              this.router.navigate(['/dashboard/candidate']);
            }
          }, 1000);
        }
      }, delay);
    });
  }
}
