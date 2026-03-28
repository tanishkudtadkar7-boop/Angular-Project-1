import { Injectable, signal, effect, computed } from '@angular/core';
import { AuthService, User } from './auth.service';

export interface Message {
  id: number;
  user: string;
  avatar: string;
  text: string;
  timestamp: string;
  me: boolean;
}

export interface Room {
  id: number;
  name: string;
  avatar: string;
  lastMsg: string;
  unread: number;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private nextId = signal(1);
  private nextMsgId = signal(1);

  private roomsData = signal<Room[]>([
    { id: 1, name: 'General Chat', avatar: '🌐', lastMsg: 'Welcome everyone!', unread: 0 },
    { id: 2, name: 'Courses 📚', avatar: '📖', lastMsg: 'New semester starts!', unread: 3 },
    { id: 3, name: 'Events 🎉', avatar: '🎊', lastMsg: 'Tech Fest reg open', unread: 1 },
    { id: 4, name: 'Groups Study', avatar: '👥', lastMsg: 'Anyone for DSA?', unread: 0 }
  ]);

  private messagesData = signal<Message[]>([]);

  currentRoomId = signal(1);
  searchQuery = signal('');
  newMsgCount = signal(0);

  rooms$ = this.roomsData.asReadonly();
  messages$ = this.messagesData.asReadonly();
  filteredMessages$ = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.messagesData().filter(m => m.text.toLowerCase().includes(query));
  });

  currentUserName = '';

  private intervalId: any;

  constructor(private authService: AuthService) {
    const saved = localStorage.getItem('chatData');
    if (saved) {
      const data = JSON.parse(saved);
      this.roomsData.set(data.rooms || this.roomsData());
      this.messagesData.set(data.messages || []);
      this.nextId.set(data.nextId || 1);
      this.nextMsgId.set(data.nextMsgId || 1);
    }

    effect(() => {
      localStorage.setItem('chatData', JSON.stringify({
        rooms: this.roomsData(),
        messages: this.messagesData(),
        nextId: this.nextId(),
        nextMsgId: this.nextMsgId()
      }));
    });

    // Simulate real-time incoming messages
    this.intervalId = setInterval(() => {
      this.simulateIncomingMessage();
    }, 10000 + Math.random() * 20000); // 10-30s
  }

  selectRoom(roomId: number) {
    this.currentRoomId.set(roomId);
    const room = this.roomsData().find(r => r.id === roomId);
    if (room) {
      room.unread = 0;
      this.roomsData.update(rooms => rooms.map(r => r.id === roomId ? room : r));
    }
    this.loadMessagesForRoom(roomId);
  }

  sendMessage(text: string) {
    const user = this.authService.user()?.name || 'You';
    const msg: Message = {
      id: this.nextMsgId(),
      user,
      avatar: this.getAvatar(user),
      text,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      me: true
    };
    this.messagesData.update(msgs => [...msgs, msg]);
    this.nextMsgId.update(id => id + 1);

    // Update room lastMsg
    const room = this.roomsData().find(r => r.id === this.currentRoomId());
    if (room) {
      room.lastMsg = text.slice(0, 20) + (text.length > 20 ? '...' : '');
      this.roomsData.update(rooms => rooms.map(r => r.id === room.id ? room : r));
    }
  }

  private loadMessagesForRoom(roomId: number) {
    // Mock room-specific messages (in real: API)
    const mockMsgs: Message[] = [
      { id: this.nextMsgId(), user: 'Alice', avatar: '👩', text: `Welcome to ${this.getRoomName(roomId)}!`, timestamp: '10:20', me: false },
      { id: this.nextMsgId(), user: 'Bob', avatar: '👨', text: 'Anyone attending hackathon?', timestamp: '10:25', me: false },
      { id: this.nextMsgId(), user: 'You', avatar: '😎', text: 'Yes, team up?', timestamp: '10:30', me: true }
    ];
    this.messagesData.set(mockMsgs);
    this.nextMsgId.update(id => id + 3);
  }

  private simulateIncomingMessage() {
    const roomId = this.currentRoomId();
    const users = ['Charlie 👨‍💻', 'Diana 🎨', 'Eve 📱'];
    const texts = ['Nice point!', 'Agree 👍', 'What do you think?', 'LOL 😂'];
    const user = users[Math.floor(Math.random() * users.length)];
    const text = texts[Math.floor(Math.random() * texts.length)];

    const msg: Message = {
      id: this.nextMsgId(),
      user,
      avatar: this.getAvatar(user),
      text,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      me: false
    };
    this.messagesData.update(msgs => [...msgs, msg]);
    this.nextMsgId.update(id => id + 1);

    // Update unread if not current room
    this.roomsData.update(rooms => 
      rooms.map(r => {
        if (r.id !== roomId) {
          r.unread += 1;
        }
        r.lastMsg = text.slice(0, 20) + (text.length > 20 ? '...' : '');
        return r;
      })
    );
    this.newMsgCount.update(count => count + 1);
  }

  private getAvatar(name: string): string {
    const avatars = ['😎', '👨‍💻', '👩‍🎓', '🎨', '🚀', '📱'];
    return avatars[Math.floor(Math.random() * avatars.length)];
  }

  private getRoomName(roomId: number): string {
    const room = this.roomsData().find(r => r.id === roomId);
    return room ? room.name : 'General';
  }
}
