import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contac } from './pages/contac/contac';
import { Produc } from './pages/produc/produc';

export const routes: Routes = [
    {path: "", component: Home },
    {path: "home", component: Home },
    {path: "about", component: About },
    {path: "contac", component: Contac},
    {path: "produc", component: Produc},
];
