import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Profile } from './profile/profile';
import { Result } from './result/result';
import { Notice } from './notice/notice';
import { Chat } from './chat/chat';
import { Attendance } from './attendance/attendance';
import { authGuard } from './guards/auth.guard';

export const routes = [
  { path: '', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'attendance', component: Attendance, canActivate: [authGuard] },
  { path: 'result', component: Result, canActivate: [authGuard] },
{ path: 'notice', component: Notice, canActivate: [authGuard] },
  { path: 'chat', component: Chat, canActivate: [authGuard] },
  { path: '**', redirectTo: '/dashboard' }
];
