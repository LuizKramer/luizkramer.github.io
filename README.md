# Portfólio de Luiz Kramer

Execute `npm run dev` para revisar o site localmente. A versão em português abre em `/` e a inglesa em `/en/`. O workflow do GitHub Pages publica o diretório `out/` gerado por `npm run build`.

## Cadastrar um projeto

1. Em [data/projects.ts](data/projects.ts), adicione um registro com identificador único, `slug.pt`, `slug.en`, texto nos dois idiomas em `copy`, áreas e tecnologias. O catálogo, as URLs dos dois idiomas, o seletor de idioma e o sitemap usam esse registro. Marque `featured: true` para exibi-lo também na home e preencha `contributionSummary` nos dois idiomas para mostrar a contribuição no cartão.
2. Em `milestones`, indique os IDs dos registros em [data/journey.ts](data/journey.ts) que devem aparecer em **Contexto do projeto**. Cadastre títulos e contextos em português e inglês e use a precisão documentada de cada data, com `YYYY` ou `YYYY-MM`.
3. Coloque as imagens em `public/projects/<id>/`. Cadastre em `cover` a foto horizontal do cartão em destaque, com `src`, `width`, `height` e `alt` nos dois idiomas. Em `images`, cadastre as fotos da página de detalhe com os mesmos campos e uma legenda opcional. Use `diagram.steps` no texto de cada idioma para cadastrar etapas e conexões do diagrama.
