import { Router } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home {

  //guarda o token para exibir na tela
  token: string | null = '';

  constructor(private router: Router){
    //pega o token salvo no login
    this.token = localStorage.getItem('token');
  }

  //função de logout
  logout(){
    //remove o token do navegador
    localStorage.removeItem('token');

    //voltar para login
    this.router.navigate(['/login']);
  }

  //função para ir para os produtos
  irParaProdutos(){
    this.router.navigate(['/products']);
  }

}
