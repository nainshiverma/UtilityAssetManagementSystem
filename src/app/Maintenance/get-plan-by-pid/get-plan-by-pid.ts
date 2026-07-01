import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Plan } from '../model/plan'; 
import { DeleteTaskComponent } from '../delete-task/delete-task';
import { Maintenanceservice } from '../services/maintenanceservice';

@Component({
  
  selector: 'app-get-plan-by-pid',
  standalone: true,
  imports: [CommonModule, RouterLink, DeleteTaskComponent],
  templateUrl: './get-plan-by-pid.html', 
  styleUrl: './get-plan-by-pid.css'
})
export class GetPlanByPidComponent implements OnInit {
  planId!: number;
  plan: Plan | null = null;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private maintenanceservice:Maintenanceservice,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.planId = Number(params.get('id'));
      if (this.planId) {
        this.fetchPlanDetails();
      }
    });
  }

  fetchPlanDetails() {
  
    this.loading = true;
    this.errorMessage = '';
    
    this.maintenanceservice.getPlanById(this.planId)
      .subscribe({
        next: (data) => {
          this.plan = data;
          this.loading = false;
        },
        error: (err) => {
          this.plan = null;
          this.loading = false;
          this.errorMessage = `Plan ID #${this.planId} not found in system storage database.`;
        }
      });
  }

  goToUpdatePage(id: number) {
    this.router.navigate(['/admin-dashboard/update-plan', id]);
  }

  handleTaskDeleted(deletedTaskId: number) {
    if (this.plan && this.plan.tasks) {
      this.plan.tasks = this.plan.tasks.filter(task => task.taskID !== deletedTaskId);
    }
  }
}

