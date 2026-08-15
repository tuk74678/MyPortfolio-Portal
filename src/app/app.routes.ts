import { Routes } from '@angular/router';
import {Home} from './features/home/home';
import {About} from './features/about/about';
import {Experience} from './features/experience/experience';
import {Blog} from './features/blog/blog';
import {Gallery} from './features/gallery/gallery';
import {Contact} from './features/contact/contact';

export const routes: Routes = [
  { path: '', component: Home},
  { path: 'home', redirectTo: 'home', pathMatch: 'full' },
  { path: 'about', component: About},
  { path: 'experience', component: Experience},
  { path: 'blog', component: Blog},
  { path: 'gallery', component: Gallery},
  { path: 'contact', component: Contact},

];
