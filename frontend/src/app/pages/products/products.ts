import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { AuthService } from '../../services/auth.service';

// decorator do componente
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {

  // lista de produtos
  products: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
    private authService: AuthService
  ) {}

  // executa ao carregar a página
  ngOnInit() {
    this.getProducts();
  }

  // buscar produtos
  getProducts() {

    const token = this.authService.obterToken();

    // se não tiver token manda pro login
    if (!token) {
      alert('Usuário não autenticado');
      this.router.navigate(['/login']);
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get('http://localhost:8080/api/v1/products', { headers })
      .subscribe({

        next: (response: any) => {
          console.log('Produtos:', response);

          // ajuste caso sua API retorne diferente
          this.products = response.data ?? response;
        },

        error: (error) => {
          console.error('Erro ao buscar produtos:', error);

          if (error.status === 403) {
            alert('Acesso negado - token inválido ou expirado');

          } else {
            alert('Erro ao carregar produtos');
          }
        }
      });
  }

  // ir para tela de criar produto
  irParaCriar() {
    this.router.navigate(['/products/create']);
  }

  // ir para editar produto
  editarProduto(id: number) {
    this.router.navigate([`/products/edit/${id}`]);
  }

  //deletar produto
  deletarProduto(id: number) {

    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    //confirmação (boa prática)
    const confirmar = confirm('Tem certeza que deseja deletar?');

    if(!confirmar) return;

    this.http.delete(`/api/v1/products/${id}`, { headers })
      .subscribe(() => {
        alert('Produto deletado com sucesso!');

        //atualiza a lista sem precisar recarregar a página
        this.getProducts();
      }, (error) => {
        console.error('Erro ao deletar produto:', error);
        alert('Erro ao deletar produto');
      });
  }
  //voltar para lista
    voltarHome(){
      this.router.navigate(['/home']);
    }
}