# Relatório de TI · Bem Nutri

Painel de chamados e custos de TI (React + MUI), publicado como um único `index.html` estático.

## Atualizar os dados
1. Edite `fonte/src/data.js` (chamados, custos, atrasos, compras).
2. Gere o HTML novo:
   ```bash
   cd fonte
   npm install
   npm run build   # gera ../index.html
   ```
3. Faça commit e push. A Vercel publica sozinha.

## Status dos chamados
`ok` (resolvido) · `parcial` · `aberto` · `enc` (encaminhado) · `sem` (sem desfecho registrado)

> Repositório privado: contém valores financeiros da empresa.
