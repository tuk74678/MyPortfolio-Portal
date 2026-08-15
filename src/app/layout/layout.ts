import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {Header} from './header/header';
import {Footer} from './footer/footer';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Header, Footer],
  template:
    `
    <div class="main-container">
      <app-header/>
      <main class="main-content">
        <router-outlet/>
      </main>
      <app-footer/>
    </div>
    `,
  styleUrls: ['./layout.css'],
})
export class Layout {}
