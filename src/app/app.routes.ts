import { Routes } from '@angular/router';
import { Login } from './Login/login/login';
import { Register } from './Register/register/register';
import { Body } from './Maintenance/body/body';
import { Getplans } from './Maintenance/get-plans/get-plans';
import { AddPlans } from './Maintenance/add-plans/add-plans';
import { UpdatePlan } from './Maintenance/update-plan/update-plan';
import { GetTasks } from './Maintenance/get-tasks/get-tasks';
import { AddTask } from './Maintenance/add-task/add-task';
import { GetPlanByPidComponent } from './Maintenance/get-plan-by-pid/get-plan-by-pid';
import { AddTechnician } from './Technicians/add-technician/add-technician';
import { MainTech } from './Technicians/main-tech/main-tech';
import { ShowWorkorders } from './WorkOrder/components/show-workorders/show-workorders';
import { Navigation } from './Asset/navigation/navigation'; 
import { AddAsset } from './Asset/add-asset/add-asset';
import { ShowAssets } from './Asset/show-assets/show-assets';
import { UpdateAsset } from './Asset/update-asset/update-asset';
import {authGuard} from '../app/Guard/admin-guard';
import { techGuard } from './Guard/technician-guard';
import { ErrorPage } from './Error/error-page/error-page';

export const routes: Routes = [
   
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'admin-dashboard', component: Navigation, canActivate:[authGuard],
        children: [
            { path: '', redirectTo: 'show-asset', pathMatch: 'full' },
            { path: 'add-asset', component: AddAsset },
            { path: 'show-asset', component: ShowAssets },
            { path: 'update-asset/:assetID', component: UpdateAsset },
            
            
            { path: 'maintenance', component: Body, 
              children: [
                { path: '', redirectTo: 'get-plans', pathMatch: 'full' },
                { path: 'get-plans', component: Getplans },
                { path: 'get-plan-by-pid/:id', component: GetPlanByPidComponent }
            ]},
            { path: 'add-plans', component: AddPlans },
            { path: 'get-tasks', component: GetTasks },
            { path: 'update-plan/:assetID', component: UpdatePlan },
            { path: 'add-task/:planId', component: AddTask },
            
          
            { path: 'show-workorders', component: ShowWorkorders },
            
           
            { path: 'technician', component: MainTech },
            { path: 'add-tech', component: AddTechnician }
        ]
    },


    { path: 'technician-dashboard', component: ShowWorkorders ,canActivate:[techGuard]},
    {path:'error',component:ErrorPage},
    {path:'**',redirectTo:'error'}
];