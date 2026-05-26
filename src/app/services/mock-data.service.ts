import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: 'candidate' | 'recruiter' | 'expert';
  avatarUrl: string;
  skills: string[];
  rank: string;
  xp: number;
  accuracy: number;
  streak: number;
}

export interface ChatMessage {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  timestamp: Date;
  isMe: boolean;
}

export interface LeaderboardEntry {
  rank: string;
  username: string;
  xp: string;
  isMe?: boolean;
  avatar: string;
}

@Injectable({
  providedIn: 'root',
})
export class MockDataService {
  private readonly apiBase = 'http://localhost:8081/api';
  private token: string | null = null;
  private stompClient: Client | null = null;

  // Subjects mapping to view bindings
  public currentUser = new BehaviorSubject<UserProfile | null>(null);
  public battleCode = new BehaviorSubject<string>('');
  public interviewCode = new BehaviorSubject<string>('');
  public leaderboard = new BehaviorSubject<LeaderboardEntry[]>([]);
  public stressTimeline = new BehaviorSubject<number[]>([]);
  public whiteboardEvents = new BehaviorSubject<any>(null);

  private interviewMessages = new BehaviorSubject<ChatMessage[]>([]);
  private generalMessages = new BehaviorSubject<{ [key: string]: ChatMessage[] }>({});

  private lastInterviewCodeSaved = '';
  private lastBattleCodeSaved = '';

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem('hireme_token');
    
    // Check if token exists in query parameter (redirected from OAuth login)
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get('token');
    if (urlToken) {
      this.token = urlToken;
      localStorage.setItem('hireme_token', urlToken);
      // Clean query parameters from URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    if (this.token) {
      this.fetchProfile();
    }

    // Auto-save code edits to backend (throttled conceptually via subscriptions)
    this.interviewCode.subscribe(c => {
      if (this.currentUser.value && c && c !== this.lastInterviewCodeSaved) {
        this.lastInterviewCodeSaved = c;
        this.saveCodeToServer('interview', c);
      }
    });

    this.battleCode.subscribe(c => {
      if (this.currentUser.value && c && c !== this.lastBattleCodeSaved) {
        this.lastBattleCodeSaved = c;
        this.saveCodeToServer('battle', c);
      }
    });

