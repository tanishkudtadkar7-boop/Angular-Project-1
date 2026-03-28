import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  name: string;
  rollNo: string;
  course: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedIn = signal(false);
  private currentUser = signal<User | null>(null);

  login(username: string, password: string) {
    // Mock auth - same as current hardcoded
    if (username === 'Tanish' && password === 'Tanish@182') {
      this.currentUser.set({
        name: 'Tanish Kudtadkar',
        rollNo: '17030',
        course: 'B.Tech Computer Science'
      });
      this.isLoggedIn.set(true);
      return true;
    }
    return false;
  }

  logout() {
    this.isLoggedIn.set(false);
    this.currentUser.set(null);
  }

  get isAuth() {
    return this.isLoggedIn.asReadonly();
  }

  get user() {
    return this.currentUser.asReadonly();
  }
}
