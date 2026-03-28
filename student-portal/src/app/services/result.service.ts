import { Injectable, signal } from '@angular/core';

interface ResultRow {
  subject: string;
  marks: number;
  grade: string;
}

interface SemesterResult {
  semester: string;
  results: ResultRow[];
}

@Injectable({
  providedIn: 'root'
})
export class ResultService {
  private resultsData = signal<SemesterResult[]>([
    {
      semester: 'I',
      results: [
        { subject: 'C Programming', marks: 88, grade: 'A' },
        { subject: 'Digital Electronics', marks: 75, grade: 'B+' },
        { subject: 'Operating System', marks: 92, grade: 'A+' },
        { subject: 'Discrete Mathematics', marks: 85, grade: 'A' },
        { subject: 'Communication Skills', marks: 85, grade: 'A' }
      ]
    },
    {
      semester: 'II',
      results: [
        { subject: 'C OOPs Concept', marks: 85, grade: 'A' },
        { subject: 'Microprocessor Architecture', marks: 76, grade: 'B+' },
        { subject: 'Web Programming', marks: 98, grade: 'A+' },
        { subject: 'Green Computing', marks: 55, grade: 'B' },
        { subject: 'Numerical Methods', marks: 45, grade: 'C' }
      ]
    }
  ]);

  get results$() {
    return this.resultsData.asReadonly();
  }
}
