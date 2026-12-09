# Treino e Alimentação (PWA)

Site estático: não precisa de build. Precisa estar em **HTTPS** pro iPhone instalar e pro modo offline funcionar.

## Publicar (escolha um)

**GitHub Pages**
1. Crie um repositório e suba o conteúdo desta pasta na raiz.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. O endereço fica `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.
   Em conta gratuita, o repositório precisa ser público.

**Netlify Drop** (sem conta Git)
1. Abra app.netlify.com/drop e arraste esta pasta.
2. Use o endereço `https://….netlify.app` que ele gerar.

**Vercel / Cloudflare Pages**: importe a pasta como site estático, sem comando de build.

## Instalar no iPhone
1. Abra o endereço no **Safari** (precisa ser o Safari).
2. Toque em **Compartilhar** → **Adicionar à Tela de Início** → **Adicionar**.
3. Abra pelo ícone: ele roda em tela cheia e funciona offline depois da primeira abertura.

## Atualizar
Troque os arquivos e mude `VERSION` em `sw.js` (ex.: `treino-v2`). O app pega a versão nova na próxima abertura com internet.

## Testar no computador
```
python3 -m http.server 8080
```
Abra http://localhost:8080
