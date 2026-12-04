# Integração futura: Webmotors/Cockpit

A Carisma utiliza o Cockpit para gerenciar veículos. A empresa precisará confirmar com a Webmotors a contratação, autorização, documentação e homologação da **API Site** antes de usar qualquer dado oficial.

**Estado atual:** nenhuma chamada à Webmotors; os dados são exemplos em `src/data/vehicles.ts`.

Estratégia recomendada:

1. Criar um módulo com um formato comum (`Vehicle`, em `src/types/vehicle.ts`).
2. Construir todas as páginas e filtros usando esse formato.
3. Quando houver acesso oficial, implementar um **serviço servidor**, com segredo em ambiente protegido (nunca usar `VITE_` para credenciais secretas).
4. Fazer a conversão dos campos autorizados da API para o formato `Vehicle`.
5. Usar cache e atualização periódica conforme os limites/termos da API.
6. Garantir tratamento para veículos vendidos, anúncios removidos e fotos ausentes.
7. Publicar apenas informações e fotos para as quais a loja tenha direitos/permissão.

Não use scraping nem compartilhe usuário/senha pessoal do Cockpit no código.
