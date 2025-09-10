export interface Patient {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  contact: Contact[];
  medical_issue: string;
}

export interface Contact {
  address: string | null;
  number: string | null;
  email: string | null;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface ApiResponse {
  patients: Patient[];
  pagination: PaginationInfo;
}

export type SortField = "patient_name" | "age" | "medical_issue";
export type SortOrder = "asc" | "desc";

export interface FilterOptions {
  search: string;
  medicalIssue: string;
  ageRange: {
    min: number;
    max: number;
  };
}
