import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-register',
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

      <!-- Right side: Glassmorphism Register Card -->
      <div class="auth-side">
        <div class="auth-card glass-panel">
          <h2 class="auth-header">Start Your Trial</h2>
          <p class="auth-subheader">Access AI simulation tools and recruiter matchmaking pools.</p>

          <form (submit)="onSubmit()" class="auth-form">
            <div class="form-group">
              <label class="form-label">FULL NAME</label>
              <div class="input-wrapper">
                <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <input type="text" name="name" [(ngModel)]="fullName" class="form-input" placeholder="Alex Chen" required/>
              </div>
            </div>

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
              <label class="form-label">PASSWORD</label>
              <div class="input-wrapper">
                <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input type="password" name="password" [(ngModel)]="password" class="form-input" placeholder="••••••••" required/>
              </div>
            </div>

            <button type="submit" class="btn-primary w-full text-center" style="margin-top: 10px;">Create Account</button>
          </form>

          <div class="auth-footer">
            Already have an account? <a routerLink="/login" class="auth-link">Log In</a>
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

    /* Network background */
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
export class RegisterPage implements OnInit {
  public fullName = '';
  public email = '';
  public password = '';

  constructor(private mockService: MockDataService, private router: Router) {}

  public ngOnInit() {
    this.mockService.currentUser.subscribe(user => {
      if (user) {
        this.router.navigate(['/onboarding']);
      }
    });
  }

  public onSubmit() {
    if (this.email && this.fullName && this.password) {
      this.mockService.register(this.fullName, this.email, 'candidate', this.password);
    }
  }
}
