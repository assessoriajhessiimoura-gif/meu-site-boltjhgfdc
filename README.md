# Bianca Moura - Lash Designer

Site profissional para agendamento de procedimentos de extensão de cílios.

## Características

- Design elegante com cores suaves (lilás claro, cinza suave, marrom capuccino, cinza porcelana e dourado suave)
- Efeitos de balanço interativos nos cartões de serviços
- Formulário de agendamento integrado com WhatsApp
- Totalmente responsivo
- Otimizado para Netlify e GitHub

## Deploy no Netlify

1. Faça o push deste projeto para o GitHub
2. Acesse [netlify.com](https://netlify.com)
3. Clique em "Add new site" > "Import an existing project"
4. Conecte sua conta do GitHub
5. Selecione este repositório
6. O Netlify detectará automaticamente as configurações do `netlify.toml`
7. Clique em "Deploy site"

O site será publicado automaticamente!

## Estrutura de Pastas

```
project/
├── public/           # Imagens dos procedimentos
├── src/
│   ├── components/   # Componentes React
│   ├── App.tsx       # Componente principal
│   └── index.css     # Estilos e animações
├── netlify.toml      # Configuração do Netlify
└── package.json      # Dependências
```

## Desenvolvimento Local

```bash
npm install
npm run dev
```

## Build de Produção

```bash
npm run build
```
