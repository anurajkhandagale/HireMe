import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <div class="split-layout">
      <!-- Left side: Cinematic AI Core Visual -->
      <div class="visual-side">
        <div class="logo-top">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="logo-icon">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span class="logo-text">Hire<span class="text-gradient font-bold">Me</span></span>
        </div>
        
        <div class="visual-content">
          <h1 class="visual-title">The cognitive core for <br/><span class="text-gradient">elite talent.</span></h1>
          <p class="visual-subtitle">Join the top 1% of candidates using AI-driven battle modes to sharpen their technical edge and land high-stakes roles.</p>
          
          <div class="testimonials">
            <div class="avatar-list">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80" alt="Avatar"/>
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80" alt="Avatar"/>
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80" alt="Avatar"/>
            </div>
            <span class="testimonial-text">Trusted by 5,000+ top candidates</span>
          </div>
        </div>

        <div class="copyright-bottom">
          &copy; 2026 HireMe AI Systems
        </div>

        <!-- Custom Cybernetic CSS Graphic Background -->
        <div class="network-bg">
          <div class="grid-layer"></div>
          <div class="glow-orb red-orb"></div>
          <div class="glow-orb blue-orb"></div>
        </div>
      </div>

      <!-- Right side: Glassmorphism Login Card -->
      <div class="auth-side">
        <div class="auth-card glass-panel">
          <h2 class="auth-header">Welcome Back</h2>
          <p class="auth-subheader">Enter your credentials to access your command center.</p>

          <div class="oauth-buttons">
            <button class="btn-oauth" (click)="socialLogin('Google')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.72 0 3.29.63 4.51 1.665l2.42-2.42C17.395 1.76 14.99 1 12.24 1c-5.52 0-10 4.48-10 10s4.48 10 10 10c5.78 0 9.61-4.06 9.61-9.78 0-.66-.06-1.3-.17-1.935H12.24z"/>
              </svg>
              Google
            </button>
            <button class="btn-oauth" (click)="socialLogin('GitHub')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
              GitHub
            </button>
          </div>

          <div class="divider">
            <span>OR CONTINUE WITH EMAIL</span>
          </div>

          <form (submit)="onSubmit()" class="auth-form">
            <div class="form-group">
              <label class="form-label">WORK EMAIL</label>
              <div class="input-wrapper">
                <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <input type="email" name="email" [(ngModel)]="email" class="form-input" placeholder="name@company.com" required/>
              </div>
            </div>

            <div class="form-group">
              <div class="form-label-row">
                <label class="form-label">PASSWORD</label>
                <a href="#" class="forgot-link">FORGOT?</a>
              </div>
              <div class="input-wrapper">
                <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input type="password" name="password" [(ngModel)]="password" class="form-input" placeholder="••••••••" required/>
              </div>
            </div>

            <div class="remember-row">
              <label class="checkbox-container">
                <input type="checkbox" [(ngModel)]="rememberMe" name="remember"/>
                <span class="checkmark"></span>
                Remember device for 30 days
              </label>
            </div>

            <button type="submit" class="btn-primary w-full text-center">Log In</button>
          </form>

          <div class="auth-footer">
            Don't have an account? <a routerLink="/register" class="auth-link">Start your trial</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .split-layout {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      min-height: 100vh;
      background: var(--bg-darker);
    }

    /* Left Side */
    .visual-side {
      padding: 60px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
      border-right: 1px solid var(--border-color);
      text-align: left;
    }

    .logo-top {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.25rem;
      font-weight: 700;
      position: relative;
      z-index: 10;
    }

    .logo-icon {
      color: var(--primary);
      filter: drop-shadow(0 0 8px var(--primary));
    }

    .visual-content {
      position: relative;
      z-index: 10;
      max-width: 540px;
      margin-top: -60px;
    }

    .visual-title {
      font-size: 3.5rem;
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.03em;
      margin-bottom: 24px;
    }

    .visual-subtitle {
      font-size: 1.1rem;
      color: var(--text-secondary);
      margin-bottom: 40px;
      line-height: 1.6;
    }

    .testimonials {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .avatar-list {
      display: flex;
    }

    .avatar-list img {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 2px solid var(--bg-darker);
      margin-left: -10px;
    }

    .avatar-list img:first-child {
      margin-left: 0;
    }

    .testimonial-text {
      font-size: 0.9rem;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .copyright-bottom {
      font-size: 0.85rem;
      color: var(--text-muted);
      position: relative;
      z-index: 10;
    }

    /* Network cybernetic background graphic */
    .network-bg {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      z-index: 1;
    }

    .grid-layer {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background-image: 
        radial-gradient(var(--border-color) 1px, transparent 1px),
        linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px);
      background-size: 20px 20px, 40px 40px;
      opacity: 0.4;
    }

    .glow-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.15;
    }

    .red-orb {
      top: 20%; right: 0; width: 300px; height: 300px;
      background: var(--accent-pink);
    }

    .blue-orb {
      bottom: 10%; left: 10%; width: 400px; height: 400px;
      background: var(--primary);
    }

    /* Right Side */
    .auth-side {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px;
      position: relative;
    }

    .auth-card {
      width: 100%;
      max-width: 460px;
      padding: 48px;
    }

    .auth-header {
      font-size: 2rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin-bottom: 8px;
      text-align: left;
    }

    .auth-subheader {
      font-size: 0.95rem;
      color: var(--text-secondary);
      margin-bottom: 32px;
      text-align: left;
    }

    .oauth-buttons {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 24px;
    }

    .btn-oauth {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      color: white;
      padding: 12px;
      border-radius: 8px;
      font-family: var(--font-sans);
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.3s ease;
    }

    .btn-oauth:hover {
      background: rgba(255, 255, 255, 0.06);
      border-color: var(--border-hover);
    }

    .divider {
      display: flex;
      align-items: center;
      text-align: center;
      margin: 24px 0;
      color: var(--text-muted);
      font-size: 0.75rem;
      font-family: var(--font-mono);
      letter-spacing: 0.05em;
    }

    .divider::before, .divider::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid var(--border-color);
    }

    .divider::before { margin-right: 12px; }
    .divider::after { margin-left: 12px; }

    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input-icon {
      position: absolute;
      left: 16px;
      color: var(--text-muted);
      pointer-events: none;
    }

    .form-input {
      padding-left: 48px;
      width: 100%;
    }

    .form-label-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .forgot-link {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--text-muted);
      text-decoration: none;
      letter-spacing: 0.05em;
      transition: color 0.2s ease;
    }

    .forgot-link:hover {
      color: var(--primary);
    }

    .remember-row {
      margin-bottom: 24px;
      display: flex;
      justify-content: flex-start;
    }

    /* Custom Checkbox */
    .checkbox-container {
      display: flex;
      align-items: center;
      position: relative;
      padding-left: 28px;
      cursor: pointer;
      font-size: 0.9rem;
      color: var(--text-secondary);
      user-select: none;
    }

    .checkbox-container input {
      position: absolute;
      opacity: 0;
      cursor: pointer;
      height: 0; width: 0;
    }

    .checkmark {
      position: absolute;
      top: 2px;
      left: 0;
      height: 18px;
      width: 18px;
      background-color: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      border-radius: 4px;
      transition: all 0.2s ease;
    }

    .checkbox-container:hover input ~ .checkmark {
      border-color: var(--border-hover);
    }

    .checkbox-container input:checked ~ .checkmark {
      background-color: var(--primary);
      border-color: var(--primary);
      box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
    }

    .checkmark:after {
      content: "";
      position: absolute;
      display: none;
    }

    .checkbox-container input:checked ~ .checkmark:after {
      display: block;
    }

    .checkbox-container .checkmark:after {
      left: 6px;
      top: 2px;
      width: 4px;
      height: 8px;
      border: solid white;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
    }

    .auth-footer {
      margin-top: 28px;
      font-size: 0.9rem;
      color: var(--text-secondary);
    }

    .auth-link {
      color: var(--primary);
      text-decoration: none;
      font-weight: 600;
      transition: text-shadow 0.2s ease;
    }

    .auth-link:hover {
      text-shadow: 0 0 8px var(--primary-glow);
    }

    @media (max-width: 900px) {
      .split-layout {
        grid-template-columns: 1fr;
      }
      .visual-side {
        display: none;
      }
      .auth-side {
        padding: 20px;
      }
      .auth-card {
        padding: 32px 20px;
      }
    }
  `]
})
export class LoginPage implements OnInit {
  public email = '';
  public password = '';
  public rememberMe = true;

  constructor(private mockService: MockDataService, private router: Router) {}

  public ngOnInit() {
    this.mockService.currentUser.subscribe(user => {
      if (user) {
        this.router.navigate(['/dashboard/candidate']);
      }
    });
  }

  public onSubmit() {
    if (this.email && this.password) {
      this.mockService.login(this.email, this.password);
    }
  }

  public socialLogin(platform: string) {
    window.location.href = this.mockService.getOAuth2LoginUrl(platform);
  }
}