    // Biometric interval syncing
    interval(6000).subscribe(() => {
      if (this.currentUser.value && this.token) {
        const newVal = Math.floor(30 + Math.random() * 55);
        this.http.post<any>(`${this.apiBase}/biometrics/stress`, newVal, { headers: this.getHeaders() })
          .subscribe({
            next: () => {
              const currentList = [...this.stressTimeline.value];
              if (currentList.length >= 12) {
                currentList.shift();
              }
              currentList.push(newVal);
              this.stressTimeline.next(currentList);
            }
          });
      }
    });
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.token || ''}`
    });
  }

  private fetchProfile() {
    this.http.get<any>(`${this.apiBase}/users/profile`, { headers: this.getHeaders() })
      .subscribe({
        next: (user) => {
          this.emitUser(user);
          this.connectWebSocket();
          this.loadLeaderboard();
          this.loadStressHistory();
          this.loadCodeSessions();
          this.loadInterviewHistory();
        },
        error: () => this.logout()
      });
  }

  private emitUser(user: any) {
    this.currentUser.next({
      id: user.id.toString(),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
      skills: user.skills,
      rank: user.rankName,
      xp: user.xp,
      accuracy: user.accuracy,
      streak: user.streak
    });
  }

  private loadLeaderboard() {
    this.http.get<any[]>(`${this.apiBase}/users/leaderboard`, { headers: this.getHeaders() })
      .subscribe({
        next: (users) => {
          const list: LeaderboardEntry[] = users.map((u, idx) => {
            const isMe = u.email === this.currentUser.value?.email;
            return {
              rank: (idx + 1).toString().padStart(2, '0'),
              username: isMe ? `You (${u.fullName})` : `@${u.fullName.replace(/\s+/g, '')}`,
              xp: `${u.xp} XP`,
              avatar: u.avatarUrl,
              isMe
            };
          });
          this.leaderboard.next(list);
        }
      });
  }

  private loadStressHistory() {
    this.http.get<number[]>(`${this.apiBase}/biometrics/stress`, { headers: this.getHeaders() })
      .subscribe({
        next: (values) => this.stressTimeline.next(values)
      });
  }

  private loadCodeSessions() {
    this.http.get<any>(`${this.apiBase}/ide/code?type=interview`, { headers: this.getHeaders() })
      .subscribe(res => {
        this.lastInterviewCodeSaved = res.codeContent;
        this.interviewCode.next(res.codeContent);
      });

    this.http.get<any>(`${this.apiBase}/ide/code?type=battle`, { headers: this.getHeaders() })
      .subscribe(res => {
        this.lastBattleCodeSaved = res.codeContent;
        this.battleCode.next(res.codeContent);
      });
  }

  private saveCodeToServer(type: string, codeContent: string) {
    this.http.post<any>(`${this.apiBase}/ide/code`, { sessionType: type, codeContent }, { headers: this.getHeaders() })
      .subscribe();
  }

  public runCode(sessionType: string, codeContent: string): Observable<any> {
    return this.http.post<any>(`${this.apiBase}/ide/run`, { sessionType, codeContent }, { headers: this.getHeaders() });
  }

  // Getters
  public getMessages(contact: string): Observable<ChatMessage[]> {
    this.loadGeneralMessages(contact);
    return this.generalMessages.pipe(
      map(dict => dict[contact] || [])
    );
  }

  public getInterviewMessages(): Observable<ChatMessage[]> {
    return this.interviewMessages.asObservable();
  }

  public getContacts(): string[] {
    return ['Sarah Miller (Interviewer)', 'AI Recruiter Coach', 'DevNinja99 (Rival)'];
  }

  // Message loaders & WebSocket handshakes
  private loadGeneralMessages(contact: string) {
    if (!this.token) return;
    this.http.get<any[]>(`${this.apiBase}/messages/history?contact=${encodeURIComponent(contact)}`, { headers: this.getHeaders() })
      .subscribe(msgs => {
        const currentDict = { ...this.generalMessages.value };
        currentDict[contact] = msgs.map(m => this.mapMessage(m));
        this.generalMessages.next(currentDict);
      });
  }

  private loadInterviewHistory() {
    if (!this.token) return;
    this.http.get<any[]>(`${this.apiBase}/messages/interview`, { headers: this.getHeaders() })
      .subscribe(msgs => {
        this.interviewMessages.next(msgs.map(m => this.mapMessage(m)));
      });
  }

  private mapMessage(m: any): ChatMessage {
    const isMe = m.sender === this.currentUser.value?.email;
    return {
      id: m.id.toString(),
      sender: isMe ? this.currentUser.value?.fullName || 'Alex Chen' : m.sender,
      avatar: m.avatar,
      content: m.content,
      timestamp: new Date(m.timestamp),
      isMe
    };
  }

  private connectWebSocket() {
    if (this.stompClient && this.stompClient.connected) {
      return;
    }

    const socket = new SockJS('http://localhost:8081/ws');
    this.stompClient = new Client({
      webSocketFactory: () => socket,
      debug: (str) => console.log(str),
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000
    });

    this.stompClient.onConnect = () => {
      console.log('Connected to STOMP Message Broker');

      // Subscribe to active interview room topic
      this.stompClient?.subscribe('/topic/interview', (msg) => {
        const received = JSON.parse(msg.body);
        const mapped = this.mapMessage(received);
        
        // Prevent duplicate append
        const currentList = this.interviewMessages.value;
        if (!currentList.some(x => x.id === mapped.id)) {
          this.interviewMessages.next([...currentList, mapped]);
        }
      });

      // Subscribe to whiteboard coordinate sync
      this.stompClient?.subscribe('/topic/whiteboard', (msg) => {
        const received = JSON.parse(msg.body);
        this.whiteboardEvents.next(received);
      });

      // Subscribe to private direct messages
      const email = this.currentUser.value?.email;
      if (email) {
        this.stompClient?.subscribe('/topic/chat/' + email, (msg) => {
          const received = JSON.parse(msg.body);
          const mapped = this.mapMessage(received);
          const senderName = received.sender;

          const currentDict = { ...this.generalMessages.value };
          const thread = currentDict[senderName] || [];
          
          if (!thread.some(x => x.id === mapped.id)) {
            currentDict[senderName] = [...thread, mapped];
            this.generalMessages.next(currentDict);
          }
        });
      }
    };

    this.stompClient.activate();
  }

  // Actions
  public sendInterviewMessage(content: string) {
    if (!this.stompClient?.connected || !this.currentUser.value) return;
    
    this.stompClient.publish({
      destination: '/app/chat.send',
      body: JSON.stringify({
        sender: this.currentUser.value.email,
        avatar: this.currentUser.value.avatarUrl,
        content: content,
        isInterviewMessage: true,
        recipient: 'Sarah Miller'
      })
    });
  }

  public sendGeneralMessage(contact: string, content: string) {
    if (!this.stompClient?.connected || !this.currentUser.value) return;

    this.stompClient.publish({
      destination: '/app/chat.send',
      body: JSON.stringify({
        sender: this.currentUser.value.email,
        avatar: this.currentUser.value.avatarUrl,
        content: content,
        isInterviewMessage: false,
        recipient: contact
      })
    });

    // Optimistically add user's message locally first
    const mapped: ChatMessage = {
      id: 'opt_' + Math.random().toString(),
      sender: this.currentUser.value.fullName,
      avatar: this.currentUser.value.avatarUrl,
      content: content,
      timestamp: new Date(),
      isMe: true
    };
    const currentDict = { ...this.generalMessages.value };
    currentDict[contact] = [...(currentDict[contact] || []), mapped];
    this.generalMessages.next(currentDict);
  }

  public sendWhiteboardDraw(event: any) {
    if (!this.stompClient?.connected || !this.currentUser.value) return;
    
    event.userEmail = this.currentUser.value.email;
    this.stompClient.publish({
      destination: '/app/whiteboard.draw',
      body: JSON.stringify(event)
    });
  }

  public login(email: string, password: string = 'password') {
    this.http.post<any>(`${this.apiBase}/auth/login`, { email, password })
      .subscribe({
        next: (res) => {
          this.token = res.token;
          localStorage.setItem('hireme_token', res.token);
          this.emitUser(res.user);
          this.connectWebSocket();
          this.loadLeaderboard();
          this.loadStressHistory();
          this.loadCodeSessions();
          this.loadInterviewHistory();
        }
      });
  }

  public register(fullName: string, email: string, role: string, password: string = 'password') {
    this.http.post<any>(`${this.apiBase}/auth/register`, { fullName, email, role, password })
      .subscribe({
        next: (res) => {
          this.token = res.token;
          localStorage.setItem('hireme_token', res.token);
          this.emitUser(res.user);
          this.connectWebSocket();
          this.loadLeaderboard();
          this.loadStressHistory();
          this.loadCodeSessions();
          this.loadInterviewHistory();
        }
      });
  }

  public updateProfile(profile: Partial<UserProfile>) {
    const payload: any = {};
    if (profile.fullName) payload.fullName = profile.fullName;
    if (profile.skills) payload.skills = profile.skills;
    if (profile.avatarUrl) payload.avatarUrl = profile.avatarUrl;

    this.http.put<any>(`${this.apiBase}/users/profile`, payload, { headers: this.getHeaders() })
      .subscribe({
        next: (res) => this.emitUser(res)
      });
  }

  public logout() {
    this.token = null;
    localStorage.removeItem('hireme_token');
    this.currentUser.next(null);
    if (this.stompClient) {
      this.stompClient.deactivate();
      this.stompClient = null;
    }
  }

  public getOAuth2LoginUrl(provider: string): string {
    return `${this.apiBase}/auth/oauth2/login?provider=${provider}&redirect_uri=${encodeURIComponent(window.location.origin + '/login')}`;
  }
}
