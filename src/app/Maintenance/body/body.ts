


import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router'; 
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AddPlans } from '../add-plans/add-plans'; 
import { UpdatePlan } from '../update-plan/update-plan';
import { AddTask } from '../add-task/add-task';

@Component({
  selector: 'app-body',
  standalone: true,
  imports: [RouterLink, RouterOutlet, FormsModule, CommonModule, AddPlans, UpdatePlan, AddTask], 
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {
  searchId: string = '';
  

  showModal: boolean = false;
  showUpdateModal: boolean = false;
  showAddTaskModal: boolean = false;


  planIdToUpdate!: number;
  planIdForTask!: number;

  constructor(private router: Router) {}

 
  executeSearch() {
    if (this.searchId === null || this.searchId === undefined || this.searchId === '') {
      return;
    }

    this.router.navigate(['/admin-dashboard/maintenance/get-plans'], {
      queryParams: { pid: this.searchId }
    });
  }

  openCreatePlanModal() { 
    this.showModal = true; 
  }
  closeModal() { 
    this.showModal = false; 
  }
  onPlanAdded() {
    this.showModal = false;
    this.refreshDashboardList();
  }


  openUpdatePlanModal(planId: number) {
    this.planIdToUpdate = planId;
    this.showUpdateModal = true;
  }
  closeUpdateModal() { 
    this.showUpdateModal = false; 
  }
  onPlanUpdated() {
    this.showUpdateModal = false;
    this.refreshDashboardList();
  }

  
  openAddTaskModal(planId: number) {
    this.planIdForTask = planId;
    this.showAddTaskModal = true;
  }
  closeAddTaskModal() { 
    this.showAddTaskModal = false; 
  }
  onTaskAdded() {
    this.showAddTaskModal = false;
    this.refreshDashboardList();
  }

  toggleModal(modalType: 'create' | 'update' | 'task', isOpen: boolean, id?: number) {
    if (modalType === 'create') this.showModal = isOpen;
    if (modalType === 'update') {
      this.showUpdateModal = isOpen;
      if (id) this.planIdToUpdate = id;
    }
    if (modalType === 'task') {
      this.showAddTaskModal = isOpen;
      if (id) this.planIdForTask = id;
    }
  }


  private refreshDashboardList() {
    this.router.navigate(['/admin-dashboard/maintenance/get-plans'], { 
      queryParams: { refresh: Date.now() }, 
      queryParamsHandling: 'merge' 
    });
  }
}