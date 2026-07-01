import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Asset } from '../model/asset';
import { Plan } from '../model/plan';
import { Task } from '../model/task';

@Injectable({
  providedIn: 'root',
})
export class Maintenanceservice {
  private planApiUrl = 'http://localhost:5110/api/maintenanceplans';
  private assetApiUrl = 'http://localhost:5084/api/assets';
  private taskApiUrl = 'http://localhost:5110/api/MaintenanceTasks';


    constructor(private client: HttpClient) {}

  getAssets(): Observable<Array<Asset>> {
    return this.client.get<Array<Asset>>(this.assetApiUrl);
  }

  getPlans(): Observable<Plan[]> {
    return this.client.get<Plan[]>(this.planApiUrl);
  }

  
  getPlanById(id: number): Observable<Plan> {
    return this.client.get<Plan>(`${this.planApiUrl}/${id}`);
  }

  createPlan(plan: Plan): Observable<any> {
    return this.client.post(this.planApiUrl, plan);
  }


  updatePlan(id: number, planPayload: any): Observable<any> {
    return this.client.put(`${this.planApiUrl}/${id}`, planPayload);
  }

  getAllTasks(): Observable<any[]> {
    return this.client.get<any[]>(`${this.taskApiUrl}/all`);
  }

 
  createTask(task: Task): Observable<any> {
    return this.client.post(this.taskApiUrl, task);
  }

 
  deleteTask(id: number): Observable<any> {
    return this.client.delete(`${this.taskApiUrl}/${id}`);
  }

}
