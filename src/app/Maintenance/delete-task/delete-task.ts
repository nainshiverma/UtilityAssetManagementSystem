

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Maintenanceservice } from '../services/maintenanceservice';

@Component({
  selector: 'app-delete-task',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-task.html',
  styleUrl: './delete-task.css'
})
export class DeleteTaskComponent {
  @Input() taskId!: number;
  @Output() deletionSuccessful = new EventEmitter<number>();

  constructor(private maintenanceservice: Maintenanceservice) {}

  confirmAndDelete() {
  

    if (confirm("Are you sure you want to delete this task?")) {
      this.maintenanceservice.deleteTask(this.taskId).subscribe({
        next: () => {
          this.deletionSuccessful.emit(this.taskId);
        },
        error: (err) => {
          console.error("API Deletion failed:", err);
          alert("Could not delete task.");
        }
      });
    }
  }
}