import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { User, UserRequest } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private readonly api: ApiService) {}

  getAllUsers(): Observable<User[]> {
    return this.api.get<User[]>('/users');
  }

  getUserById(id: number): Observable<User> {
    return this.api.get<User>(`/users/${id}`);
  }

  getCurrentUser(): Observable<User> {
    return this.api.get<User>('/users/me');
  }

  createUser(user: UserRequest): Observable<User> {
    return this.api.post<User>('/users', user);
  }

  updateUser(id: number, user: UserRequest): Observable<User> {
    return this.api.put<User>(`/users/${id}`, user);
  }

  updateCurrentUser(user: UserRequest): Observable<User> {
    return this.api.put<User>('/users/me', user);
  }

  deleteUser(id: number): Observable<void> {
    return this.api.delete<void>(`/users/${id}`);
  }

  deleteCurrentUser(): Observable<void> {
    return this.api.delete<void>('/users/me');
  }
}

