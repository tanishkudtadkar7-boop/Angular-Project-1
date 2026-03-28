import { Injectable, signal, computed } from '@angular/core';

export interface AttendanceRecord {
  id: number;
  subject: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
  totalClasses: number;
  attended: number;
  percentage: string;
}

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {
  private attendanceData = signal<AttendanceRecord[]>([
    { 
      id: 1, 
      subject: 'Web Development', 
      date: '2024-10-01', 
      status: 'Present', 
      totalClasses: 25, 
      attended: 22, 
      percentage: '88%'
    },
    { 
      id: 2, 
      subject: 'Data Structures', 
      date: '2024-10-01', 
      status: 'Present', 
      totalClasses: 25, 
      attended: 20, 
      percentage: '80%'
    },
    { 
      id: 3, 
      subject: 'Database Systems', 
      date: '2024-10-01', 
      status: 'Absent', 
      totalClasses: 25, 
      attended: 18, 
      percentage: '72%'
    },
    { 
      id: 4, 
      subject: 'Operating Systems', 
      date: '2024-10-01', 
      status: 'Late', 
      totalClasses: 25, 
      attended: 21, 
      percentage: '84%'
    },
    { 
      id: 5, 
      subject: 'Software Engineering', 
      date: '2024-10-01', 
      status: 'Present', 
      totalClasses: 25, 
      attended: 24, 
      percentage: '96%'
    }
  ]);

  records$ = this.attendanceData.asReadonly();

  overallAttendance = computed(() => {
    const totalAttended = this.attendanceData().reduce((sum, r) => sum + r.attended, 0);
    const totalClasses = this.attendanceData().reduce((sum, r) => sum + r.totalClasses, 0);
    return totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;
  });

  getStatusColor(status: string): string {
    switch (status) {
      case 'Present': return '#4CAF50';
      case 'Absent': return '#F44336';
      case 'Late': return '#FF9800';
      default: return '#9E9E9E';
    }
  }
}

