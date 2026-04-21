import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { CreateProduct } from './pages/products/create-product/create-product';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    //tela de login
    { path: 'login', component: Login },

    //tela inicial (home)
    { path: 'home', component: Home, canActivate: [authGuard] },

    //tela dos produtos
    { path: 'products', component: Products, canActivate: [authGuard]},

    //tela de criar produtos
    { path: 'products/create', component: CreateProduct, canActivate: [authGuard]},
    
    //redireciona qualquer rota vazia para login
    { path: '', redirectTo: 'login', pathMatch: 'full'},

    //qualquer rota inválida volta para o login
    { path: '**', redirectTo: 'login'}
];
