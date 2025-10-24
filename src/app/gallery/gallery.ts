import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TravelImg } from './travel-img/travel-img';

@Component({
  selector: 'app-gallery',
  imports: [RouterOutlet , TravelImg],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {

}
