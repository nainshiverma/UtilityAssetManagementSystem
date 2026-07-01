import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Plan } from '../model/plan';
import { Asset } from '../model/asset';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Maintenanceservice } from '../services/maintenanceservice';
 
@Component({
  selector: 'app-add-plans',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-plans.html',
  styleUrl: './add-plans.css',
})
export class AddPlans implements OnInit {
  p: Plan = new Plan();
  assetList: Asset[] = [];
 
  frequencies: string[] = ['Weekly', 'Quarterly', 'Half-Yearly', 'Yearly', 'Monthly'];
 
  @Output() planAddedSuccessfully = new EventEmitter<void>();
 
  constructor(private maintenanceservice:Maintenanceservice) {}
 
  ngOnInit() {
  
 
    this.maintenanceservice.getAssets().subscribe({
      next: (data: Asset[]) => {
        this.assetList = data;
      },
      error: (err) => { console.error("Error fetching assets:", err); }
    });
  }
 
  
  onAssetIdChange() {

    const selectedAsset = this.assetList.find(asset => asset.assetID === Number(this.p.assetID));
   
    if (selectedAsset) {
      this.p.type = selectedAsset.type;
      this.p.name = selectedAsset.name;
    } else {
      this.p.type = '';
      this.p.name = '';
    }
  }
 
  Addplan() {
    this.maintenanceservice.createPlan(this.p).subscribe({
      next: (c) => {
        alert('Plan Added Successfully!');
        this.p = new Plan();
        this.planAddedSuccessfully.emit();
      },
      error: (error) => console.log(error)
    });
  }
}
   











