import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MockDataService, UserProfile } from '../../services/mock-data.service';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="dashboard-shell">
      <!-- Left Sidebar Container -->
      <aside class="sidebar-wrapper glass-panel">
        <div class="logo-area">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="logo-icon">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span class="logo-text">Hire<span class="text-gradient font-bold">Me</span></span>
        </div>
        <span class="logo-subtitle">AI INTELLIGENCE SUITE</span>

        <!-- Primary Navigation Links -->
        <nav class="sidebar-nav">
          <a routerLink="/dashboard/candidate" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="9"/>
              <rect x="14" y="3" width="7" height="5"/>
              <rect x="14" y="12" width="7" height="9"/>
              <rect x="3" y="16" width="7" height="5"/>
            </svg>
            Dashboard
          </a>

          <a routerLink="/dashboard/battle-mode" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2"/>
              <polyline points="2 17 12 22 22 17"/>
              <polyline points="2 12 12 17 22 12"/>
            </svg>
            Battle Mode
          </a>

          <a routerLink="/dashboard/ai-coach" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="12" r="6"/>
              <circle cx="12" cy="12" r="2"/>
            </svg>
            AI Coach
          </a>

          <a routerLink="/dashboard/live-interview" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="2" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            Interviews
          </a>

          <a routerLink="/dashboard/messages" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Messages
          </a>

          <a routerLink="/dashboard/settings" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            Settings
          </a>
        </nav>

        <!-- Secondary Bottom Links & Profile -->
        <div class="sidebar-footer">
          <!-- Profile Badge -->
          <a routerLink="/dashboard/profile" class="profile-card glass-panel" *ngIf="user">
            <img [src]="user.avatarUrl" alt="Avatar" class="profile-img"/>
            <div class="profile-info">
              <span class="p-name">{{ user.fullName }}</span>
              <span class="p-rank font-gradient">TOP 1% CANDIDATE</span>
            </div>
          </a>

          <a href="#" class="nav-item bottom-nav">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            Help
          </a>

          <button (click)="logout()" class="nav-item bottom-nav logout-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            Logout
          </button>
        </div>
      </aside>

      <!-- Main Router Content Panel -->
      <main class="content-panel">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-shell {
      display: grid;
      grid-template-columns: var(--sidebar-width) 1fr;
      min-height: 100vh;
      background: var(--bg-darker);
    }

    /* Sidebar Styles */
    .sidebar-wrapper {
      height: calc(100vh - 40px);
      margin: 20px;
      padding: 30px 20px;
      display: flex;
      flex-direction: column;
      text-align: left;
      border-radius: 20px;
      position: sticky;
      top: 20px;
    }

    .logo-area {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.3rem;
      font-weight: 700;
      color: white;
    }

    .logo-icon {
      color: var(--primary);
      filter: drop-shadow(0 0 6px var(--primary));
    }

    .logo-subtitle {
      font-size: 0.65rem;
      color: var(--text-muted);
      font-family: var(--font-mono);
      letter-spacing: 0.1em;
      margin-top: 4px;
      margin-bottom: 40px;
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--text-secondary);
      padding: 12px 16px;
      border-radius: 10px;
      text-decoration: none;
      font-size: 0.95rem;
      font-weight: 500;
      transition: all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1);
    }

    .nav-item:hover {
      color: white;
      background: rgba(255, 255, 255, 0.03);
    }

    .nav-item.active {
      color: white;
      background: rgba(139, 92, 246, 0.08);
      border: 1px solid rgba(139, 92, 246, 0.15);
      box-shadow: 0 0 15px rgba(139, 92, 246, 0.08);
    }

    .nav-icon {
      color: var(--text-muted);
      transition: color 0.2s ease;
    }

    .nav-item.active .nav-icon, .nav-item:hover .nav-icon {
      color: white;
    }

    .sidebar-footer {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border-top: 1px solid var(--border-color);
      padding-top: 20px;
    }

    .profile-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 12px;
      text-decoration: none;
      color: white;
      margin-bottom: 12px;
    }

    .profile-card:hover {
      background: rgba(255, 255, 255, 0.02);
    }

    .profile-img {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
    }

    .profile-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .p-name {
      font-size: 0.85rem;
      font-weight: 600;
    }

    .p-rank {
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.05em;
    }

    .bottom-nav {
      padding: 10px 16px;
      font-size: 0.85rem;
    }

    .logout-btn {
      background: none;
      border: none;
      width: 100%;
      cursor: pointer;
      font-family: var(--font-sans);
    }

    .logout-btn:hover {
      color: #ef4444;
    }

    /* Content Area */
    .content-panel {
      padding: 20px 40px 40px 20px;
      overflow-y: auto;
      height: 100vh;
    }

    @media (max-width: 1024px) {
      .dashboard-shell {
        grid-template-columns: 1fr;
      }
      .sidebar-wrapper {
        display: none; /* Mobile layout would benefit from responsive navigation */
      }
      .content-panel {
        padding: 20px;
      }
    }
  `]
})
export class DashboardLayout implements OnInit {
  public user: UserProfile | null = null;

  constructor(private mockService: MockDataService, private router: Router) {}

  public ngOnInit() {
    this.mockService.currentUser.subscribe(u => {
      this.user = u;
    });
  }

  public logout() {
    this.mockService.logout();
    this.router.navigate(['/']);
  }
}
