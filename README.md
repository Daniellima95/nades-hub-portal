# Nades Hub — Portal oficial

Portal inicial do Nades Hub, feito com Next.js e preparado para deploy na Vercel.

## Requisitos
- Node.js 20.9 ou superior
- npm

## Rodar localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000.

## Configurar o download
1. Publique o APK estável em uma GitHub Release.
2. Copie o link permanente de download do asset APK.
3. Crie as variáveis de ambiente na Vercel (e localmente em `.env.local`):
   - `NEXT_PUBLIC_DOWNLOAD_URL`: URL direta do APK.
   - `NEXT_PUBLIC_APP_VERSION`: versão exibida no portal.
4. Faça novo deploy.

Enquanto o APK novo não estiver pronto, o botão mostra **Download em breve**. Não publique um link de teste ou uma versão antiga por engano.

## Publicar na Vercel
1. Envie esta pasta para um repositório GitHub.
2. Na Vercel, escolha **Add New → Project** e importe o repositório.
3. Mantenha o framework como **Next.js** e use os padrões de build.
4. Faça Deploy. A Vercel fornecerá um endereço gratuito `*.vercel.app`.

## Estrutura
- `src/app/page.tsx`: página inicial e seções do portal.
- `src/app/globals.css`: identidade visual e responsividade.
- `src/app/layout.tsx`: metadados e idioma.
- `.env.example`: exemplo das configurações do download.

## Próximas etapas
- Receber logo oficial e capturas de tela após o redesign do app.
- Definir links oficiais de Discord e suporte.
- Ligar a área de notícias a uma fonte/editorial confiável.
- Automatizar versão e APK usando GitHub Releases quando o fluxo estiver definido.
