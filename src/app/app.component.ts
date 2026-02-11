import { Component } from '@angular/core';
import { AccessibleAccordionComponent } from './accessible-accordion/accessible-accordion.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AccessibleAccordionComponent],
  template: `<app-accessible-accordion></app-accessible-accordion>`
})
export class AppComponent {}
