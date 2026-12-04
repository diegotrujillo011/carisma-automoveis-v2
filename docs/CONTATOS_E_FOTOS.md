# Contatos e fotos — como manter a Carisma atualizada

## 1. Informações da loja

Edite **um único arquivo**: `src/config/site.ts`.

- `phoneDisplay`: como o telefone aparece na tela (ex.: `(11) 96190-8020`)
- `phoneHref`: mesmo telefone, somente dígitos e DDI para usar no link `tel:`
- `whatsappNumber`: DDI + DDD + número, somente dígitos, sem espaços
- `instagramUrl`: URL oficial completa
- `facebookUrl`: URL oficial completa (vazio até confirmar)
- `webmotorsStoreUrl`: URL oficial do perfil da loja (vazio até confirmar)
- `address`: preenchido com endereço visto no Instagram e em guias públicos (confirmar antes de publicar); `businessHours`: preencher quando confirmar

**O WhatsApp (11) 96190-8020 veio de uma arte publicada pela loja e precisa ser confirmado antes do site ir ao ar.** Instagram `@carismaweb` veio da captura do perfil enviada ao planejamento. O Facebook ainda NÃO foi identificado com segurança e, por isso, não aparece até ser configurado.

Os links são utilizados automaticamente nas páginas Home, Contato e rodapé (conforme aplicável).

## 2. Fotos da loja

Coloque as imagens dentro de `public/images/`, de preferência em WebP:

| Foto | Caminho sugerido | Alterar campo |
|---|---|---|
| Showroom panorâmico (hero da Home) | `public/images/loja/showroom.webp` | `heroImage: '/images/loja/showroom.webp'` |
| Fachada atual | `public/images/loja/fachada.webp` | `currentStoreImage: '/images/loja/fachada.webp'` |
| Primeira loja | `public/images/historicas/primeira-loja.webp` | `firstStoreImage: '/images/historicas/primeira-loja.webp'` |

Para TROCAR uma foto depois, basta substituir o arquivo mantendo **o mesmo nome**, ou alterar o caminho no `site.ts`. Não é preciso mexer no componente React.

Para fotos dos carros, use `public/images/veiculos/` e edite os caminhos no `src/data/vehicles.ts`, até termos integração oficial com a Webmotors.

Use imagens autorizadas, sem dados pessoais/placas legíveis sem necessidade; otimize resolução e tamanho para carregar rapidamente. Se quiser atualizar as imagens em produção, faça um commit e o deploy será atualizado automaticamente.

## 3. Logo

O arquivo `public/images/carisma-ca-branco.svg` é um **traçado vetorial provisório** do monograma CA, feito a partir da imagem enviada pela família. Ele não é uma fonte genérica. Ao receber o arquivo original da marca, substitua esse SVG e mantenha o nome. Há também uma versão vermelha para usos futuros.

## 4. Antes de publicar

- Confirmar o telefone/WhatsApp atual, Instagram e Facebook.
- Confirmar endereço (Av. Brasil, 1142), horário, domínio e link do perfil Webmotors.
- Adicionar showroom/fachada reais e a história da primeira loja.
- Trocar o estoque DEMONSTRATIVO por veículos reais e atualizados.
