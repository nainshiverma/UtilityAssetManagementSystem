import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Navigation as AssetNavigation} from './navigation/navigation';



@Component({
  selector: 'app-root',
 imports: [RouterOutlet,AssetNavigation],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
