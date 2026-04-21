# Sistema de Gerenciamento de Produtos - Frontend

Este projeto é um frontend desenvolvido em **Angular** para gerenciamento de produtos, consumindo uma API REST.

---

## Funcionalidades

- Login com autenticação via token
- Listagem de produtos
- Criação de produtos
- Edição de produtos
- Exclusão de produtos
- Layout responsivo

---

## Tecnologias utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- RxJS
- Angular Router
- HttpClient

---

## Como instalar as dependências

Antes de tudo, certifique-se de ter instalado:

- Node.js (versão LTS recomendada)
- Angular CLI

Para instalar o Angular CLI globalmente:

```bash
npm install -g @angular/cli
```

Depois, dentro da pasta do projeto, instale as dependências:

```bash
npm install
```

---

## Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/arieljeftedasilvaalmeida-hash/angular-products-frontend.git
```

### 2. Acessar a pasta do projeto

```bash
cd angular-products-frontend
```

### 3. Instalar dependências

```bash
npm install
```

### 4. Rodar o projeto

```bash
ng serve --port 4200
```

O projeto ficará disponível em:

http://localhost:4200

---

## Decisões técnicas relevantes

Durante o desenvolvimento, foram tomadas as seguintes decisões:

### Arquitetura modular
O projeto foi estruturado de forma modular para facilitar manutenção e escalabilidade.

### Componentização
A interface foi dividida em componentes reutilizáveis para melhorar organização e reaproveitamento de código.

### Services para API
Toda comunicação com o backend foi centralizada em services utilizando HttpClient.

### Angular Router
Utilizado para navegação entre páginas de forma SPA (Single Page Application).

### RxJS
Utilizado para manipulação de dados assíncronos e chamadas HTTP.

---

## ⚠️ Integração com backend e autenticação

Durante a integração com o backend, foi identificado um problema recorrente de autenticação retornando erro 403 (Forbidden) nas requisições protegidas.

Foram realizados diversos testes para investigação do problema, incluindo:

- Validação das requisições diretamente no navegador (DevTools)
- Testes de chamadas HTTP no frontend com diferentes configurações de headers
- Verificação e revalidação do token JWT utilizado na autenticação
- Utilização da ferramenta Insomnia para testes manuais das rotas da API

Mesmo com a utilização de um token considerado válido, o backend continuou recusando as requisições com erro 403, indicando possível problema na configuração de autorização ou validação de permissões no lado do servidor.

Dessa forma, foi concluído que a inconsistência está relacionada ao backend (controle de autenticação/autorização da API), não sendo possível resolver apenas no frontend.

---

## Autor

Desenvolvido por Ariel Jefte
