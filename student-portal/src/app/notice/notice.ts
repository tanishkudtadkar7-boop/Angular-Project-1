import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Header } from '../header/header';
import { NoticeService } from '../services/notice.service';

@Component({
  selector: 'app-notice',
  standalone: true,
  imports: [CommonModule, Header, FormsModule],
  templateUrl: './notice.html',
  styleUrl: './notice.css',
})
export class Notice {
  noticeService = inject(NoticeService);
  
  notices = this.noticeService.notices$();
  showModal = this.noticeService.showModal();
  regName = '';
  regCourse = '';
  regNoticeId = 0;

  registerEvent(noticeId: number) {
    this.noticeService.registerForEvent(noticeId, this.regName, this.regCourse);
    this.regName = '';
    this.regCourse = '';
  }
}
