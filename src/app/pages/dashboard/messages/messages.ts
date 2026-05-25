import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MockDataService, ChatMessage } from '../../../services/mock-data.service';

@Component({
  selector: 'app-messages-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="messages-container animate-fade-in">
      <div class="messages-shell glass-panel">
        
        <!-- Sidebar Contacts Column -->
        <div class="contacts-panel">
          <div class="panel-header">
            <h3 class="panel-title">Channels</h3>
            <span class="online-indicator">LIVE FEED</span>
          </div>

          <div class="contacts-list">
            <button 
              class="contact-item" 
              *ngFor="let contact of contacts"
              [class.active]="selectedContact === contact"
              (click)="selectContact(contact)"
            >
              <div class="c-avatar-wrapper">
                <img [src]="getContactAvatar(contact)" alt="Avatar" class="contact-avatar"/>
                <span class="active-dot"></span>
              </div>
              <div class="c-meta">
                <span class="contact-name">{{ contact }}</span>
                <span class="contact-last-msg">{{ getLastMessageText(contact) }}</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Chat Workspace Column -->
        <div class="chat-workspace">
          <div class="chat-header">
            <div class="header-contact-info" *ngIf="selectedContact">
              <img [src]="getContactAvatar(selectedContact)" alt="Avatar" class="header-avatar"/>
              <div class="header-meta">
                <span class="header-name">{{ selectedContact }}</span>
                <span class="header-status">Active now &bull; Secure Pipeline</span>
              </div>
            </div>
          </div>

          <!-- Message thread list -->
          <div class="chat-thread" #scrollContainer>
            <div 
              class="chat-bubble-row" 
              *ngFor="let m of activeMessages" 
              [class.me]="m.isMe"
            >
              <div class="bubble-wrapper">
                <span class="bubble-sender">{{ m.sender }}</span>
                <div class="bubble-content">{{ m.content }}</div>
                <span class="bubble-time">{{ m.timestamp | date:'shortTime' }}</span>
              </div>
            </div>
            
            <div class="empty-chat" *ngIf="activeMessages.length === 0">
              <span class="empty-icon">&bull;&bull;&bull;</span>
              <span class="empty-title">Select a secure channel to review conversations.</span>
            </div>
          </div>

          <!-- Chat input footer -->
          <div class="chat-footer">
            <div class="input-panel">
              <input 
                type="text" 
                [(ngModel)]="newMessageText" 
                (keyup.enter)="sendMessage()"
                class="message-input" 
                placeholder="Secure message to {{ selectedContact }}..."
              />
              <button class="btn-send" (click)="sendMessage()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .messages-container {
      height: calc(100vh - 80px);
      padding: 10px;
    }

    .messages-shell {
      display: grid;
      grid-template-columns: 280px 1fr;
      height: 100%;
      border-radius: 16px;
      overflow: hidden;
      background: rgba(13, 13, 18, 0.45);
    }

    /* Contacts Sidebar */
    .contacts-panel {
      border-right: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      background: rgba(0,0,0,0.15);
    }

    .panel-header {
      padding: 20px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .panel-title {
      font-size: 1rem;
      font-weight: 700;
      color: white;
    }

    .online-indicator {
      font-size: 0.6rem;
      font-family: var(--font-mono);
      color: var(--accent-green);
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.15);
      padding: 2px 8px;
      border-radius: 4px;
      font-weight: bold;
      letter-spacing: 0.05em;
    }

    .contacts-list {
      flex: 1;
      overflow-y: auto;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .contact-item {
      background: none;
      border: 1px solid transparent;
      padding: 12px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: all 0.2s ease;
      text-align: left;
    }

    .contact-item:hover {
      background: rgba(255, 255, 255, 0.02);
      border-color: var(--border-color);
    }

    .contact-item.active {
      background: rgba(139, 92, 246, 0.06);
      border-color: rgba(139, 92, 246, 0.15);
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.05);
    }

    .c-avatar-wrapper {
      position: relative;
      display: flex;
    }

    .contact-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      object-fit: cover;
    }

    .active-dot {
      position: absolute;
      bottom: 0; right: 0;
      width: 10px;
      height: 10px;
      background: var(--accent-green);
      border: 2px solid var(--bg-darker);
      border-radius: 50%;
    }

    .c-meta {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      overflow: hidden;
    }

    .contact-name {
      font-weight: 600;
      color: white;
      font-size: 0.9rem;
    }

    .contact-last-msg {
      font-size: 0.75rem;
      color: var(--text-muted);
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
      width: 170px;
    }

    /* Chat Workspace */
    .chat-workspace {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .chat-header {
      padding: 16px 24px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      background: rgba(0,0,0,0.05);
    }

    .header-contact-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .header-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
    }

    .header-meta {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .header-name {
      font-weight: 600;
      color: white;
      font-size: 0.95rem;
    }

    .header-status {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    /* Thread */
    .chat-thread {
      flex: 1;
      overflow-y: auto;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .chat-bubble-row {
      display: flex;
      justify-content: flex-start;
    }

    .chat-bubble-row.me {
      justify-content: flex-end;
    }

    .bubble-wrapper {
      max-width: 65%;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
    }

    .chat-bubble-row.me .bubble-wrapper {
      align-items: flex-end;
    }

    .bubble-sender {
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    .bubble-content {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      padding: 10px 16px;
      border-radius: 12px 12px 12px 0;
      font-size: 0.9rem;
      text-align: left;
      line-height: 1.45;
    }

    .chat-bubble-row.me .bubble-content {
      background: rgba(139, 92, 246, 0.1);
      border-color: rgba(139, 92, 246, 0.25);
      border-radius: 12px 12px 0 12px;
    }

    .bubble-time {
      font-size: 0.65rem;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .empty-chat {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin-top: 100px;
      color: var(--text-muted);
    }

    .empty-icon {
      font-size: 2rem;
      color: var(--primary);
    }

    .empty-title {
      font-size: 0.9rem;
      margin-top: 8px;
    }

    /* Footer */
    .chat-footer {
      padding: 16px 24px;
      border-top: 1px solid var(--border-color);
      background: rgba(0,0,0,0.08);
    }

    .input-panel {
      display: flex;
      gap: 12px;
      background: rgba(0,0,0,0.2);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 4px;
    }

    .message-input {
      flex: 1;
      background: none;
      border: none;
      outline: none;
      color: white;
      font-family: var(--font-sans);
      font-size: 0.9rem;
      padding: 10px 14px;
    }

    .btn-send {
      background: var(--gradient-main);
      color: white;
      border: none;
      width: 38px;
      height: 38px;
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
  `]
})
export class MessagesDashboard implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  public contacts: string[] = [];
  public selectedContact = '';
  public activeMessages: ChatMessage[] = [];
  public newMessageText = '';

  private messageSub: Subscription | null = null;

  constructor(private mockService: MockDataService) {}

  public ngOnInit() {
    this.contacts = this.mockService.getContacts();
    if (this.contacts.length > 0) {
      this.selectContact(this.contacts[0]);
    }
  }

  public ngOnDestroy() {
    this.unsubscribeMessages();
  }

  public ngAfterViewChecked() {
    this.scrollToBottom();
  }

  public selectContact(contact: string) {
    this.selectedContact = contact;
    this.unsubscribeMessages();

    this.messageSub = this.mockService.getMessages(contact).subscribe(m => {
      this.activeMessages = m;
      this.scrollToBottom();
    });
  }

  private unsubscribeMessages() {
    if (this.messageSub) {
      this.messageSub.unsubscribe();
      this.messageSub = null;
    }
  }

  public getContactAvatar(contact: string): string {
    if (contact.includes('Sarah')) {
      return 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80';
    } else if (contact.includes('AI')) {
      return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80';
    } else {
      return 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80';
    }
  }

  public getLastMessageText(contact: string): string {
    // Return mock static preview
    if (contact.includes('Sarah')) {
      return 'Sarah: Great job in our session today!...';
    } else if (contact.includes('AI')) {
      return 'AI: readiness index is up 4%...';
    } else {
      return 'DevNinja99: Insane pathfinding match. Rematch?';
    }
  }

  public sendMessage() {
    const text = this.newMessageText.trim();
    if (text && this.selectedContact) {
      this.mockService.sendGeneralMessage(this.selectedContact, text);
      this.newMessageText = '';
      this.scrollToBottom();
    }
  }

  private scrollToBottom(): void {
    try {
      if (this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }
    } catch (err) {}
  }
}
