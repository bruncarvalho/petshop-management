# Petshop Management

Sistema de gerenciamento de agendamentos para pet shops, desenvolvido a partir do levantamento de requisitos de um estabelecimento real.

## Como rodar

Você precisa do Git e do Node.js 22.9.0 ou superior com npm.

1. Clone o repositório e entre na pasta do projeto.

   ```bash
   git clone https://github.com/bruncarvalho/petshop-management.git
   cd petshop-management
   ```

2. Instale as dependências e inicie o servidor em modo de desenvolvimento.

   ```bash
   npm install
   npm run dev
   ```

3. Com o servidor em execução, abra [http://localhost:3000/health](http://localhost:3000/health) no navegador. Se a API estiver funcionando, você verá `{"status":"ok"}`.

A porta padrão é `3000`. Para usar outra porta, execute o comando abaixo na raiz do projeto se ainda não tiver um arquivo `.env`.

```bash
cp .env.example .env
```

Altere o valor de `PORT` no arquivo `.env` e reinicie o servidor. Use a nova porta na URL de verificação.

Para encerrar o servidor, pressione `Ctrl+C` no terminal.

## Objetivo

Centralizar o gerenciamento de agendamentos, substituindo os registros manuais em caderno, facilitando a consulta de informações e evitando conflitos de horários.

## Funcionalidades previstas

- Cadastro de clientes.
- Criação de agendamentos.
- Consulta de agendamentos.
- Reagendamento.
- Cancelamento de agendamentos.
- Validação de disponibilidade de horários.
- Registro de questionários.

## Documentação

- [Levantamento de requisitos e regras de negócio](./docs/requirements.md)
