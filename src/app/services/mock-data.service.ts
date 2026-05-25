import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';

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
  // Current user state
  public currentUser = new BehaviorSubject<UserProfile | null>({
    id: 'user_alex',
    fullName: 'Alex Chen',
    email: 'alex.chen@elite.com',
    role: 'candidate',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', // Beautiful high-fidelity headshot
    skills: ['Angular', 'TypeScript', 'Reactive Programming', 'System Design', 'Algorithms'],
    rank: 'Grandmaster I',
    xp: 4280,
    accuracy: 94.2,
    streak: 5
  });

  // Active coding challenges
  public battleCode = new BehaviorSubject<string>(
`function findShortestPath(root, target) {
  // Initialize priority queue
  const queue = [[root, 0]];
  const visited = new Set();

  while (queue.length > 0) {
    const [node, dist] = queue.shift();
    if (node.val === target) return dist;
    
    // AI Suggestion: Consider optimizing BFS here.
    
  }
}`
  );

  public interviewCode = new BehaviorSubject<string>(
`function findMedianSortedArrays(nums1, nums2) {
  // AI Hint: Alex is using a Binary Search approach
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1);
  }
  
  const x = nums1.length;
  const y = nums2.length;
  let low = 0, high = x;
  
  while (low <= high) {
    const partitionX = (low + high) / 2 | 0;
    const partitionY = (x + y + 1) / 2 - partitionX | 0;
    
  }
}`
  );

  // Leaderboard data
  public leaderboard = new BehaviorSubject<LeaderboardEntry[]>([
    { rank: '01', username: '@SiliconQueen', xp: '9.8k XP', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80' },
    { rank: '02', username: '@ByteMaster', xp: '9.2k XP', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80' },
    { rank: '42', username: 'You (Alex Chen)', xp: '4.3k XP', isMe: true, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80' },
    { rank: '43', username: '@CodeWitch', xp: '4.1k XP', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80' },
    { rank: '44', username: '@ArchitectureGuy', xp: '3.9k XP', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80' }
  ]);

  // Active Chats
  private interviewMessages = new BehaviorSubject<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'Sarah Miller',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80',
      content: 'Hello Alex! Welcome to your Senior Frontend Architecture Interview.',
      timestamp: new Date(Date.now() - 600000),
      isMe: false
    },
    {
      id: 'm2',
      sender: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80',
      content: 'Hi Sarah, glad to be here! Ready to dive in.',
      timestamp: new Date(Date.now() - 500000),
      isMe: true
    },
    {
      id: 'm3',
      sender: 'Sarah Miller',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80',
      content: 'Can you clarify if the input array is always sorted?',
      timestamp: new Date(Date.now() - 30000),
      isMe: false
    }
  ]);

  private generalMessages = new BehaviorSubject<{ [key: string]: ChatMessage[] }>({
    'Sarah Miller (Interviewer)': [
      { id: '1', sender: 'Sarah Miller', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80', content: 'Great job in our session today! I am sending over my recommendations to the recruiter.', timestamp: new Date(Date.now() - 3600000), isMe: false }
    ],
    'AI Recruiter Coach': [
      { id: '1', sender: 'AI Recruiter Coach', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80', content: 'Based on your latest Battle Mode score, your readiness index is up 4%. Keep it up!', timestamp: new Date(Date.now() - 7200000), isMe: false }
    ],
    'DevNinja99 (Rival)': [
      { id: '1', sender: 'DevNinja99', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80', content: 'Insane pathfinding match. That was close! Rematch soon?', timestamp: new Date(Date.now() - 86400000), isMe: false }
    ]
  });

  // Active stress levels timeline data
  public stressTimeline = new BehaviorSubject<number[]>([35, 42, 38, 45, 52, 48, 88, 72, 60, 50, 48, 42]);

  constructor() {
    // Periodically update stress levels slightly to simulate real-time biometrics
    interval(4000).subscribe(() => {
      if (this.currentUser.value) {
        const currentList = [...this.stressTimeline.value];
        currentList.shift();
        // Spiking stress or lowering based on random factor
        const newVal = Math.floor(30 + Math.random() * 55);
        currentList.push(newVal);
        this.stressTimeline.next(currentList);
      }
    });
  }

  // Getters
  public getMessages(contact: string): Observable<ChatMessage[]> {
    return new BehaviorSubject(this.generalMessages.value[contact] || []).asObservable();
  }

  public getInterviewMessages(): Observable<ChatMessage[]> {
    return this.interviewMessages.asObservable();
  }

  public getContacts(): string[] {
    return Object.keys(this.generalMessages.value);
  }

  // Actions
  public sendInterviewMessage(content: string) {
    const newMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80',
      content,
      timestamp: new Date(),
      isMe: true
    };
    this.interviewMessages.next([...this.interviewMessages.value, newMsg]);

    // Simulate Sarah reply after 2.5s
    setTimeout(() => {
      const responseMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'Sarah Miller',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80',
        content: `Thanks for that. Let's make sure the time complexity is optimized to O(log(m+n)). Can you explain the partition mechanism?`,
        timestamp: new Date(),
        isMe: false
      };
      this.interviewMessages.next([...this.interviewMessages.value, responseMsg]);
    }, 2500);
  }

  public sendGeneralMessage(contact: string, content: string) {
    const thread = this.generalMessages.value[contact] || [];
    const newMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80',
      content,
      timestamp: new Date(),
      isMe: true
    };
    
    const updatedMessages = { ...this.generalMessages.value };
    updatedMessages[contact] = [...thread, newMsg];
    this.generalMessages.next(updatedMessages);

    // Simulate simple reply after 3s
    setTimeout(() => {
      const autoResponse: ChatMessage = {
        id: Math.random().toString(),
        sender: contact.split(' ')[0],
        avatar: contact.includes('AI') 
          ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80' 
          : contact.includes('Sarah') 
            ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80' 
            : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80',
        content: `Awesome. Understood! Let's touch base on this during the next review loop.`,
        timestamp: new Date(),
        isMe: false
      };
      const finalMessages = { ...this.generalMessages.value };
      finalMessages[contact] = [...(finalMessages[contact] || []), autoResponse];
      this.generalMessages.next(finalMessages);
    }, 3000);
  }

  public login(email: string, fullName: string = 'Alex Chen') {
    this.currentUser.next({
      id: 'user_alex',
      fullName,
      email,
      role: 'candidate',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      skills: ['Angular', 'TypeScript', 'Reactive Programming', 'System Design', 'Algorithms'],
      rank: 'Grandmaster I',
      xp: 4280,
      accuracy: 94.2,
      streak: 5
    });
  }

  public updateProfile(profile: Partial<UserProfile>) {
    if (this.currentUser.value) {
      this.currentUser.next({
        ...this.currentUser.value,
        ...profile
      });
    }
  }

  public logout() {
    this.currentUser.next(null);
  }
}
