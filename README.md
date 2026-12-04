# Carisma Automóveis 🚗

Starter do site institucional + catálogo da **Carisma Automóveis**, em Ferraz de Vasconcelos (SP).

> **STATUS: PROTÓTIPO.** Os veículos, preços, características e fotos de carros são totalmente **demonstrativos**. A integração com a Webmotors **não está implementada**. O WhatsApp foi preenchido provisoriamente a partir de uma arte da loja, e o Instagram foi identificado na captura enviada. Facebook, endereço, horários e link da loja na Webmotors ainda precisam ser confirmados. **Não publique esse catálogo como estoque real.**

## Como abrir no VS Code

1. Extraia o arquivo ZIP. Abra a pasta `carisma-automoveis-v2` no VS Code.
2. Tenha Node.js 20.19+ ou 22.12+ instalado (preferencialmente LTS recente).
3. Abra um terminal nessa pasta e execute:

```bash
npm install
npm run dev
```

4. Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

Para conferir o projeto de produção:

```bash
npm run build
npm run preview
```

## Onde editar primeiro?

| Arquivo | Para quê? |
|---|---|
| `src/config/site.ts` | Textos, telefone/WhatsApp provisório, Instagram, Facebook, endereço, fotos, URLs oficiais |
| `src/data/vehicles.ts` | Estoque de demonstração, fotos e links individuais da Webmotors |
| `src/data/faqs.ts` | Perguntas frequentes e respostas confirmadas |
| `src/pages/Home.tsx` | Estrutura e conteúdo da página inicial |
| `src/pages/Sobre.tsx` | História da Carisma e fotos da primeira loja |
| `src/styles/global.css` | Paleta de cores, botões, fontes e estilos gerais |
| `src/styles/layout.css` | Cabeçalho vermelho, menu e rodapé |
| `src/styles/pages.css` | Layout das páginas e responsividade |
| `public/images/` | Fotos originais da loja e dos veículos |

**Importante:** configure `site.heroImage: '/images/showroom.jpg'` depois de colocar o arquivo em `public/images/showroom.jpg`. Se o arquivo não existir, aparece um placeholder.

## Páginas prontas para personalizar

- `/` — Home (hero, busca rápida, valores, veículos e história)
- `/estoque` — catálogo de demonstração com filtros, busca e ordenação
- `/veiculo/:slug` — detalhes, galeria, opcionais e CTAs
- `/sobre` — espaço para contar a história com fotos antigas e atuais
- `/faq` — perguntas expansíveis
- `/contato` — localização, telefone, WhatsApp e links
- `*` — página 404

## Identidade visual combinada

- Fundo do conteúdo em branco e cinza-claro
- Cabeçalho vermelho com **CA branco centralizado, sem círculo e sem título extra**
- Texto preto/grafite; destaque vermelho para preços e botões
- Imagens reais da própria loja quando disponíveis
- Tom de voz: acessível, acolhedor, confiança, qualidade e dedicação (não luxo)

O cabeçalho já usa o **símbolo CA da marca**, vetorizado provisoriamente a partir da imagem enviada (`public/images/carisma-ca-branco.svg`). Para usar o arquivo oficial, substitua o SVG mantendo o nome. Veja `docs/CONTATOS_E_FOTOS.md`.

## Contatos e fotos editáveis

Veja `docs/CONTATOS_E_FOTOS.md` para trocar as imagens, confirmar o telefone, e acrescentar Facebook e Webmotors sem reescrever componentes.

## Deploy (mais para frente)

O projeto é uma aplicação Vite estática, compatível com Cloudflare Pages.

- Comando de build: `npm run build`
- Diretório publicado: `dist`

Se usar React Router com URLs diretas, configure o fallback de SPA conforme o provedor. No Cloudflare Pages, a ausência de um `404.html` de raiz normalmente permite fallback SPA; conferir ao publicar.

## Segurança e integração Webmotors

Nunca coloque usuário, senha, token ou client secret da Webmotors em arquivos `VITE_*`, no `src/` ou no GitHub. Variáveis `VITE_` vão para o navegador. Uma futura integração oficial precisará de **back-end seguro** e da liberação contratual da API Site pela Carisma. O catálogo hoje lê somente `src/data/vehicles.ts`.

## Commits sugeridos

```bash
git init
git add .
git commit -m "chore: kick off the Carisma website"
```

Depois, commits pequenos: `feat: build the Carisma header`, `feat: add showroom hero`, etc.

## Arquivos extras

- `docs/IDENTIDADE_VISUAL.md`: guia da marca
- `docs/PROXIMOS_PASSOS.md`: roteiro de personalização
- `referencias-visuais/`: imagens conceituais anteriores; **não são dados/fotos reais da loja**
