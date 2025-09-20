import { Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { Content } from './content/content';

export const routes: Routes = [
    {path: '', redirectTo: 'auth/login', pathMatch: 'full'},
    {path: 'auth', redirectTo: 'auth/login', pathMatch: 'full'},
    {path: 'auth/login', component: Auth},
    {path: 'auth/signup', component: Auth},
    {path: 'content', component: Content},
];
