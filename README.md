# 🧩 Shell App --- Microfrontend Host (Angular 19 + Module Federation)

Este projeto é o **Shell (Host)** de uma arquitetura **Microfrontend**
construída com **Angular 19** e **Module Federation (Webpack)**.

O Shell é responsável por **orquestrar, carregar e proteger** os
microfrontends de forma dinâmica, mantendo cada aplicação
**independente, escalável e desacoplada**.

---

## 🏗️ Arquitetura

Este repositório representa apenas o **Host** da aplicação.

    shell-app (host)
     ├─ mf-login  → Microfrontend de autenticação
     └─ mf-home   → Microfrontend de home/dashboard

Cada microfrontend: - Possui seu próprio repositório - Pode ser
desenvolvido e deployado de forma independente - É carregado
dinamicamente via Module Federation

---

## 🚀 Tecnologias Utilizadas

- Angular 19
- Module Federation (Webpack 5)
- @angular-architects/module-federation
- Standalone Components
- Angular Router
- Guards (Auth / Login)
- HttpClient + Interceptors

---

## 🎯 Responsabilidades do Shell

O Shell atua como **orquestrador** da aplicação:

- 📦 Carregamento dinâmico de microfrontends
- 🔐 Controle de autenticação e autorização
- 🧭 Definição das rotas principais
- 🌐 Configuração global de HTTP e Interceptors
- 🎨 Assets globais compartilhados

---

## 🧭 Rotas do Shell

    /login → mf-login
    /home  → mf-home

- **/login**
  - Carrega o microfrontend de login
  - Protegido por `loginGuard`
- **/home**
  - Carrega o microfrontend home
  - Protegido por `authGuard`

---

## ▶️ Como executar o projeto

### Subir os microfrontends

```bash
ng serve --port 4201 # mf-login
ng serve --port 4202 # mf-home
```

### Subir o Shell

```bash
ng serve --port 4200
```

Acesse:

    http://localhost:4200

---

## 📌 Conceitos Aplicados

- Microfrontend ≠ Lazy Loading
- Isolamento de injetores
- Independência de deploy
- Separação de responsabilidades
- Arquitetura escalável

---

## 👨‍💻 Autor

Thiago Soares
