# Protótipos de site para salão de bairro

Coleção com **6 versões visuais e funcionais diferentes** para apresentar a uma cabeleireira que está começando em espaço próprio (garagem/residencial), com foco principal em cuidados femininos (escova, chapinha, hidratação e finalização) e espaço transparente para novos serviços em prática.

Todas as páginas são feitas em **HTML, CSS e JavaScript puros** (sem etapa de build) e compartilham um único arquivo de dados ilustrativos.

## Estrutura do projeto

- `index.html` — vitrine inicial para navegar e comparar as 6 versões.
- `shared/data.js` — **único arquivo de dados** (nome, telefone, horários, serviços, endereço, textos e modo demo).
- `shared/helpers.js` — geração de links do WhatsApp/Maps/Waze, cálculo de "aberto agora" e barra flutuante de navegação dos protótipos.
- `assets/images/` — fotos ilustrativas otimizadas para carregamento rápido no celular.
- `v1-luz-da-manha/` — editorial quente (linho, café e caramelo), história curta, preços iniciais e endereço só com bairro.
- `v2-sol-de-sabado/` — pop brasileiro (manteiga, goiaba e azul), galeria estilo álbum, status aberto/fechado e foco no Instagram.
- `v3-folha-e-brilho/` — botânico/spa em casa (sálvia, floresta e argila), seletor de serviços que monta a mensagem do WhatsApp e FAQ.
- `v4-vinho-e-seda/` — noturno acolhedor (bordô, champanhe e marfim), preços sob consulta e destaque para eventos.
- `v5-caderno-de-bairro/` — retrô artesanal brasileiro (papel, telha e musgo), ficha/tabela de serviços, endereço completo com Maps e Waze e destaque para serviços em prática.
- `v6-fio-e-forma/` — gráfico minimalista (giz, tinta e cereja), formato "link na bio" com abas e sem fotos obrigatórias.

## Como personalizar com os dados reais

1. Edite apenas `shared/data.js`:
   - `brand`: nome do espaço, nome dela, bairro, cidade, rua/número e referência.
   - `contact`: `whatsappDigits` no formato `55` + DDD + número (somente dígitos), `phoneDisplay` e Instagram.
   - `services` e `practiceServices`: nomes, descrições, durações e valores.
   - `hours`: horários de cada dia (`open` e `close` como `null` quando fechado).
   - `isDemo`: mude para `false` quando for publicar para esconder a barra flutuante de protótipos e os avisos de demonstração.
2. Substitua as fotos ilustrativas em `assets/images/` por fotos reais dela, do espaço e dos trabalhos (mantendo os mesmos nomes de arquivo, ou ajustando o `src` no HTML da versão escolhida).
3. Dica: dentro de cada versão (no desktop), clique em **Campos editáveis** na barra inferior esquerda para destacar exatamente quais blocos vêm de `shared/data.js` e quais fotos devem ser trocadas.

## Como publicar de graça (GitHub Pages)

1. Suba o repositório para o GitHub.
2. Em **Settings > Pages**, escolha publicar a partir da branch principal (pasta raiz `/`).
3. Para enviar à cliente a vitrine completa, compartilhe a URL raiz. Quando ela escolher uma versão, basta copiar os arquivos da pasta escolhida (junto com `shared/` e `assets/images/` ajustando os caminhos) para a raiz.
