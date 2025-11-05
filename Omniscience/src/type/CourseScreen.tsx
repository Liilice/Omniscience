const STATE_LABELS = {
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  TO_DO: 'To do',
} as const;

export type CourseState = keyof typeof STATE_LABELS;

export type Course = {
  id: number;
  courseId: string;
  courseTitle: string;
  lastUpdated: string;
  percent: number;
  scoreObtained: number;
  position: number;
  registrationDate: string;
  saved: boolean;
  state: CourseState;
};
