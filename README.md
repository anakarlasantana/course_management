# 🚀 Plataforma de Gerenciamento de Cursos (Full-Stack)

Seja bem-vindo(a) à solução desenvolvida para a etapa de Avaliação Prática (Desenvolvedor Full-Stack Júnior - React + Node).

Este projeto é uma plataforma completa para o **Gerenciamento de Cursos, Pessoas e Inscrições**, seguindo uma arquitetura modular e separada em dois serviços: **Backend (API)** e **Frontend (Web Interface)**.

## ✨ Visão Geral da Solução

O sistema foi dividido em dois repositórios (Monorepo Lógico) para simular um ambiente de produção real e garantir a separação clara de responsabilidades:

| Repositório | Descrição | Tecnologias Chave |
| :--- | :--- | :--- |
| **`course_management_api`** | API RESTful responsável pela lógica de negócio e persistência de dados. | **Node.js, Express, TypeScript, Prisma, Zod.** |
| **`course_management_web`** | Interface Web moderna, responsável pela interação com o usuário. | **React.js, TypeScript, Redux Toolkit, React Query, Tailwind CSS.** |

---

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologia Principal | Estrutura/Ferramentas |
| :--- | :--- | :--- |
| **Backend** | **Node.js** (Express) | **TypeScript**, **Prisma** (ORM), **PostgreSQL**, **Zod** (Validação), **Swagger** (Documentação API) |
| **Frontend** | **React.js** (Vite) | **TypeScript**, **Redux Toolkit** (Estado Global), **React Query** (Cashing), **React Hook Form** + **Yup** (Formulários), **Tailwind CSS** |

---

## ⚙️ Como Executar o Sistema

Para rodar o projeto, é necessário inicializar o backend e o frontend em ordem.

### Pré-requisitos

* **Node.js (v18+)** e **npm** (ou yarn).
* **PostgreSQL** rodando em sua máquina ou via Docker.

### 1. Inicialização do Backend (`course_management_api`)

O Backend é o primeiro a ser iniciado para servir a API.

1.  **Acesse o diretório:**
    ```bash
    cd course_management_api
    ```

2.  **Instale as dependências:**
    ```bash
    npm install # ou yarn
    ```

3.  **Configuração do Banco de Dados (.env):**
    Crie um arquivo `.env` na raiz do backend e configure a conexão com seu PostgreSQL.
    ```
    DATABASE_URL="postgresql://postgres:admin@localhost:5432/course_management_db?schema=public”
    ```
    *(Ajuste o usuário, senha e porta conforme necessário.)*

4.  **Aplique a Modelagem e Geração do Schema:**
    Esta etapa cria as tabelas no seu banco de dados e gera os tipos do Prisma.
    ```bash
    npx prisma migrate dev --name init 
    npx prisma generate
    ```

5.  **Inicie o Servidor da API:**
    ```bash
    npm run dev
    ```
    O servidor estará rodando em **`http://localhost:3333`**. A documentação da API (Swagger) está disponível em **`http://localhost:3333/api-docs`**.

### 2. Inicialização do Frontend (`course_management_web`)

O Frontend irá consumir a API rodando na porta `3333`.

1.  **Acesse o diretório:**
    ```bash
    cd ../course_management_web
    ```

2.  **Instale as dependências:**
    ```bash
    npm install # ou yarn
    ```

3.  **Configuração da API (.env):**
    O arquivo `.env` já deve estar configurado para a porta correta:
    ```
    VITE_API_URL="http://localhost:3333"
    ```

4.  **Inicie a Aplicação Web:**
    ```bash
    npm run dev
    ```
    A interface estará acessível em **`http://localhost:5173`** (verifique o terminal para a porta exata do Vite).

---

## 📝 Decisões de Arquitetura e Implementação

### Backend: Organização e Modelagem

| Ponto | Detalhe da Implementação | Requisito Atendido |
| :--- | :--- | :--- |
| **Estrutura** | Arquitetura em **camadas modulares** (`Controller`, `Service`, `Repository`) para cada feature (`person`, `course`, `registration`). | Clareza e Organização |
| **Validação** | Uso de **Zod** para validar o corpo das requisições (payloads), garantindo que apenas dados válidos cheguem ao `Service`. | Validação de Dados |
| **Modelagem** | **Prisma** e **PostgreSQL** com chaves primárias/estrangeiras e restrições de integridade (`unique`, `not null`). | Persistência e Integridade |
| **Respostas API** | Uso de **Status HTTP adequados** (ex: `201 Created`, `400 Bad Request` em erro de Zod, `404 Not Found`). | API RESTful padronizada |

### Frontend: UX e Gerenciamento de Estado

| Ponto | Detalhe da Implementação | Requisito Atendido |
| :--- | :--- | :--- |
| **Gestão de Dados** | **React Query** centraliza o gerenciamento de chamadas assíncronas, caching, e otimiza a UX com refetching automático. | Loaders e Dados Assíncronos |
| **Formulários** | Combinação de **React Hook Form** e **Yup** para validação robusta e amigável. Implementação de **máscaras** (`react-imask`) para campos como CPF. | Validação de Dados, Código Limpo |
| **Estado Global** | **Redux Toolkit** é usado para gerenciar o estado global de navegação (abas ativas). | Redux para estado global |
| **Componentes** | Componentes reutilizáveis como `TextField`, `Button`, `ModalBase` e `ConfirmationDialog` foram criados para manter a consistência e modularidade. | Componentes Reutilizáveis |
| **Feedback** | `react-toastify` para notificações de sucesso/erro e o **React Query** para exibir loaders transparentes. | Mensagens de Erro/Sucesso |
| **Design** | **Tailwind CSS** para um frontend moderno, responsivo e intuitivo, garantindo boa experiência em dispositivos mobile. | Frontend moderno e Responsivo |

---

## Link do material de apresentação:
https://www.canva.com/design/DAG1sjnG-3M/biMRb9iatnFoSMMl15j5Qg/view?utm_content=DAG1sjnG-3M&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h58db693dc3
