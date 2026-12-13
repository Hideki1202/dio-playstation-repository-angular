import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  links = [
    { label: 'YOUTUBE', url: 'https://www.youtube.com' },
    { label: 'LINKEDIN', url: 'https://www.linkedin.com' },
    { label: 'GITHUB', url: 'https://github.com' }
  ];
}
