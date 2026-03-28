import { Injectable, signal, effect } from '@angular/core';

interface Notice {
  id: number;
  title: string;
  date: string;
  description: string;
  registered?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NoticeService {
  private noticesData = signal<Notice[]>([
    { id: 1, title: 'Tech Fest 2026', date: 'Feb 26th', description: 'Join the biggest tech event of the year!' },
    { id: 2, title: 'Hackathon 2026', date: 'March 5th', description: 'Code your way to glory!' },
    { id: 3, title: 'Audition for Annual Day 26', date: 'Feb 20th', description: 'Show your talent for the big stage!' },
    { id: 4, title: 'Annual Day 2026', date: 'March 10th - 15th', description: 'Registration open for events' },
    { id: 5, title: 'Farewell for Final Year', date: 'April 15th', description: 'Bid farewell to seniors' }
  ]);

  private showForm = signal(false);
  private registeredEvents = signal<number[]>([]);

  constructor() {
    effect(() => {
      console.log('New registration:', this.registeredEvents());
    });
  }

  get notices$() {
    return this.noticesData.asReadonly();
  }

  get showModal() {
    return this.showForm.asReadonly();
  }

  openForm() {
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
  }

  registerForEvent(eventId: number, name: string, course: string) {
    this.registeredEvents.update(events => [...events, eventId]);
    this.noticesData.update(notices => notices.map(n => n.id === eventId ? { ...n, registered: true } : n));
    console.log(`Registered ${name} (${course}) for event ${eventId}`);
    this.closeForm();
  }
}
