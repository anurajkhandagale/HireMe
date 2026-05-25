import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService, UserProfile } from '../../../services/mock-data.service';

interface InterviewSession {
  id: string;
  candidateName: string;
  role: string;
  timeSlot: string;
  status: 'pending' | 'completed' | 'canceled';
  matchScore: number;
}

@Component({
  selector: 'app-expert-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="expert-container">
      <!-- Welcome Header -->
      <div class="dashboard-header animate-fade-in">
        <div>
          <h1 class="welcome-text">Expert Panel</h1>
          <p class="subtitle-text">Calibrate and review elite talent with real-time biometric insight.</p>
        </div>
        <div class="earnings-badge glass-panel">
          <span class="badge-lbl">MONTHLY EARNINGS</span>
          <span class="badge-val text-gradient font-bold">$4,850.00</span>
        </div>
      </div>

      <!-- Quick Metrics Grid -->
      <div class="metrics-grid">
        <div class="metric-card glass-panel glass-panel-glow">
          <div class="m-icon-wrapper purple">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div class="m-info">
            <span class="m-lbl">Interviews Completed</span>
            <span class="m-val">34</span>
            <span class="m-trend positive">+4 this week</span>
          </div>
        </div>

        <div class="metric-card glass-panel glass-panel-glow">
          <div class="m-icon-wrapper blue">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div class="m-info">
            <span class="m-lbl">Hours Coached</span>
            <span class="m-val">52.5h</span>
            <span class="m-trend positive">98% attendance</span>
          </div>
        </div>

        <div class="metric-card glass-panel glass-panel-glow">
          <div class="m-icon-wrapper teal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          </div>
          <div class="m-info">
            <span class="m-lbl">Average Rating</span>
            <span class="m-val">4.92 / 5.0</span>
            <span class="m-trend positive">Top 5% coach</span>
          </div>
        </div>

        <div class="metric-card glass-panel glass-panel-glow">
          <div class="m-icon-wrapper pink">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div class="m-info">
            <span class="m-lbl">Pending Invites</span>
            <span class="m-val">3 Slots</span>
            <span class="m-trend warning">Action required</span>
          </div>
        </div>
      </div>

      <!-- Main Columns -->
      <div class="main-sections">
        <!-- Interactive Interview Slots & Queue -->
        <div class="left-section">
          <div class="glass-panel section-card">
            <div class="card-header">
              <h3 class="section-title">Upcoming Interview Queue</h3>
              <span class="pill-count">3 Sessions Scheduled</span>
            </div>
            
            <div class="session-list">
              <div class="session-item glass-panel" *ngFor="let session of sessions">
                <div class="session-main">
                  <div class="candidate-avatar">
                    <span>{{ session.candidateName.charAt(0) }}</span>
                  </div>
                  <div class="session-details">
                    <span class="candidate-name">{{ session.candidateName }}</span>
                    <span class="candidate-role">{{ session.role }}</span>
                  </div>
                </div>
                
                <div class="session-info">
                  <div class="time-group">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span>{{ session.timeSlot }}</span>
                  </div>
                  <div class="score-indicator">
                    <span class="score-lbl">AI Pre-Match:</span>
                    <span class="score-val" [class.high]="session.matchScore >= 90" [class.med]="session.matchScore < 90">{{ session.matchScore }}%</span>
                  </div>
                </div>

                <div class="session-actions">
                  <button class="btn-launch" (click)="launchSession(session.id)">
                    START INTERVIEW
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Developer Feedback list -->
          <div class="glass-panel section-card" style="margin-top: 24px;">
            <h3 class="section-title" style="margin-bottom: 16px;">Candidate Testimonials & Reviews</h3>
            <div class="feedback-list">
              <div class="feedback-item" *ngFor="let review of reviews">
                <div class="review-header">
                  <div class="stars">
                    <svg *ngFor="let s of [1,2,3,4,5]" width="12" height="12" viewBox="0 0 24 24" fill="var(--primary)" stroke="none">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  </div>
                  <span class="review-date">{{ review.date }}</span>
                </div>
                <p class="review-comment">"{{ review.comment }}"</p>
                <span class="review-author">- {{ review.author }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side: Interactive Calendar & Availability -->
        <div class="right-section">
          <div class="glass-panel section-card">
            <h3 class="section-title" style="margin-bottom: 16px;">Availability & Calendar</h3>
            <div class="calendar-wrapper">
              <div class="calendar-header">
                <span class="month-name">May 2026</span>
                <div class="cal-nav">
                  <button class="cal-nav-btn">&lt;</button>
                  <button class="cal-nav-btn">&gt;</button>
                </div>
              </div>
              
              <div class="calendar-grid">
                <!-- Day Labels -->
                <span class="day-label" *ngFor="let day of ['S', 'M', 'T', 'W', 'T', 'F', 'S']">{{ day }}</span>
                
                <!-- Calendar Slots -->
                <button 
                  class="cal-day" 
                  *ngFor="let date of calendarDates" 
                  [class.active]="selectedDate === date.day"
                  [class.has-event]="date.hasEvent"
                  [class.disabled]="date.disabled"
                  (click)="selectDate(date.day, date.disabled)"
                >
                  {{ date.day }}
                  <span class="dot-event" *ngIf="date.hasEvent"></span>
                </button>
              </div>
            </div>

            <!-- Slots details for selected day -->
            <div class="slots-detail">
              <span class="slots-lbl">Selected Date: May {{ selectedDate }}, 2026</span>
              <div class="slots-list">
                <div class="slot-item" *ngFor="let slot of activeSlots">
                  <span class="slot-time">{{ slot.time }}</span>
                  <span class="slot-status" [class.booked]="slot.booked">{{ slot.booked ? 'Booked: ' + slot.candidate : 'Open Slot' }}</span>
                </div>
              </div>
              
              <button class="btn-primary" style="width: 100%; margin-top: 16px; justify-content: center;" (click)="addTimeSlot()">
                + ADD OPEN SLOT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .expert-container {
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

    .earnings-badge {
      display: flex;
      flex-direction: column;
      padding: 10px 20px;
      border-radius: 12px;
    }

    .badge-lbl {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.1em;
    }

    .badge-val {
      font-size: 1.4rem;
    }

    /* Metrics Grid */
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
    }

    .metric-card {
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .m-icon-wrapper {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .m-icon-wrapper.purple {
      color: var(--secondary);
      background: var(--secondary-glow);
      box-shadow: 0 0 15px var(--secondary-glow);
    }

    .m-icon-wrapper.blue {
      color: var(--primary);
      background: var(--primary-glow);
      box-shadow: 0 0 15px var(--primary-glow);
    }

    .m-icon-wrapper.teal {
      color: var(--accent-teal);
      background: rgba(6, 182, 212, 0.1);
      box-shadow: 0 0 15px rgba(6, 182, 212, 0.1);
    }

    .m-icon-wrapper.pink {
      color: var(--accent-pink);
      background: rgba(236, 72, 153, 0.1);
      box-shadow: 0 0 15px rgba(236, 72, 153, 0.1);
    }

    .m-info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
    }

    .m-lbl {
      font-size: 0.8rem;
      color: var(--text-secondary);
    }

    .m-val {
      font-size: 1.5rem;
      font-weight: 700;
      color: white;
    }

    .m-trend {
      font-size: 0.7rem;
      font-weight: 500;
    }

    .m-trend.positive {
      color: var(--accent-green);
    }

    .m-trend.warning {
      color: var(--accent-orange);
    }

    /* Columns Layout */
    .main-sections {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 24px;
      align-items: flex-start;
    }

    .section-card {
      padding: 24px;
      border-radius: 16px;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .section-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: white;
    }

    .pill-count {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border-color);
      padding: 4px 10px;
      border-radius: 99px;
      color: var(--text-secondary);
    }

    /* Sessions Queue */
    .session-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .session-item {
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 12px;
      background: rgba(255,255,255,0.01);
    }

    .session-main {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .candidate-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--gradient-main);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      color: white;
      font-size: 0.95rem;
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.3);
    }

    .session-details {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .candidate-name {
      font-weight: 600;
      font-size: 0.95rem;
      color: white;
    }

    .candidate-role {
      font-size: 0.8rem;
      color: var(--text-secondary);
    }

    .session-info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }

    .time-group {
      display: flex;
      align-items: center;
      font-size: 0.8rem;
      color: var(--text-secondary);
    }

    .score-indicator {
      font-size: 0.75rem;
    }

    .score-lbl {
      color: var(--text-muted);
      margin-right: 4px;
    }

    .score-val {
      font-weight: bold;
    }

    .score-val.high {
      color: var(--accent-green);
    }

    .score-val.med {
      color: var(--accent-teal);
    }

    .btn-launch {
      background: var(--gradient-main);
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: bold;
      cursor: pointer;
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.2);
      transition: all 0.2s ease;
    }

    .btn-launch:hover {
      box-shadow: 0 0 15px rgba(139, 92, 246, 0.4);
      transform: scale(1.03);
    }

    /* Reviews List */
    .feedback-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .feedback-item {
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .feedback-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .review-header {
      display: flex;
      justify-content: space-between;
      width: 100%;
      align-items: center;
      margin-bottom: 4px;
    }

    .stars {
      display: flex;
      gap: 2px;
    }

    .review-date {
      font-size: 0.7rem;
      color: var(--text-muted);
    }

    .review-comment {
      font-size: 0.85rem;
      color: var(--text-secondary);
      line-height: 1.4;
      text-align: left;
      font-style: italic;
    }

    .review-author {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-top: 4px;
    }

    /* Calendar */
    .calendar-wrapper {
      margin-bottom: 20px;
    }

    .calendar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .month-name {
      font-weight: 600;
      color: white;
    }

    .cal-nav {
      display: flex;
      gap: 6px;
    }

    .cal-nav-btn {
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--border-color);
      color: white;
      width: 24px;
      height: 24px;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .cal-nav-btn:hover {
      background: rgba(255,255,255,0.08);
    }

    .calendar-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 6px;
      text-align: center;
    }

    .day-label {
      font-size: 0.7rem;
      font-weight: bold;
      color: var(--text-muted);
      padding: 4px 0;
    }

    .cal-day {
      background: rgba(255,255,255,0.01);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      height: 36px;
      border-radius: 6px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      position: relative;
    }

    .cal-day:hover:not(.disabled) {
      background: rgba(255,255,255,0.05);
      color: white;
    }

    .cal-day.active {
      background: var(--gradient-main);
      color: white;
      border-color: transparent;
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.3);
    }

    .cal-day.disabled {
      color: var(--text-muted);
      opacity: 0.3;
      cursor: not-allowed;
    }

    .dot-event {
      width: 4px;
      height: 4px;
      background: var(--primary);
      border-radius: 50%;
      position: absolute;
      bottom: 4px;
    }

    /* Slots list */
    .slots-detail {
      border-top: 1px solid var(--border-color);
      padding-top: 16px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .slots-lbl {
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-bottom: 12px;
    }

    .slots-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 100%;
    }

    .slot-item {
      display: flex;
      justify-content: space-between;
      padding: 10px 14px;
      border-radius: 8px;
      background: rgba(0,0,0,0.2);
      border: 1px solid var(--border-color);
      font-size: 0.85rem;
    }

    .slot-time {
      font-family: var(--font-mono);
      font-weight: 500;
      color: white;
    }

    .slot-status {
      color: var(--text-muted);
    }

    .slot-status.booked {
      color: var(--accent-teal);
      font-weight: 500;
    }

    @media (max-width: 900px) {
      .main-sections {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ExpertDashboard implements OnInit {
  public selectedDate = 22;
  
  public sessions: InterviewSession[] = [
    { id: '1', candidateName: 'Liam Patterson', role: 'Full Stack Engineer', timeSlot: 'Today, 3:00 PM', status: 'pending', matchScore: 92 },
    { id: '2', candidateName: 'Maya Rodriguez', role: 'Senior React Developer', timeSlot: 'Tomorrow, 10:00 AM', status: 'pending', matchScore: 88 },
    { id: '3', candidateName: 'James Chen', role: 'DevOps & Kubernetes Engineer', timeSlot: 'May 24, 2:00 PM', status: 'pending', matchScore: 95 }
  ];

  public reviews = [
    { date: 'May 20, 2026', comment: 'Extremely thorough session. The coding calibration and live feedback regarding system design parameters was highly informative.', author: 'Sophia V. (Candidate)', rating: 5 },
    { date: 'May 18, 2026', comment: 'Helpful hints during our BFS segment! The expert gave great suggestions for optimization on spatial efficiency.', author: 'Marcus K. (Candidate)', rating: 5 }
  ];

  public calendarDates: { day: number; hasEvent?: boolean; disabled?: boolean }[] = [
    { day: 26, disabled: true }, { day: 27, disabled: true }, { day: 28, disabled: true }, { day: 29, disabled: true }, { day: 30, disabled: true },
    { day: 1, disabled: true }, { day: 2, disabled: true },
    { day: 3 }, { day: 4 }, { day: 5 }, { day: 6 }, { day: 7 }, { day: 8 }, { day: 9 },
    { day: 10 }, { day: 11 }, { day: 12 }, { day: 13 }, { day: 14 }, { day: 15 }, { day: 16 },
    { day: 17 }, { day: 18 }, { day: 19 }, { day: 20 }, { day: 21 }, { day: 22, hasEvent: true }, { day: 23, hasEvent: true },
    { day: 24, hasEvent: true }, { day: 25 }, { day: 26 }, { day: 27 }, { day: 28 }, { day: 29 }, { day: 30 },
    { day: 31 }
  ];

  public allSlots: { [key: number]: { time: string; booked: boolean; candidate?: string }[] } = {
    22: [
      { time: '09:00 AM - 10:00 AM', booked: false },
      { time: '03:00 PM - 04:00 PM', booked: true, candidate: 'Liam Patterson' },
      { time: '05:00 PM - 06:00 PM', booked: false }
    ],
    23: [
      { time: '10:00 AM - 11:00 AM', booked: true, candidate: 'Maya Rodriguez' },
      { time: '01:00 PM - 02:00 PM', booked: false }
    ],
    24: [
      { time: '02:00 PM - 03:00 PM', booked: true, candidate: 'James Chen' }
    ]
  };

  public activeSlots: { time: string; booked: boolean; candidate?: string }[] = [];

  constructor(private mockService: MockDataService) {}

  public ngOnInit() {
    this.updateActiveSlots();
  }

  public selectDate(day: number, disabled?: boolean) {
    if (disabled) return;
    this.selectedDate = day;
    this.updateActiveSlots();
  }

  private updateActiveSlots() {
    this.activeSlots = this.allSlots[this.selectedDate] || [
      { time: '10:00 AM - 11:00 AM', booked: false },
      { time: '02:00 PM - 03:00 PM', booked: false }
    ];
  }

  public launchSession(id: string) {
    // Navigate to interview route
    window.location.hash = '/dashboard/live-interview';
    window.location.reload();
  }

  public addTimeSlot() {
    const time = prompt('Enter slot time (e.g. 04:00 PM - 05:00 PM):', '04:00 PM - 05:00 PM');
    if (time) {
      if (!this.allSlots[this.selectedDate]) {
        this.allSlots[this.selectedDate] = [];
      }
      this.allSlots[this.selectedDate].push({ time, booked: false });
      this.updateActiveSlots();
    }
  }
}
