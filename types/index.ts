export interface User {
  id: string;
  name: string;
  email: string;
  role: 'educator' | 'admin';
}

export interface Student {
  _id: string;
  firstName: string;
  lastName: string;
  dob: string;
  grade: string;
  notes: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: 'educator' | 'admin';
}

export interface CreateStudentRequest {
  firstName: string;
  lastName: string;
  dob: string;
  grade: string;
  notes: string;
}