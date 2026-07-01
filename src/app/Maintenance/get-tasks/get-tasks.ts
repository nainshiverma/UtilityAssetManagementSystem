import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../model/task';
import { Maintenanceservice } from '../services/maintenanceservice';

@Component({
  selector: 'app-get-tasks',
  imports: [CommonModule],
  templateUrl: './get-tasks.html',
  styleUrl: './get-tasks.css',
})
export class GetTasks implements OnInit {
  allTasks: Array<Task> = [];

  constructor(private maintenanceservice:Maintenanceservice,
    
  ) {}

  ngOnInit() {

    this.maintenanceservice.getAllTasks()
      .subscribe({
        next: (response) => {
        
         this.allTasks = response.map(item => ({
          taskID: item.taskID,                 
          description: item.description,      
          estimatedHours: item.estimatedHours  
        }));
         
        },
        error: (err) => {
          console.error(err);
          alert("Error fetching tasks");
        }
      });
  }
}