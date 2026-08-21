export type UserRole =
  | "USER"
  | "OWNER"
  | "ADMIN";

export type InstituteStatus =
  | "DRAFT"
  | "PENDING"
  | "APPROVED"
  | "REJECTED";

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};