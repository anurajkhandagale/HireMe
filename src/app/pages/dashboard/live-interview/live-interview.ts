import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription, interval } from 'rxjs';
import { MockDataService, ChatMessage } from '../../../services/mock-data.service';

@Component({
  selector: 'app-live-interview',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="interview-layout">
      <!-- Top Session Header (matching Image 4) -->
      <header class="interview-header">
        <div class="header-logo-group">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="logo-icon">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span class="header-title">HireMe</span>
          <span class="header-divider">|</span>
          <span class="header-sub">Frontend Senior Engineer Interview</span>
          <span class="candidate-tag">CANDIDATE: ALEX CHEN</span>
        </div>
        <div class="header-actions">
          <div class="session-timer">
            <span class="timer-dot"></span>
            <span>{{ timerText }}</span>
          </div>
          <button class="btn-end-session" (click)="endSession()">END SESSION</button>
        </div>
      </header>

      <!-- Main Interactive Columns Grid -->
      <div class="interview-grid">
        
        <!-- Left Side Column: Videos, Insights & Chat -->
        <div class="left-column">
          <!-- Video Blocks (Interviewer & Candidate) -->
          <div class="video-grid">
            <!-- Interviewer Block -->
            <div class="video-tile glass-panel">
              <div class="video-feed-wrapper">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300" alt="Sarah Miller" class="static-avatar"/>
                <div class="video-overlay">
                  <span class="feed-dot"></span>
                  <span class="feed-name">Sarah Miller (You)</span>
                </div>
              </div>
            </div>

            <!-- Candidate Block (With Webcamera capability) -->
            <div class="video-tile glass-panel">
              <div class="video-feed-wrapper">
                <!-- If camera is allowed, render video stream. Otherwise, show avatar fallback -->
                <video #localVideo autoplay playsinline muted class="camera-stream-el" [class.hidden]="!cameraAllowed"></video>
                <div class="static-avatar-wrapper" [class.hidden]="cameraAllowed">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300" alt="Alex Chen" class="static-avatar"/>
                  <div class="calibration-overlay">
                    <div class="calibration-scanline"></div>
                    <span class="cal-text">BIOMETRICS SCANNED</span>
                  </div>
                </div>
                
                <div class="video-overlay">
                  <span class="feed-dot"></span>
                  <span class="feed-name">Alex Chen</span>
                  <button class="btn-camera-toggle" (click)="toggleCamera()" title="Toggle Web Camera">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                      <circle cx="12" cy="13" r="4"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- AI Coach Insights Card -->
          <div class="insights-tile glass-panel">
            <span class="tile-subtitle flex-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.5" style="margin-right: 6px;">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
              AI COACH INSIGHTS
            </span>
            <div class="sentiment-bar-wrapper">
              <div class="sentiment-meta">
                <span>Sentiment Analysis</span>
                <span class="sentiment-val">Highly Confident</span>
              </div>
              <div class="s-bar-container">
                <div class="s-bar-fill" [style.width.%]="90"></div>
              </div>
            </div>
            <p class="insight-text">
              Alex is explaining the Big O complexity of the solution with high accuracy. Mentioning spatial efficiency could be a good follow-up.
            </p>
          </div>

          <!-- Live Chat Panel -->
          <div class="chat-tile glass-panel">
            <span class="tile-subtitle">CHAT</span>
            <div class="chat-messages" #chatScrollContainer>
              <div class="chat-msg" *ngFor="let m of messages" [class.me]="m.isMe">
                <span class="sender-name">{{ m.sender }}</span>
                <div class="msg-bubble">{{ m.content }}</div>
              </div>
            </div>
            <div class="chat-input-wrapper">
              <input type="text" [(ngModel)]="newMessage" (keyup.enter)="sendMessage()" class="chat-input" placeholder="Type a message..."/>
              <button class="btn-send" (click)="sendMessage()">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Center & Right Panel: Tabbed Workspace & Problem Card -->
        <div class="workspace-section">
          <!-- IDE & Whiteboard Panel -->
          <div class="ide-card glass-panel">
            <div class="ide-header-tabs">
              <button class="ide-tab" [class.active]="activeTab === 'code'" (click)="activeTab = 'code'">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;">
                  <polyline points="16 18 22 12 16 6"/>
                  <polyline points="8 6 2 12 8 18"/>
                </svg>
                Solution.js
              </button>
              <button class="ide-tab" [class.active]="activeTab === 'whiteboard'" (click)="activeTab = 'whiteboard'" (click)="initCanvas()">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;">
                  <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                Whiteboard
              </button>
            </div>

            <!-- Tab Content area -->
            <div class="ide-body">
              <!-- Code Tab -->
              <div class="code-editor-layout" *ngIf="activeTab === 'code'">
                <div class="editor-main-pane">
                  <div class="editor-lines">
                    <div *ngFor="let line of [1,2,3,4,5,6,7,8,9,10,11,12]">{{ line }}</div>
                  </div>
                  <textarea class="editor-textarea" [(ngModel)]="code" (ngModelChange)="onCodeChange()"></textarea>
                </div>
                <div class="editor-actions-bar">
                  <button class="btn-run-code" (click)="compileCode()" [disabled]="runningCode">
                    <span *ngIf="!runningCode">⚡ RUN TEST CASES</span>
                    <span *ngIf="runningCode">COMPILING...</span>
                  </button>
                </div>
                <div class="console-drawer" *ngIf="consoleOutput || consoleError">
                  <div class="console-header">
                    <span>TERMINAL OUTPUT</span>
                    <button class="console-close" (click)="clearConsole()">Clear</button>
                  </div>
                  <pre class="console-body" [class.error]="!!consoleError">{{ consoleOutput || consoleError }}</pre>
                </div>
              </div>

              <!-- Whiteboard Drawing Canvas Tab -->
              <div class="whiteboard-layout" [class.hidden]="activeTab !== 'whiteboard'">
                <div class="canvas-controls">
                  <button class="btn-clear" (click)="clearCanvas()">Clear Whiteboard</button>
                  <span class="canvas-hint">Drag mouse to sketch architecture loops</span>
                </div>
                <canvas #whiteboardCanvas class="whiteboard-element" (mousedown)="startDrawing($event)" (mousemove)="draw($event)" (mouseup)="stopDrawing()" (mouseleave)="stopDrawing()"></canvas>
              </div>
            </div>
          </div>

          <!-- Problem Description Overlay Card -->
          <div class="problem-card glass-panel">
            <div class="problem-header">
              <span class="p-difficulty">HARD</span>
              <h4>Median of Two Sorted Arrays</h4>
            </div>
            <p class="problem-desc">
              Given two sorted arrays <code>nums1</code> and <code>nums2</code> of size <code>m</code> and <code>n</code> respectively, return the median of the two sorted arrays. The overall run time complexity should be <code>O(log (m+n))</code>.
            </p>
            <div class="problem-examples">
              <div class="example-box">
                <span class="ex-lbl">INPUT EXAMPLE</span>
                <code>nums1 = [1,3], nums2 = [2]</code>
              </div>
              <div class="example-box">
                <span class="ex-lbl">EXPECTED OUTPUT</span>
                <code>2.00000</code>
              </div>
            </div>
          </div>
        </div>

        <!-- Rightmost Vertical Toolbar (matching Image 4 layout) -->
        <div class="vertical-toolbar glass-panel">
          <button class="tool-btn" title="Mic Status"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v11a4 4 0 0 0 4-4V5a4 4 0 0 0-8 0v3a4 4 0 0 0 4 4z"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/></svg></button>
          <button class="tool-btn" title="Camera Status"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button>
          <button class="tool-btn" title="Screen Share"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></button>
          <div class="tool-divider"></div>
          <button class="tool-btn" title="IDE Compile" (click)="compileCode()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></button>
          <button class="tool-btn" title="Whiteboard Editor"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></button>
          <button class="tool-btn" title="Files Explorer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></button>
          <div class="tool-divider"></div>
          <button class="tool-btn alert" title="Console Alerts"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .interview-layout {
      display: flex;
      flex-direction: column;
      height: 100vh;
      background: #040406;
      position: fixed;
      top: 0; left: 0; width: 100%;
      z-index: 1000;
      padding: 0;
      margin: 0;
    }

    /* Top Session Header */
    .interview-header {
      background: #08090d;
      border-bottom: 1px solid var(--border-color);
      height: var(--header-height);
      padding: 0 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header-logo-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .header-title {
      font-size: 1.15rem;
      font-weight: 800;
      color: white;
    }

    .header-divider {
      color: var(--text-muted);
    }

    .header-sub {
      font-size: 0.9rem;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .candidate-tag {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      letter-spacing: 0.05em;
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--border-color);
      padding: 3px 10px;
      border-radius: 4px;
      margin-left: 10px;
    }

    .session-timer {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-mono);
      font-size: 0.9rem;
      color: var(--text-secondary);
      border: 1px solid var(--border-color);
      background: rgba(255,255,255,0.01);
      padding: 6px 14px;
      border-radius: 6px;
      margin-right: 16px;
    }

    .timer-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #ef4444;
      box-shadow: 0 0 6px #ef4444;
      animation: pulse 1s infinite alternate;
    }

    @keyframes pulse {
      0% { opacity: 0.3; }
      100% { opacity: 1; }
    }

    .btn-end-session {
      background: #ef4444;
      color: white;
      border: none;
      padding: 10px 18px;
      font-family: var(--font-sans);
      font-weight: 700;
      font-size: 0.85rem;
      border-radius: 6px;
      cursor: pointer;
      box-shadow: 0 2px 10px rgba(239, 68, 68, 0.3);
      transition: all 0.2s ease;
    }

    .btn-end-session:hover {
      background: #dc2626;
      box-shadow: 0 4px 15px rgba(239, 68, 68, 0.5);
    }

    /* Main Grid layout split */
    .interview-grid {
      display: grid;
      grid-template-columns: 340px 1fr 60px;
      flex: 1;
      height: calc(100vh - var(--header-height));
    }

    /* Left Column Details */
    .left-column {
      border-right: 1px solid var(--border-color);
      display: grid;
      grid-template-rows: 240px 130px 1fr;
      height: 100%;
      overflow: hidden;
    }

    /* Video tiles layout */
    .video-grid {
      display: grid;
      grid-template-rows: 1fr 1fr;
      gap: 10px;
      padding: 12px;
      border-bottom: 1px solid var(--border-color);
    }

    .video-tile {
      overflow: hidden;
      border-radius: 12px;
      position: relative;
    }

    .video-feed-wrapper {
      width: 100%;
      height: 100%;
      position: relative;
      background: #090a0f;
    }

    .static-avatar {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .camera-stream-el {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .hidden {
      display: none !important;
    }

    .static-avatar-wrapper {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .calibration-overlay {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(139, 92, 246, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .calibration-scanline {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 2px;
      background: var(--secondary);
      box-shadow: 0 0 8px var(--secondary);
      animation: scan 2.5s infinite linear;
    }

    @keyframes scan {
      0% { top: 0%; }
      100% { top: 100%; }
    }

    .cal-text {
      background: rgba(0, 0, 0, 0.6);
      border: 1px solid var(--border-color);
      font-size: 0.65rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
      padding: 4px 10px;
      border-radius: 4px;
    }

    .video-overlay {
      position: absolute;
      bottom: 8px;
      left: 8px;
      right: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(8px);
      padding: 4px 8px;
      border-radius: 6px;
      border: 1px solid rgba(255,255,255,0.05);
    }

    .feed-dot {
      width: 6px;
      height: 6px;
      background: #10b981;
      border-radius: 50%;
      box-shadow: 0 0 6px #10b981;
    }

    .feed-name {
      font-size: 0.75rem;
      font-weight: 500;
      color: white;
      margin-left: 6px;
      flex: 1;
      text-align: left;
    }

    .btn-camera-toggle {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2px;
    }

    .btn-camera-toggle:hover {
      color: white;
    }

    /* Insights Tile */
    .insights-tile {
      margin: 12px;
      padding: 16px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 12px;
      border-radius: 12px;
      text-align: left;
    }

    .tile-subtitle {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
      display: block;
    }

    .sentiment-bar-wrapper {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .sentiment-meta {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      color: var(--text-secondary);
    }

    .sentiment-val {
      font-weight: 600;
      color: var(--primary);
    }

    .s-bar-container {
      height: 5px;
      background: rgba(255,255,255,0.03);
      border-radius: 99px;
      overflow: hidden;
    }

    .s-bar-fill {
      height: 100%;
      background: var(--gradient-main);
      box-shadow: 0 0 8px rgba(139, 92, 246, 0.4);
      border-radius: 99px;
    }

    .insight-text {
      font-size: 0.8rem;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    /* Chat Tile */
    .chat-tile {
      margin: 0 12px 12px 12px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      height: calc(100% - 12px);
      border-radius: 12px;
      text-align: left;
    }

    .chat-messages {
      flex: 1;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-right: 4px;
      margin: 12px 0;
    }

    .chat-msg {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }

    .chat-msg.me {
      align-items: flex-end;
    }

    .sender-name {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    .msg-bubble {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      padding: 8px 12px;
      border-radius: 8px 8px 8px 0;
      font-size: 0.85rem;
      max-width: 85%;
      word-break: break-word;
    }

    .chat-msg.me .msg-bubble {
      background: rgba(139, 92, 246, 0.1);
      border-color: rgba(139, 92, 246, 0.2);
      border-radius: 8px 8px 0 8px;
    }

    .chat-input-wrapper {
      display: flex;
      gap: 8px;
      background: rgba(0,0,0,0.2);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 4px;
    }

    .chat-input {
      flex: 1;
      background: none;
      border: none;
      outline: none;
      color: white;
      font-family: var(--font-sans);
      font-size: 0.85rem;
      padding: 8px;
    }

    .btn-send {
      background: var(--gradient-main);
      color: white;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: opacity 0.2s ease;
    }

    .btn-send:hover {
      opacity: 0.9;
    }

    /* Workspace Section */
    .workspace-section {
      display: grid;
      grid-template-rows: 1fr 180px;
      height: 100%;
      overflow: hidden;
      padding: 12px;
      gap: 12px;
    }

    .ide-card {
      display: flex;
      flex-direction: column;
      border-radius: 12px;
      overflow: hidden;
    }

    .ide-header-tabs {
      background: rgba(0,0,0,0.3);
      border-bottom: 1px solid var(--border-color);
      display: flex;
    }

    .ide-tab {
      background: none;
      border: none;
      border-right: 1px solid var(--border-color);
      color: var(--text-muted);
      padding: 12px 20px;
      cursor: pointer;
      font-family: var(--font-sans);
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      transition: all 0.2s ease;
    }

    .ide-tab:hover {
      color: white;
      background: rgba(255,255,255,0.01);
    }

    .ide-tab.active {
      color: white;
      background: #090a0f;
      border-bottom: 2px solid var(--primary);
    }

    .ide-body {
      flex: 1;
      background: #090a0f;
      position: relative;
    }

    /* Code editor window */
    .code-editor-layout {
      display: flex;
      flex-direction: column;
      height: 100%;
      position: relative;
    }
    .editor-main-pane {
      display: grid;
      grid-template-columns: 50px 1fr;
      flex: 1;
      overflow-y: auto;
    }
    .editor-actions-bar {
      background: #08090d;
      border-top: 1px solid var(--border-color);
      padding: 8px 16px;
      display: flex;
      justify-content: flex-end;
    }
    .btn-run-code {
      background: var(--gradient-main);
      color: white;
      border: none;
      padding: 6px 16px;
      border-radius: 4px;
      font-family: var(--font-sans);
      font-weight: 600;
      font-size: 0.75rem;
      cursor: pointer;
      letter-spacing: 0.05em;
      transition: all 0.2s;
    }
    .btn-run-code:hover:not(:disabled) {
      box-shadow: 0 0 10px var(--primary);
    }
    .btn-run-code:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .console-drawer {
      position: absolute;
      bottom: 40px;
      left: 0;
      right: 0;
      background: #020203;
      border-top: 1px solid var(--border-color);
      max-height: 150px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      z-index: 10;
      text-align: left;
    }
    .console-header {
      background: #08090d;
      padding: 6px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      border-bottom: 1px solid var(--border-color);
    }
    .console-close {
      background: none;
      border: none;
      color: var(--text-secondary);
      cursor: pointer;
    }
    .console-close:hover {
      color: white;
    }
    .console-body {
      padding: 12px 16px;
      font-family: var(--font-mono);
      font-size: 0.8rem;
      color: #34d399; /* Green for success */
      white-space: pre-wrap;
      margin: 0;
    }
    .console-body.error {
      color: #f87171; /* Red for errors */
    }

    .editor-lines {
      background: rgba(0,0,0,0.1);
      border-right: 1px solid var(--border-color);
      padding: 16px 0;
      color: var(--text-muted);
      user-select: none;
      line-height: 20px;
    }

    .editor-textarea {
      width: 100%;
      height: 100%;
      background: none;
      border: none;
      resize: none;
      outline: none;
      color: #94a3b8;
      font-family: var(--font-mono);
      font-size: 0.85rem;
      line-height: 20px;
      padding: 16px;
    }

    /* Whiteboard drawing canvas styles */
    .whiteboard-layout {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .canvas-controls {
      background: rgba(0,0,0,0.3);
      padding: 8px 16px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .btn-clear {
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--border-color);
      color: white;
      padding: 6px 12px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.8rem;
    }

    .btn-clear:hover {
      background: rgba(255,255,255,0.08);
    }

    .canvas-hint {
      font-size: 0.75rem;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    .whiteboard-element {
      flex: 1;
      width: 100%;
      background: #0d0e15;
      cursor: crosshair;
    }

    /* Problem description card */
    .problem-card {
      border-radius: 12px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-align: left;
    }

    .problem-header {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .p-difficulty {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      font-weight: 700;
      color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      padding: 2px 8px;
      border-radius: 4px;
    }

    .problem-header h4 {
      font-size: 1rem;
      font-weight: 700;
      color: white;
    }

    .problem-desc {
      font-size: 0.85rem;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    .problem-examples {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-top: 4px;
    }

    .example-box {
      background: rgba(0,0,0,0.2);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 10px 14px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .ex-lbl {
      font-size: 0.65rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    /* Vertical toolbar details */
    .vertical-toolbar {
      border-left: 1px solid var(--border-color);
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px 0;
      gap: 16px;
    }

    .tool-btn {
      background: none;
      border: none;
      color: var(--text-muted);
      width: 36px;
      height: 36px;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .tool-btn:hover {
      color: white;
      background: rgba(255,255,255,0.03);
    }

    .tool-btn.alert {
      color: var(--accent-pink);
    }

    .tool-btn.alert:hover {
      background: rgba(236, 72, 153, 0.1);
    }

    .tool-divider {
      width: 20px;
      height: 1px;
      background: var(--border-color);
    }
  `]
})
export class LiveInterview implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('whiteboardCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('localVideo') videoRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('chatScrollContainer') chatScrollContainer!: ElementRef<HTMLDivElement>;

  public activeTab: 'code' | 'whiteboard' = 'code';
  public code = '';
  public messages: ChatMessage[] = [];
  public newMessage = '';
  public timerText = '42:18';
  
  public cameraAllowed = false;
  private localStream: MediaStream | null = null;

  // Running evaluation states
  public runningCode = false;
  public consoleOutput = '';
  public consoleError = '';

  // Timer values
  private seconds = 42 * 60 + 18;
  private sub: Subscription | null = null;
  private messageSub: Subscription | null = null;
  private whiteboardSub: Subscription | null = null;

  // Drawing state
  private drawing = false;
  private ctx: CanvasRenderingContext2D | null = null;
  private lastX = 0;
  private lastY = 0;

  constructor(private mockService: MockDataService) {}

  public ngOnInit() {
    this.mockService.interviewCode.subscribe(c => this.code = c);
    
    this.messageSub = this.mockService.getInterviewMessages().subscribe(m => {
      this.messages = m;
      this.scrollToBottom();
    });

    // Listen for drawings from other sessions
    this.whiteboardSub = this.mockService.whiteboardEvents.subscribe(event => {
      if (event && this.mockService.currentUser.value && event.userEmail !== this.mockService.currentUser.value.email) {
        this.drawRemote(event);
      }
    });

    // Timer countdown
    this.sub = interval(1000).subscribe(() => {
      if (this.seconds > 0) {
        this.seconds--;
        const mins = Math.floor(this.seconds / 60);
        const secs = this.seconds % 60;
        this.timerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }
    });

    // Try starting camera stream
    this.startCamera();
  }

  public ngAfterViewInit() {
    this.initCanvas();
    this.scrollToBottom();
  }

  public ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
    if (this.messageSub) this.messageSub.unsubscribe();
    if (this.whiteboardSub) this.whiteboardSub.unsubscribe();
    this.stopCamera();
  }

  public onCodeChange() {
    this.mockService.interviewCode.next(this.code);
  }

  public endSession() {
    if (confirm('Are you sure you want to end this interview session? Your report will be automatically calculated.')) {
      window.location.hash = '/dashboard/ai-coach';
      window.location.reload();
    }
  }

  public sendMessage() {
    const text = this.newMessage.trim();
    if (text) {
      this.mockService.sendInterviewMessage(text);
      this.newMessage = '';
      this.scrollToBottom();
    }
  }

  private scrollToBottom() {
    setTimeout(() => {
      if (this.chatScrollContainer) {
        this.chatScrollContainer.nativeElement.scrollTop = this.chatScrollContainer.nativeElement.scrollHeight;
      }
    }, 100);
  }

  // Camera integration
  private async startCamera() {
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      this.cameraAllowed = true;
      setTimeout(() => {
        if (this.videoRef && this.videoRef.nativeElement) {
          this.videoRef.nativeElement.srcObject = this.localStream;
        }
      }, 200);
    } catch (err) {
      console.warn('Camera access denied or device missing. Defaulting to avatar stream fallback.');
      this.cameraAllowed = false;
    }
  }

  private stopCamera() {
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
      this.localStream = null;
    }
    this.cameraAllowed = false;
  }

  public toggleCamera() {
    if (this.cameraAllowed) {
      this.stopCamera();
    } else {
      this.startCamera();
    }
  }

  // HTML5 Drawing Whiteboard canvas setup
  public initCanvas() {
    setTimeout(() => {
      if (!this.canvasRef) return;
      const canvas = this.canvasRef.nativeElement;
      
      // Resize to container size
      canvas.width = canvas.parentElement?.clientWidth || 600;
      canvas.height = canvas.parentElement?.clientHeight || 400;

      this.ctx = canvas.getContext('2d');
      if (this.ctx) {
        this.ctx.strokeStyle = '#8b5cf6'; // Secondary purple stroke
        this.ctx.lineWidth = 3;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
      }
    }, 200);
  }

  public startDrawing(e: MouseEvent) {
    this.drawing = true;
    if (this.ctx) {
      const rect = this.canvasRef.nativeElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.ctx.beginPath();
      this.ctx.moveTo(x, y);
      this.lastX = x;
      this.lastY = y;
    }
  }

  public draw(e: MouseEvent) {
    if (!this.drawing || !this.ctx) return;
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    this.ctx.lineTo(x, y);
    this.ctx.stroke();

    // Broadcast drawing events to other peers
    this.mockService.sendWhiteboardDraw({
      x,
      y,
      prevX: this.lastX,
      prevY: this.lastY,
      isDrawing: true,
      color: '#8b5cf6',
      brushSize: 3
    });

    this.lastX = x;
    this.lastY = y;
  }

  public stopDrawing() {
    this.drawing = false;
  }

  private drawRemote(event: any) {
    if (!this.ctx) return;
    this.ctx.save();
    
    this.ctx.beginPath();
    this.ctx.strokeStyle = event.color || '#8b5cf6';
    this.ctx.lineWidth = event.brushSize || 3;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.moveTo(event.prevX, event.prevY);
    this.ctx.lineTo(event.x, event.y);
    this.ctx.stroke();
    
    this.ctx.restore();
  }

  public compileCode() {
    this.runningCode = true;
    this.consoleOutput = '';
    this.consoleError = '';
    
    this.mockService.runCode('interview', this.code).subscribe({
      next: (res) => {
        this.runningCode = false;
        if (res.status === 'success') {
          this.consoleOutput = `[SUCCESS] All test cases passed in ${res.duration}.\n\nOutput:\n${res.stdout}`;
        } else {
          this.consoleError = `[FAIL] Test cases failed.\n\nError:\n${res.error || res.stdout}`;
        }
      },
      error: (err) => {
        this.runningCode = false;
        this.consoleError = `[ERROR] Failed to contact code execution sandbox.\n${err.message}`;
      }
    });
  }

  public clearConsole() {
    this.consoleOutput = '';
    this.consoleError = '';
  }

  public clearCanvas() {
    if (this.ctx && this.canvasRef) {
      const canvas = this.canvasRef.nativeElement;
      this.ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
}
