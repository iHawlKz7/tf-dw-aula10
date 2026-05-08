# TF - Desenvolvimento Web - Aula 10

## 📌 Descrição

Este projeto consiste na implementação de uma API REST em Node.js integrada ao banco de dados PostgreSQL, utilizando Docker Compose e Nginx como proxy reverso.

O objetivo principal da atividade foi criar a rota:

GET /ambiente

Essa rota retorna informações sobre o ambiente em que a aplicação está rodando (local ou Docker), bem como os hosts e portas utilizados.

---

## 🚀 Rota /ambiente

### ▶️ Acesso local

http://localhost:3000/ambiente

Resposta:

```json
{
  "environment": "local",
  "database": {
    "host": "localhost",
    "port": 6789
  },
  "web": {
    "host": "localhost",
    "port": 3000
  }
}
```

---

### 🐳 Acesso via Docker

http://localhost:8080/ambiente

Resposta:

```json
{
  "environment": "docker",
  "database": {
    "host": "postgres_host",
    "port": 5432
  },
  "web": {
    "host": "nodeweb_host",
    "port": 8080
  }
}
```

---

## ⚙️ Instalação e Execução

### 💻 Execução local

```bash
git clone https://github.com/iHawlKz7/tf-dw-aula10
cd tf-dw-aula10
npm install
npm run dev
```

---

### 🐳 Execução com Docker

```bash
docker-compose up --build
```

---

## 🧭 Estrutura do Projeto

- app/Controllers/EnvironmentController.js → lógica da rota /ambiente  
- routes/router.js → definição das rotas  
- docker-compose.yml → configuração dos containers  

---

## 📦 Containers Docker

| Container           | Host           | Porta Interna | Porta Externa |
|--------------------|---------------|--------------|--------------|
| postgres-container | postgres_host | 5432         | 6789         |
| nginx-container    | nginx         | 80           | 8080         |
| nodeweb-container  | nodeweb_host  | 3000         | -            |

---

## 🧠 Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL
- Docker
- Docker Compose
- Nginx