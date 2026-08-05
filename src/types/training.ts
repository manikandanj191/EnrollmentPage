export interface Training {
  id: number;
  employeeName: string;
  courseName: string;
  trainer: string;
  enrollmentDate: string;
  progress: number;
  completionStatus: "Not Started" | "In Progress" | "Completed";
}