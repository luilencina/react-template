# Landing Page em React

Landing page responsiva desenvolvida com React para apresentar uma marca, seus serviços e informações de contato. O projeto reúne navegação por seções, alternância de tema e uma página de formulário, com conteúdo e identidade visual fáceis de personalizar.

## ✨ Destaques

- Layout responsivo com seções de início, sobre, serviços, diferenciais, equipe, galeria e contato.
- Navegação entre seções com rolagem suave e suporte a links diretos.
- Menu adaptado para dispositivos móveis.
- Alternância entre tema claro e escuro, com preferência salva no navegador.
- Componentes reutilizáveis, incluindo um botão configurável.
- Conteúdo da landing page centralizado em JSON para facilitar a personalização.

## 🧰 Tecnologias

- React 17
- React Router 6
- Bootstrap e CSS
- EmailJS (integração do formulário)

## 🚀 Começando

Requisitos: Node.js e npm instalados.

```bash
# Instalar as dependências
npm install

# Iniciar o servidor de desenvolvimento
npm start
```

O projeto estará disponível em `http://localhost:3000`.

Para gerar a versão de produção:

```bash
npm run build
```

## 🚀 Publicação no GitHub Pages

O workflow em `.github/workflows/deploy.yml` publica o site automaticamente quando há um push para `main`. Também é possível iniciar a publicação manualmente pela aba **Actions** do repositório.

Na primeira configuração, em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como fonte de publicação. O workflow configura o caminho base do repositório e inclui um fallback para permitir abrir diretamente as rotas da aplicação.

## 🗺️ Rotas

| Caminho | Página |
| --- | --- |
| `/` | Landing page |
| `/inicio` | Landing page, com acesso direto ao início |
| `/workforus` | Página de formulário |

## 🎨 Personalização

- **Textos e dados:** edite `src/data/data.json`.
- **Cores dos temas:** ajuste as variáveis CSS em `public/css/theme.css`.
- **Imagens:** substitua os arquivos em `public/img/` e atualize seus caminhos nos componentes.
- **Seções e navegação:** consulte `src/pages/landing/sections/` e `src/components/layout/navigation.jsx`.

O conteúdo inicial inclui textos e dados demonstrativos; substitua-os pelos materiais do seu projeto antes de publicar.

### Formulário de contato

A página de formulário usa EmailJS. Antes de utilizá-la, configure suas credenciais e identificadores de serviço no arquivo `src/pages/formsend.jsx`, substituindo os valores de exemplo (`YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID` e `YOUR_PUBLIC_KEY`). Não publique credenciais privadas no repositório.

## 📁 Estrutura

```text
src/
├── App.jsx
├── components/
│   ├── layout/
│   │   └── navigation.jsx
│   └── ui/
│       └── button.jsx
├── data/
│   └── data.json
└── pages/
    ├── formsend.jsx
    └── landing/
        ├── landing.jsx
        └── sections/
```
