import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    //salvar token
    salvarToken(token: string): void {
        localStorage.setItem('token', token);
    }

    //pegar token
    obterToken(): string | null {
        return localStorage.getItem('token');
    }

    //logout
    logout(): void{
        localStorage.removeItem('token');
    }
}