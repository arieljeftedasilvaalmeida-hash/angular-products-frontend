import { inject } from '@angular/core';
import { Router, CanActivateFn} from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

    //injeta o Router
    const router = inject(Router);

    //pega o token
    const token = localStorage.getItem('token');

    //se tiver token
    if(token){
        return true; //deixar acessa
    }else{
        //voltar para o login
        router.navigate(['/login']);

        return false;
    }
}