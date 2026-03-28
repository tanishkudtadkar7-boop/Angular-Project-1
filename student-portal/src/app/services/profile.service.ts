import { Injectable, signal } from '@angular/core';

interface ProfileSection {
  title: string;
  data: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private profileData = signal({
    personal: {
      name: 'Tanish Kudtadkar',
      contact: '9321048959',
      rollNo: '17030',
      course: 'B.Tech Computer Science',
      address: 'Mumbai'
    },
    academics: {
      semester: 'III',
      cgpa: '8.5',
      attendance: '78%',
      totalSubjects: '4',
      backlogs: '2'
    },
    skills: ['Web Development', 'Python Programming', 'Java Programming', 'Core Programming'],
    achievements: ['Hackathon Winner', '1st in National Running Competition', 'Microsoft Data Analytics Workshop']
  });

  get profile$() {
    return this.profileData.asReadonly();
  }
}
