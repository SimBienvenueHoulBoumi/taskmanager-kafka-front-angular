import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../../core/services/task.service';
import { Task, TaskRequest } from '../../../core/models/task.model';
import { EMPTY } from 'rxjs';
import { catchError, takeUntil, tap } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-task-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './task-dialog.component.html',
  styleUrls: ['./task-dialog.component.css'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskDialogComponent implements OnInit, OnDestroy {
  @Input() data: Task | null = null;
  @Output() close = new EventEmitter<boolean>();
  
  public readonly taskForm: FormGroup;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly taskService: TaskService
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      status: ['PENDING']
    });
  }

  ngOnInit(): void {
    if (this.data) {
      this.taskForm.patchValue({
        title: this.data.title,
        description: this.data.description || '',
        status: this.data.status
      });
    }
  }

  public onSave(): void {
    if (this.taskForm.valid) {
      const taskData: TaskRequest = {
        title: this.taskForm.value.title as string,
        description: this.taskForm.value.description as string | undefined,
        status: this.taskForm.value.status as TaskRequest['status'] | undefined
      };

      if (this.data) {
        this.taskService.updateTask(this.data.id, taskData)
          .pipe(
            takeUntil(this.destroy$),
            tap((): void => this.close.emit(true)),
            catchError(() => {
              console.error('Erreur lors de la modification');
              return EMPTY;
            })
          )
          .subscribe();
      } else {
        this.taskService.createTask(taskData)
          .pipe(
            takeUntil(this.destroy$),
            tap((): void => this.close.emit(true)),
            catchError(() => {
              console.error('Erreur lors de la création');
              return EMPTY;
            })
          )
          .subscribe();
      }
    }
  }

  public onCancel(): void {
    this.close.emit(false);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
