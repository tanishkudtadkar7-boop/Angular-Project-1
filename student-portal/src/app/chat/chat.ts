import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { ChatService, Room, Message } from '../services/chat.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
  animations: [
    trigger('roomList', [
      transition(':enter', [
        query('div', style({ opacity: 0, transform: 'translateX(-20px)' })),
        query('div', stagger(100, [
          animate('300ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
        ]))
      ])
    ]),
    trigger('messageAnimation', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('400ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-in', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class Chat {
  chatService = inject(ChatService);
  authService = inject(AuthService);

  rooms = this.chatService.rooms$;
  messages = this.chatService.messages$;
  filteredMessages = this.chatService.filteredMessages$;
  currentRoomId = this.chatService.currentRoomId;
  newMsgCount = this.chatService.newMsgCount;

  newMessage = signal('');
  searchQuery = signal('');
  selectedRoom: Room | null = null;

  constructor() {
    effect(() => this.searchQuery.set(this.chatService.searchQuery()));
    effect(() => this.chatService.searchQuery.set(this.searchQuery()));
  }

  ngOnInit() {
    // Default to first room
    if (this.rooms().length > 0) {
      this.chatService.selectRoom(this.rooms()[0].id);
    }
  }

  onRoomSelect(room: Room) {
    this.chatService.selectRoom(room.id);
    this.selectedRoom = room;
  }

  sendMessage() {
    if (this.newMessage().trim()) {
      this.chatService.sendMessage(this.newMessage());
      this.newMessage.set('');
    }
  }

  onSearch(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  trackByFn(index: number, item: any) {
    return item.id;
  }
}

