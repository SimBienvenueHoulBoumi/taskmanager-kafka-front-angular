export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ROLE_ADMIN' | 'ROLE_USER';
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  role?: 'ROLE_ADMIN' | 'ROLE_USER';
}

export interface RegisterRequest {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface UserRequest {
  email: string;
  firstName: string;
  lastName: string;
  password?: string;
  active?: boolean;
}

