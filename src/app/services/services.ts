import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TourHotel } from './tour-hotel/tour-hotel';

@Component({
  selector: 'app-services',
  imports: [RouterOutlet , TourHotel ],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {

}
