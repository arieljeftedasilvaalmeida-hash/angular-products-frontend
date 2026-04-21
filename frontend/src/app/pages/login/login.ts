import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  //guardar o email e a senha
  email: string = '';
  password: string = '';

  //injeta o HttpClient
  constructor(private http: HttpClient, private router: Router, private authService: AuthService){}

  //função do botão "Entrar"
  onSubmit(event: Event){
    event.preventDefault();
   
    //objeto que é enviado para API
    const body = {
      email: this.email,
      password: this.password
    };

    //requisição POST para o backend
    this.http.post('/api/v1/auth/login', body).subscribe((response: any) => {

      console.log('Resposta da API:', response);

      //pega o token da resposta
      const token = response.data.token;

      //salva no navegador
      this.authService.salvarToken(token);

      //alerta de "sucesso"
      alert('Login realizado com sucesso!');

      //ir para pagina (home)
      this.router.navigate(['/home']);

    }, (error) => {
      console.error('Erro:', error);
      //alerta de "erro"
      alert('Email ou senha inválidos');
    });
  }
}
