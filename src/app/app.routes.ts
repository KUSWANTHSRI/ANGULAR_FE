import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { User } from './user/user';

export const routes: Routes = [
    {path:'login',component:Login},
    { path: 'signup', component: Signup },
    { path: 'user', component: User }
];
