import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Header } from '../header/header';
import { AuthService, User } from '../services/auth.service';
import { ProfileService } from '../services/profile.service';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, Header, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  animations: [
    trigger('cardAnimation', [
      transition(':enter', [
        style({ transform: 'translateY(50px)', opacity: 0 }),
        animate('600ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition('* <=> *', [
        animate('300ms ease-in-out')
      ])
    ])
  ]
})
export class Dashboard {
  authService = inject(AuthService);
  profileService = inject(ProfileService);
  
  user = this.authService.user();
  profile = this.profileService.profile$();
}
