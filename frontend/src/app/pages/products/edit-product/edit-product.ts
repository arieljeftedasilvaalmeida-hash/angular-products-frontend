import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css',
})
export class EditProduct implements OnInit {

  // ID do produto
  id!: number;

  //campos do formulário
  title = '';
  price = 0;
  description = '';
  category = '';
  imageBase64 = '';
  status = 'ANUNCIADO';

  constructor(
    private http: HttpClient,          
    private route: ActivatedRoute,     
    private router: Router             
  ) {}

  //executa quando a tela abre
  ngOnInit() {

    //pega o ID da URL
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    // busca o produto na API
    this.buscarProduto();
  }

  //busca produto pelo ID
  buscarProduto() {

    //pega o token salvo no navegador
    const token = localStorage.getItem('token');

    //cria header com autenticação
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    // requisição GET
    this.http.get(`http://localhost:8080/api/v1/products/${this.id}`, { headers })
      .subscribe({

        next: (res: any) => {

          console.log('Produto encontrado:', res);

          //preenche o formulário com dados da API
          this.title = res.title;
          this.price = res.price;
          this.description = res.description;
          this.category = res.category;
          this.imageBase64 = res.imageBase64;
          this.status = res.status;
        },

        error: (err) => {
          console.error('Erro ao buscar produto:', err);
          alert('Erro ao carregar produto');
        }
      });
  }

  //executa ao enviar o formulário
  onSubmit(event: Event) {

    event.preventDefault();

    //pega token
    const token = localStorage.getItem('token');

    //autenticação
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    //objeto que será enviado para API
    const body = {
      title: this.title,
      price: this.price,
      description: this.description,
      category: this.category,
      imageBase64: this.imageBase64,
      status: this.status
    };

    //atualizar produto
    this.http.put(`http://localhost:8080/api/v1/products/${this.id}`, body, { headers })
      .subscribe({

        // sucesso
        next: () => {
          console.log('Produto atualizado!');
          alert('Produto atualizado com sucesso!');

          // volta para lista
          this.router.navigate(['/products']);
        },

        // erro
        error: (err) => {
          console.error('Erro ao atualizar produto:', err);
          alert('Erro ao atualizar produto');
        }
      });
  }
  //voltar para lista
  voltarLista(){
    this.router.navigate(['/products']);
  }
}
