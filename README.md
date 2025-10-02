# CRUD de Produtos
Projeto de exemplo: Node.js + Express + EJS + MySQL

## Como usar

1. Instale dependências:
   ```
   npm install
   ```

2. Configure o banco de dados em `config/db.js` com suas credenciais MySQL.

3. Crie a tabela `produtos`:
   ```sql
   CREATE TABLE produtos (
     id INT AUTO_INCREMENT PRIMARY KEY,
     nome VARCHAR(255) NOT NULL,
     preco DECIMAL(10,2) NOT NULL
   );
   ```

4. Inicie:
   ```
   npm start
   ```

A aplicação ficará disponível por padrão em http://localhost:3000
