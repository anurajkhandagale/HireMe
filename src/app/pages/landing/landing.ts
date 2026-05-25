import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="radial-blur-bg">
      <div class="radial-blur-1"></div>
      <div class="radial-blur-2"></div>
    </div>

    <!-- Header / Navbar -->
    <header class="navbar-container glass-panel">
      <div class="nav-logo">
        <svg class="logo-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
        <span class="logo-text">Hire<span class="text-gradient font-bold">Me</span></span>
      </div>
      <nav class="nav-links">
        <a href="#features" class="nav-link">Solutions</a>
        <a href="#talent" class="nav-link">Talent</a>
        <a href="#pricing" class="nav-link">Pricing</a>
      </nav>
      <div class="nav-actions">
        <a routerLink="/login" class="btn-secondary" style="padding: 8px 16px; font-size: 0.85rem;">Login</a>
        <a routerLink="/onboarding" class="btn-primary" style="padding: 8px 16px; font-size: 0.85rem;">Get Started</a>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="badge-container">
          <span class="hero-badge">Next-Gen AI Interview Simulator</span>
        </div>
        <h1 class="hero-title">
          Get Interview Ready with <br/>
          <span class="text-gradient">AI Precision</span>
        </h1>
        <p class="hero-subtitle">
          Master the art of elite technical loops. Our simulated coaching suites replicate live FAANG rooms, providing real-time cognitive feedback to land your top 1% role.
        </p>
        <div class="hero-buttons">
          <a routerLink="/onboarding" class="btn-primary">Start Training Free</a>
          <a href="#features" class="btn-secondary">View Showcase</a>
        </div>
        
        <div class="trusted-avatars">
          <div class="avatar-group">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80" alt="Dev"/>
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80" alt="Dev"/>
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80" alt="Dev"/>
          </div>
          <span class="trusted-text">Trusted by 20,000+ top candidate minds</span>
        </div>
      </div>

      <!-- Dashboard Preview Card (Ref. Image 5 style) -->
      <div class="dashboard-preview-wrapper glass-panel">
        <div class="dashboard-preview-header">
          <div class="preview-dots">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
          </div>
          <div class="preview-title">HireMe AI Suite - Sandbox Engine</div>
          <div class="preview-badge">LIVE_SANDBOX_ACTIVE</div>
        </div>
        <div class="dashboard-preview-content">
          <div class="preview-sidebar">
            <div class="preview-item active">AI Coach</div>
            <div class="preview-item">Battle Arena</div>
            <div class="preview-item">Interview Lab</div>
          </div>
          <div class="preview-main">
            <div class="preview-metrics">
              <div class="metric-box">
                <span class="m-label">Readiness Index</span>
                <span class="m-val text-gradient">94%</span>
              </div>
              <div class="metric-box">
                <span class="m-label">Stress Level</span>
                <span class="m-val" style="color: var(--accent-pink)">Optimal</span>
              </div>
            </div>
            <div class="preview-code">
              <div class="code-line"><span class="c-keyword">async function</span> <span class="c-func">evaluateStress</span>(biometrics) &#123;</div>
              <div class="code-line indent-1"><span class="c-keyword">const</span> cortisol = biometrics.cortisolIndex;</div>
              <div class="code-line indent-1"><span class="c-keyword">if</span> (cortisol > <span class="c-num">85</span>) <span class="c-keyword">return</span> <span class="c-string">"HIGH_STRESS_SPIKE"</span>;</div>
              <div class="code-line indent-1"><span class="c-keyword">return</span> <span class="c-string">"COGNITIVE_OPTIMAL"</span>;</div>
              <div class="code-line">&#125;</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="features-section">
      <div class="section-header">
        <span class="section-subtitle">Platform Engine</span>
        <h2>Engineered for the Top 1%</h2>
        <p class="section-desc">The analytical suites you need to outperform your competition.</p>
      </div>

      <div class="features-grid">
        <div class="feature-card glass-panel glass-panel-glow">
          <div class="feature-icon bg-primary-glow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
              <polygon points="12 2 2 7 10 12 20 7 12 2"/>
              <polyline points="2 17 12 22 22 17"/>
              <polyline points="2 12 12 17 22 12"/>
            </svg>
          </div>
          <h3>Adaptive AI Coaching</h3>
          <p>Our models adapt to your verbal patterns and target role profiles, generating simulated questions customized to company cultures.</p>
        </div>

        <div class="feature-card glass-panel glass-panel-glow">
          <div class="feature-icon bg-secondary-glow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2">
              <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/>
              <line x1="7" y1="2" x2="7" y2="22"/>
              <line x1="17" y1="2" x2="17" y2="22"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
            </svg>
          </div>
          <h3>Real-time Video Analysis</h3>
          <p>Analyze micro-expressions, posture, and optical alignment to measure engagement, confidence, and stress response metrics.</p>
        </div>

        <div class="feature-card glass-panel glass-panel-glow">
          <div class="feature-icon bg-pink-glow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2">
              <path d="M18 20V10M12 20V4M6 20v-6"/>
            </svg>
          </div>
          <h3>Skill Gap Mapping</h3>
          <p>Gain automated breakdowns of code efficiency, memory footprint, and architectural structure to identify target growth vectors.</p>
        </div>

        <div class="feature-card glass-panel glass-panel-glow">
          <div class="feature-icon bg-teal-glow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            </svg>
          </div>
          <h3>Recruiter Matchmaking</h3>
          <p>Benchmark directly against corporate requirements. Showcase verified sandbox ratings to matching elite talent acquisition leads.</p>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section id="pricing" class="pricing-section">
      <div class="section-header">
        <span class="section-subtitle">Membership</span>
        <h2>Transparent Investments</h2>
        <p class="section-desc">Choose a tier to accelerate your career vector.</p>
      </div>

      <div class="pricing-grid">
        <!-- Tier 1 -->
        <div class="price-card glass-panel">
          <div class="card-tier">Candidate Free</div>
          <div class="card-price">$0</div>
          <p class="tier-desc">Basic suite access for sandbox coding and entry mock evaluations.</p>
          <ul class="tier-features">
            <li>3 AI Mock Sessions / mo</li>
            <li>Basic Code evaluation</li>
            <li>Leaderboard matches</li>
          </ul>
          <a routerLink="/onboarding" class="btn-secondary w-full text-center mt-auto">Start Training</a>
        </div>

        <!-- Tier 2 (Highlighted) -->
        <div class="price-card glass-panel highlighted-card">
          <div class="card-tier text-gradient">Elite Professional</div>
          <div class="card-price">$29 <span class="period">/ mo</span></div>
          <p class="tier-desc">Unlimited evaluation engine access, video stress charts, and direct recruiter visibility.</p>
          <ul class="tier-features">
            <li>Unlimited AI Mock Sessions</li>
            <li>Real-time Biometric Analysis</li>
            <li>Deep Code Sandbox Compile</li>
            <li>Priority Recruiter Matches</li>
          </ul>
          <a routerLink="/onboarding" class="btn-primary w-full text-center mt-auto">Upgrade to Elite</a>
        </div>

        <!-- Tier 3 -->
        <div class="price-card glass-panel">
          <div class="card-tier">Enterprise Suite</div>
          <div class="card-price">Custom</div>
          <p class="tier-desc">Custom interview templates, recruiter dashboards, and volume pricing.</p>
          <ul class="tier-features">
            <li>Custom Talent Search filters</li>
            <li>Dedicated Enterprise Support</li>
            <li>Integrated Coding Editor</li>
          </ul>
          <a href="mailto:sales@hireme.ai" class="btn-secondary w-full text-center mt-auto">Contact Sales</a>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="faq-section">
      <div class="section-header">
        <h2>Frequently Asked Questions</h2>
      </div>

      <div class="faq-accordion">
        <div class="faq-item glass-panel" (click)="toggleFaq(0)">
          <div class="faq-question">
            <span>How does the biometric analysis work?</span>
            <span class="faq-arrow" [class.open]="openFaq() === 0">▼</span>
          </div>
          <div class="faq-answer" [class.show]="openFaq() === 0">
            <p>We analyze optical coordinates and micro-facial movements directly in the browser utilizing standard hardware, establishing a real-time cortisol response index mapped against critical questions.</p>
          </div>
        </div>

        <div class="faq-item glass-panel" (click)="toggleFaq(1)">
          <div class="faq-question">
            <span>Is my video recording private?</span>
            <span class="faq-arrow" [class.open]="openFaq() === 1">▼</span>
          </div>
          <div class="faq-answer" [class.show]="openFaq() === 1">
            <p>Yes. All video rendering is performed client-side and is never uploaded or saved to remote databases unless you explicitly select to share a session clip with recruiters.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer-container">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="nav-logo">
            <span class="logo-text">Hire<span class="text-gradient font-bold">Me</span></span>
          </div>
          <p>The cognitive core for elite tech talent.</p>
        </div>
        <div class="footer-links-grid">
          <div>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div>
            <h4>Legal</h4>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 HireMe AI Systems. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .navbar-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 32px;
      margin: 20px auto;
      max-width: 1200px;
      width: calc(100% - 40px);
      position: sticky;
      top: 20px;
      z-index: 100;
    }

    .nav-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: -0.02em;
    }

    .logo-icon {
      color: var(--primary);
      filter: drop-shadow(0 0 8px var(--primary));
    }

    .nav-links {
      display: flex;
      gap: 32px;
    }

    .nav-link {
      color: var(--text-secondary);
      text-decoration: none;
      font-weight: 500;
      font-size: 0.95rem;
      transition: color 0.3s ease;
    }

    .nav-link:hover {
      color: white;
    }

    .nav-actions {
      display: flex;
      gap: 12px;
    }

    /* Hero Section */
    .hero-section {
      max-width: 1200px;
      margin: 80px auto;
      padding: 0 20px;
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      align-items: center;
      gap: 60px;
    }

    .hero-content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: left;
    }

    .badge-container {
      margin-bottom: 20px;
    }

    .hero-badge {
      background: rgba(139, 92, 246, 0.1);
      border: 1px solid var(--border-glow);
      color: #a78bfa;
      padding: 6px 14px;
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    .hero-title {
      font-size: 4rem;
      line-height: 1.1;
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 24px;
    }

    .hero-subtitle {
      font-size: 1.15rem;
      color: var(--text-secondary);
      margin-bottom: 32px;
      max-width: 500px;
    }

    .hero-buttons {
      display: flex;
      gap: 16px;
      margin-bottom: 40px;
    }

    .trusted-avatars {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .avatar-group {
      display: flex;
    }

    .avatar-group img {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 2px solid var(--bg-darker);
      margin-left: -8px;
    }

    .avatar-group img:first-child {
      margin-left: 0;
    }

    .trusted-text {
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    /* Dashboard Preview Card */
    .dashboard-preview-wrapper {
      width: 100%;
      overflow: hidden;
      border-radius: 20px;
      height: 380px;
      display: flex;
      flex-direction: column;
    }

    .dashboard-preview-header {
      background: rgba(0, 0, 0, 0.4);
      padding: 14px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-color);
    }

    .preview-dots {
      display: flex;
      gap: 6px;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }

    .dot.red { background: #ef4444; }
    .dot.yellow { background: #f59e0b; }
    .dot.green { background: #10b981; }

    .preview-title {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    .preview-badge {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.2);
      color: #34d399;
      padding: 2px 8px;
      border-radius: 4px;
    }

    .dashboard-preview-content {
      flex: 1;
      display: grid;
      grid-template-columns: 140px 1fr;
      background: rgba(0, 0, 0, 0.2);
    }

    .preview-sidebar {
      border-right: 1px solid var(--border-color);
      padding: 20px 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .preview-item {
      font-size: 0.8rem;
      color: var(--text-muted);
      padding: 8px 12px;
      border-radius: 6px;
      cursor: pointer;
    }

    .preview-item.active {
      color: white;
      background: var(--bg-hover);
    }

    .preview-main {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      text-align: left;
    }

    .preview-metrics {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .metric-box {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      padding: 14px;
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .m-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .m-val {
      font-size: 1.5rem;
      font-weight: 700;
    }

    .preview-code {
      background: rgba(0, 0, 0, 0.3);
      padding: 16px;
      border-radius: 8px;
      border: 1px solid var(--border-color);
      font-family: var(--font-mono);
      font-size: 0.8rem;
      color: #94a3b8;
    }

    .code-line { margin-bottom: 4px; }
    .indent-1 { padding-left: 20px; }
    .c-keyword { color: #f472b6; }
    .c-func { color: #60a5fa; }
    .c-num { color: #fb923c; }
    .c-string { color: #34d399; }

    /* Features Section */
    .features-section {
      max-width: 1200px;
      margin: 120px auto;
      padding: 0 20px;
    }

    .section-header {
      text-align: center;
      margin-bottom: 60px;
    }

    .section-subtitle {
      color: var(--primary);
      text-transform: uppercase;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      margin-bottom: 8px;
      display: block;
    }

    .features-section h2, .pricing-section h2 {
      font-size: 2.5rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      margin-bottom: 12px;
    }

    .section-desc {
      color: var(--text-secondary);
      font-size: 1.1rem;
      max-width: 500px;
      margin: 0 auto;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 24px;
    }

    .feature-card {
      padding: 32px;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .feature-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(255,255,255,0.05);
    }

    .bg-primary-glow { background: rgba(59, 130, 246, 0.1); }
    .bg-secondary-glow { background: rgba(139, 92, 246, 0.1); }
    .bg-pink-glow { background: rgba(236, 72, 153, 0.1); }
    .bg-teal-glow { background: rgba(6, 182, 212, 0.1); }

    .feature-card h3 {
      font-size: 1.25rem;
      font-weight: 600;
      color: white;
    }

    .feature-card p {
      color: var(--text-secondary);
      font-size: 0.9rem;
      line-height: 1.6;
    }

    /* Pricing Section */
    .pricing-section {
      max-width: 1200px;
      margin: 120px auto;
      padding: 0 20px;
    }

    .pricing-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
    }

    .price-card {
      padding: 40px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: left;
      position: relative;
    }

    .highlighted-card {
      border-color: var(--border-glow);
      box-shadow: 0 0 30px rgba(139, 92, 246, 0.15);
      background: linear-gradient(180deg, rgba(139, 92, 246, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
    }

    .card-tier {
      font-size: 1rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 12px;
    }

    .card-price {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      color: white;
    }

    .card-price .period {
      font-size: 1rem;
      color: var(--text-secondary);
      font-weight: 400;
    }

    .tier-desc {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-bottom: 32px;
    }

    .tier-features {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 40px;
    }

    .tier-features li {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.9rem;
      color: var(--text-secondary);
    }

    .tier-features li::before {
      content: '✓';
      color: var(--accent-teal);
      font-weight: 700;
    }

    /* FAQ Section */
    .faq-section {
      max-width: 800px;
      margin: 120px auto;
      padding: 0 20px;
    }

    .faq-accordion {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .faq-item {
      padding: 20px;
      cursor: pointer;
      overflow: hidden;
    }

    .faq-question {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 600;
      font-size: 1rem;
    }

    .faq-arrow {
      font-size: 0.75rem;
      transition: transform 0.3s ease;
      color: var(--text-muted);
    }

    .faq-arrow.open {
      transform: rotate(180deg);
    }

    .faq-answer {
      max-height: 0;
      opacity: 0;
      transition: all 0.3s ease;
    }

    .faq-answer.show {
      max-height: 200px;
      opacity: 1;
      margin-top: 16px;
    }

    .faq-answer p {
      color: var(--text-secondary);
      font-size: 0.9rem;
      line-height: 1.6;
    }

    /* Footer */
    .footer-container {
      border-top: 1px solid var(--border-color);
      max-width: 1200px;
      margin: 80px auto 20px auto;
      padding: 60px 20px 20px 20px;
    }

    .footer-top {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 40px;
      margin-bottom: 40px;
    }

    .footer-brand {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }

    .footer-brand p {
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    .footer-links-grid {
      display: flex;
      gap: 80px;
      text-align: left;
    }

    .footer-links-grid h4 {
      font-size: 0.85rem;
      color: var(--text-primary);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 16px;
    }

    .footer-links-grid a {
      display: block;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.9rem;
      margin-bottom: 10px;
      transition: color 0.2s ease;
    }

    .footer-links-grid a:hover {
      color: white;
    }

    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.03);
      padding-top: 20px;
      font-size: 0.8rem;
      color: var(--text-muted);
      display: flex;
      justify-content: center;
    }

    @media (max-width: 1024px) {
      .hero-section {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 40px;
      }
      .hero-content {
        align-items: center;
      }
      .hero-title {
        font-size: 3rem;
      }
      .navbar-container {
        padding: 12px 20px;
      }
      .footer-links-grid {
        gap: 40px;
      }
    }
  `]
})
export class LandingPage {
  public openFaq = signal<number | null>(null);

  public toggleFaq(index: number) {
    if (this.openFaq() === index) {
      this.openFaq.set(null);
    } else {
      this.openFaq.set(index);
    }
  }
}
