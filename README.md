# Desafio Newsletter (Projeto Full Stack)

Este é um projeto prático que simula um sistema completo de inscrição de newsletter. O projeto é dividido em duas partes principais:

1.  **Backend (API)**: Construído com Node.js e Express, responsável por toda a lógica de negócio e persistência de dados.
2.  **Frontend**: Construído com HTML, CSS e JavaScript , focado em replicar o design proposto e consumir a API.

---

## 🛠️ Tecnologias Utilizadas

| Área | Tecnologia | Propósito |
| :--- | :--- | :--- |
| **Backend** | **Node.js** | Ambiente de execução |
| | **Express.js** | Servidor HTTP e roteamento da API |
| | **SQLite3** | Banco de dados SQL leve |
| | **CORS** | Habilitar comunicação entre Front e Back |
| **Frontend** | **HTML5** | Estrutura semântica (`main`, `section`, `aside`) |
| | **CSS3** | Estilização (Flexbox, Variáveis, `@font-face`) |
| | **JavaScript (ES6+)** | Consumo da API (Fetch `async/await`) e manipulação do DOM |
| **Ambiente** | **Git** | Controle de versão (com `.gitignore`) |

---

## 🏁 Como Rodar o Projeto Completo

Para rodar este projeto, você precisará:

### 1. Backend (Servidor da API)

Primeiro, inicie o servidor da API, que rodará na porta `http://localhost:3000`.

```bash
# 1. Navegue até a pasta do backend
cd backend

# 2. Instale as dependências (express, sqlite3, cors)
npm install

# 3. Inicie o servidor
node index.js
```
### 2. Frontend
O Frontend não deve ser aberto diretamente clicando no arquivo `index.html` para que o CORS não dê conflito ao tentar se comunicar com a API.

### Instruções (VS Code + Live Server):
```bash
A forma mais fácil de iniciar a aplicação é usando a extensão "Live Server" do Visual Studio Code.

# 1. Abra a pasta do projeto no VS Code.

# 2. Instale a extensão "Live Server" (de Ritwick Dey), "https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer", caso ainda não a tenha.

# 3. No explorador de arquivos, navegue até frontend/pages, clique com o botão direito no arquivo index.html.

# 4. Selecione "Open with Live Server".

O seu navegador abrirá automaticamente e a aplicação estará pronta para uso.
```
