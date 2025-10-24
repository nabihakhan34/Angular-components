import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShortIntro } from './short-intro/short-intro';
import { Keys } from './keys/keys';

@Component({
  selector: 'app-about',
  imports: [RouterOutlet , ShortIntro , Keys],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

}
