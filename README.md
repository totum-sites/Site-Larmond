# L'Armond Odontologia

Site institucional premium da clínica odontológica L'Armond, localizada em Governador Valadares, Minas Gerais.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- GSAP (animações de scroll)
- Framer Motion
- Lucide React (ícones)

## Estrutura do Projeto

```
├── public/
│   └── images/           # Imagens estáticas (logo, equipe, serviços, etc.)
├── src/
│   ├── sections/         # Seções da página (Hero, Clinic, Team, Services, etc.)
│   ├── hooks/            # Hooks customizados (scroll animation)
│   ├── components/ui/    # Componentes shadcn/ui
│   ├── App.tsx           # Componente principal
│   └── main.tsx          # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vercel.json           # Configuração do Vercel (SPA rewrite)
```

## Como Rodar Local

```bash
npm install
npm run dev
```

## Build para Produção

```bash
npm run build
```

Os arquivos prontos ficam na pasta `dist/`.

---

## Deploy na Vercel (passo a passo)

### 1. Criar repositório no GitHub

```bash
git init
git add .
git commit -m "Primeiro commit - L'Armond Odontologia"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/larmond-odontologia.git
git push -u origin main
```

### 2. Conectar na Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login com sua conta do GitHub
2. Clique em **"Add New Project"**
3. Selecione o repositório `larmond-odontologia`
4. A Vercel detecta automaticamente o framework (Vite)
5. Clique em **"Deploy"**

### 3. Configurar domínio personalizado (larmond.com.br)

1. No dashboard do projeto, vá em **Settings > Domains**
2. Adicione `larmond.com.br`
3. A Vercel fornecerá registros DNS para configurar:
   - Para **Registro.br** (ou outro provedor): configure o DNS tipo `A` apontando para o IP da Vercel, ou `CNAME` para `cname.vercel-dns.com`
4. Aguarde a propagação do DNS (pode levar até 24h)

### 4. Redeploy automático

A cada `git push` na branch `main`, a Vercel faz o deploy automaticamente.

---

## Conteúdo e Assets

- **Logo:** Arquivos PNG em `/public/images/logo-dark.png`, `logo-light.png`, `logo-circular.png`
- **Endereço:** Rua Barão do Rio Branco, 480 - Centro, Governador Valadares, MG
- **WhatsApp:** (33) 98801-1190
- **Instagram:** [@larmondodontologia](https://www.instagram.com/larmondodontologia/)
