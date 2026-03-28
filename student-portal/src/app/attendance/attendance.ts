import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Header } from '../header/header';
import { AttendanceService, AttendanceRecord } from '../services/attendance.service';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, Header, FormsModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css',
})
export class Attendance {
  attendanceService = inject(AttendanceService);
  
  records = this.attendanceService.records$;

  overallPercentage = this.attendanceService.overallAttendance;

  selectedFilter = 'All';
  filters = ['All', 'Present', 'Absent', 'Late'];

  filteredRecords = computed(() => {
    if (this.selectedFilter === 'All') {
      return this.records();
    }
    return this.records().filter((record: AttendanceRecord) => record.status === this.selectedFilter);
  });

  getStatusColor(status: string) {
    return this.attendanceService.getStatusColor(status);
  }
}

