import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ApiService } from './api.service';
import { Task, TaskRequest } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  constructor(private readonly api: ApiService) {}

  getAllTasks(): Observable<Task[]> {
    return this.api.get<Task[]>('/tasks');
  }

  getTaskById(id: number): Observable<Task> {
    return this.api.get<Task>(`/tasks/${id}`);
  }

  createTask(task: TaskRequest): Observable<Task> {
    return this.api.post<Task>('/tasks', task);
  }

  updateTask(id: number, task: TaskRequest): Observable<Task> {
    return this.api.put<Task>(`/tasks/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.api.delete<void>(`/tasks/${id}`);
  }

  startTask(id: number): Observable<Task> {
    // Récupérer d'abord la tâche pour avoir ses informations complètes
    return this.getTaskById(id).pipe(
      switchMap((task: Task) => {
        return this.updateTask(id, {
          title: task.title,
          description: task.description,
          status: 'IN_PROGRESS'
        });
      })
    );
  }

  completeTask(id: number): Observable<Task> {
    // Récupérer d'abord la tâche pour avoir ses informations complètes
    return this.getTaskById(id).pipe(
      switchMap((task: Task) => {
        return this.updateTask(id, {
          title: task.title,
          description: task.description,
          status: 'COMPLETED'
        });
      })
    );
  }

  cancelTask(id: number): Observable<Task> {
    // Récupérer d'abord la tâche pour avoir ses informations complètes
    return this.getTaskById(id).pipe(
      switchMap((task: Task) => {
        return this.updateTask(id, {
          title: task.title,
          description: task.description,
          status: 'CANCELLED'
        });
      })
    );
  }
}

