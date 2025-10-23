import { Routes } from '@angular/router';
import { RegisterComponent } from './components/user/register/register.component';
import { AuthComponent } from './components/user/auth/auth.component';
import { UserCardComponent } from './components/user/user-card/user-card.component';
import { CarListComponent } from './components/car/car-list/car-list.component';
import { CarCardComponent } from './components/car/car-card/car-card.component';

export const routes: Routes = [
    { path: 'users/register', component: RegisterComponent },
    { path: 'users/auth', component: AuthComponent },
    { path: 'users/:id', component: UserCardComponent },
    { path: '', component: CarListComponent },
    { path: 'cars/:id', component: CarCardComponent }
];
