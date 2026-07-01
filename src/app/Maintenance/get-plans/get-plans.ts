import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Plan } from '../model/plan';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { DeleteTaskComponent } from '../delete-task/delete-task';
import { Body } from '../body/body';
import { Maintenanceservice } from '../services/maintenanceservice';
 
@Component({
  selector: 'app-get-plans',
  standalone: true,
  imports: [CommonModule, DeleteTaskComponent],
  templateUrl: './get-plans.html',
  styleUrl: './get-plans.css',
})
export class Getplans implements OnInit {
  allplan: Array<Plan> = [];          
  displayedPlans: Array<Plan> = [];  
 
  constructor(
    private maintenanceservice:Maintenanceservice, 
    private cd: ChangeDetectorRef,  
    private route: ActivatedRoute,   
    private parentBody: Body    
  ) {}
 
  ngOnInit() {

    this.route.queryParams.subscribe(params => {
      const pid = params['pid'];
      this.loadAllPlans(pid);
    });
  }
 

  loadAllPlans(pid?: string) {
  
    this.maintenanceservice.getPlans().subscribe({
      next: (response) => {
        this.allplan = response;

        if (pid) {
          this.displayedPlans = this.allplan.filter(p => p.planID?.toString() === pid.trim());
        } else {
          this.displayedPlans = this.allplan;
        }
       
        this.cd.detectChanges(); 
      },
      error: (error) => {
        alert("Error fetching items: " + JSON.stringify(error));
      }
    });
  }
 
  goToUpdatePage(planId: number) {
    this.parentBody.openUpdatePlanModal(planId);
  }
 
  openAddTaskPopup(planId: number) {
    this.parentBody.openAddTaskModal(planId);
  }
 
  handleTaskDeleted(currentPlan: Plan, deletedTaskId: number) {
    if (currentPlan && currentPlan.tasks) {
      currentPlan.tasks = currentPlan.tasks.filter(task => task.taskID !== deletedTaskId);
      this.cd.detectChanges();
    }
  }
}
 