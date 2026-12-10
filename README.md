# Arquivo da família Cerchi

Abra [public/index.html](public/index.html) no navegador para revisar o protótipo. O site usa HTML, CSS e JavaScript e funciona sem instalação ou etapa de compilação.

## Atualizar a pesquisa

- `public/dados.js` reúne pessoas, relações, fatos, ressalvas e as fontes citadas em cada ficha. As pessoas e as fontes têm identificadores estáveis.
- `public/acervo.js` reúne o catálogo de fontes extraído do inventário da pesquisa. Cada item mantém a referência do arquivo, a descrição, o grau de evidência e o link original quando disponível.
- `public/trechos.js` reúne as marcações e as leituras dos manuscritos. As posições são percentuais da página inteira e precisam ser conferidas se a imagem de origem for substituída.
- `public/assets/documentos` contém as cópias selecionadas para consulta no site. Os extratos de Ostilio e Quinto mostram os campos genealógicos. Os originais familiares, os volumes integrais e as cópias de páginas de serviços autenticados ficam no arquivo local. O campo `digitalizacao` leva à página exata ou ao PDF no acervo de origem.

## Netlify

Importe `mcrf12/Cerchi` no Netlify depois de revisar o conteúdo. O `netlify.toml` usa `public` como diretório de publicação, sem comando de build. Após conectar a branch de produção, os pushes para essa branch dispararão a publicação.

Revise as informações de pessoas vivas e a reprodução de documentos antes do primeiro push. A instrução de não indexar ajuda com buscadores. Para restringir a visualização à família, configure a proteção de acesso do site antes de compartilhar o endereço.
