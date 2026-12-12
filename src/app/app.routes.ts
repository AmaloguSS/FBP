import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cases } from './pages/cases/cases';
import { Pll1 } from './pages/pll-1/pll-1';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'fbp', component: Cases },
    { path: 'pll1', component: Pll1}
];
