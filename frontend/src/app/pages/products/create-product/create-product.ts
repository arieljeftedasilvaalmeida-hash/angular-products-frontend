import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-product',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-product.html',
  styleUrl: './create-product.css',
})
export class CreateProduct {

  //campos do formulário
  title: string = '';
  price: number = 0;
  description: string = '';
  category: string = '';
  imageBase64: string = '';
  status: string = 'ANUNCIADO';

  //injeta dependências
  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  //chamda ao enviar o formulário
  onSubmit(event: Event){
    event.preventDefault(); //evita recarregar página

    //pega token
    const token = localStorage.getItem('token');

    //monta objeto para API
    const body = {
      title: this.title,
      price: this.price,
      description: this.description,
      category: this.category,
      imageBase64: this.imageBase64,
      status: this.status
    };

    //headers com autenticação
    const headers = {
      Authorization: `Bearer ${token}`
    };

    //requisição POST
    this.http.post('http://localhost:8080/api/v1/products', body, { headers }).subscribe((response: any) => {

      console.log('Produto criado:', response);
      
      alert('Produto criado com sucesso!');

      //volta para lista de produtos
      this.router.navigate(['/products']);

    }, (error) => {

      console.error('Erro:', error);

      alert('Erro ao criar produto');

    });
  }
  //voltar para lista
  voltarLista(){
    this.router.navigate(['/products']);
  }
}
