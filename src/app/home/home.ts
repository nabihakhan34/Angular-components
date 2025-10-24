import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Section } from './section/section';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet , Header , Section],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
