import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { AboutMe } from './pages/about-me/about-me';
import { Projects } from './pages/projects/projects';
import { Contact } from './pages/contact/contact';
import { Summary } from './pages/summary/summary';

export const routes: Routes = [
    {path: '', component: Main},
    {path: 'about-me', component: AboutMe},
    {path: 'projects', component: Projects},
    {path: 'contact', component: Contact},
    {path: 'summary', component: Summary},
    {path: '**', redirectTo: ''}
];
