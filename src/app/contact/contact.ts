import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContactForm } from './contact-form/contact-form';
import { ContactInfo } from './contact-info/contact-info';

@Component({
  selector: 'app-contact',
  imports: [RouterOutlet , ContactForm , ContactInfo],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

}
