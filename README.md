# Protótipos de site e logos | Márcia Bastos

Coleção com **7 versões de site** e **6 protótipos vetoriais de logo** para **Márcia Bastos** (**Márcia Alessandra Oliveira**), cabeleireira profissional em **Areado, MG** (`Rua Olímpio Batista dos Santos, 170`, CEP `37140-000`), com foco principal em cuidados femininos e valores iniciais de prática para corte masculino (`R$ 20`) e barba (`R$ 5`).

Todas as páginas são feitas em **HTML, CSS, SVG e JavaScript puros** (sem etapa de build) e compartilham um único arquivo de dados.

## O que já é real vs. o que ainda é ilustrativo

- **Já preenchidos:** marca **Márcia Bastos**, nome completo **Márcia Alessandra Oliveira**, WhatsApp `(35) 99726-5376` (confirmar DDD `35`), endereço em Areado (MG) e valores iniciais de corte masculino (`R$ 20`) e barba (`R$ 5`).
- **Ainda ilustrativos:** Instagram, horários, serviços/preços femininos, ponto de referência e fotos em `assets/images/`.

## Estrutura do projeto

- `index.html` — vitrine inicial para navegar pelas 7 versões de site e acessar o estúdio de logos.
- `logos/index.html` — **Estúdio de Protótipos de Logos** com 6 propostas vetoriais, teste de fundos (Esmeralda, Creme, Preto e 1 cor), teste de escala (40/24/16 px), aplicações (WhatsApp/Instagram, cartão de visita, placa da garagem e bordado) e download em SVG e PNG (`1024px`).
- `assets/logos/` — arquivos SVG mestres das 6 propostas (prontos para gráfica, Canva e editores vetoriais).
- `shared/data.js` — único arquivo de dados do salão.
- `shared/logos.js` — catálogo vetorial inline das 6 logos.
- `shared/helpers.js` — links de WhatsApp/Maps/Waze, mapa incorporado, horários no fuso de Brasília (`America/Sao_Paulo`), simulador de horário e barra de navegação dos protótipos.
- `v1-luz-da-manha/` a `v6-fio-e-forma/` — 6 explorações visuais e funcionais distintas.
- `v7-esmeralda-e-ouro/` — **versão 7 inspirada na identidade visual atual dela** (verde-esmeralda e dourado, com a Logo 01 vetorial fiel ao monograma com secador da foto, seletor completo de serviços para WhatsApp, status ao vivo e mapa incorporado).

## Como finalizar com os dados restantes

1. Edite `shared/data.js` para confirmar o DDD do WhatsApp e preencher horários, preços femininos, Instagram e ponto de referência.
2. Substitua as fotos ilustrativas em `assets/images/` por fotos reais dela, do espaço e dos trabalhos.
3. Mude `isDemo: false` em `shared/data.js` para esconder a barra flutuante de protótipos e os avisos de demonstração.
