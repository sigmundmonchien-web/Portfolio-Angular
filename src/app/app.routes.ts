
import { Routes } from '@angular/router';
import { Aboutme } from './components/aboutme/aboutme';
import { Portfolio } from './components/portfolio/portfolio';
import { Services } from './components/services/services';
import { Contact } from './components/contact/contact';
import { Home } from './components/home/home';


export const routes: Routes = [
  
  {path:'home', component: Home},
  {path:'', redirectTo: '/home', pathMatch: 'full' },
  { path: 'about', component: Aboutme },
  { path: 'portfolio', component: Portfolio },
  { path: 'services', component: Services},
  { path: 'contact', component: Contact }
];
