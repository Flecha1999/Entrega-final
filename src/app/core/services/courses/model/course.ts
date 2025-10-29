export interface Course {
  id: number;
  description: string;
  name: string;
  beginDate: Date;
  endDate: Date;
  status: CourseStatus;
}

export enum CourseStatus {
  SCHEDULED = 'SCHEDULED',
  STARTED = 'STARTED',
  COMPLETED = 'COMPLETED'
}   

export const courseColumns: string[] = ['id', 'name', 'description', 'beginDate', 'endDate', 'status'];