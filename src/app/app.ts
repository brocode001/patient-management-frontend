import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Patientcomponent } from "./patientcomponent/patientcomponent";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Patientcomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('patient-management');
}
