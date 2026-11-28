# Portfólio de Luiz Kramer

Execute `npm run dev` para revisar o site localmente. A versão em português abre em `/` e a inglesa em `/en/`. O workflow do GitHub Pages publica o diretório `out/` gerado por `npm run build`.

## Cadastrar um projeto

1. Em [data/projects.ts](data/projects.ts), adicione um registro com identificador único, `slug.pt`, `slug.en`, texto nos dois idiomas em `copy`, áreas e tecnologias. O catálogo, as URLs dos dois idiomas, o seletor de idioma e o sitemap usam esse registro. Marque `featured: true` para exibi-lo também na home.
2. Em `milestones`, indique os IDs dos marcos em [data/journey.ts](data/journey.ts). O vínculo aparece nos dois sentidos. Para acrescentar um marco, preencha seu conteúdo em português e inglês. Registre datas apenas na precisão documentada, com `YYYY` ou `YYYY-MM`.
3. Para adicionar imagens, coloque os arquivos em `public/projects/<id>/` e cadastre em `images` o caminho público, as dimensões e os textos alternativos por idioma. A legenda é opcional. Use `diagram.steps` no texto de cada idioma para cadastrar etapas e conexões do diagrama.
