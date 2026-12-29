# Site principal, logos e protótipos | Márcia Bastos

Projeto em **HTML, CSS, SVG e JavaScript puros** (pronto para GitHub Pages, sem etapa de build) para **Márcia Bastos** (**Márcia Alessandra Oliveira**), cabeleireira profissional em **Areado, MG** (`Rua Olímpio Batista dos Santos, 170`, CEP `37140-000`), com foco principal em cuidados femininos e valores iniciais de prática para corte masculino (`R$ 20`) e barba (`R$ 5`).

## Organização separada

- **`v7-esmeralda-e-ouro/` (Site principal independente):** versão inspirada na identidade visual atual dela (verde-esmeralda e dourado, com a Logo 01 vetorial fiel ao monograma com secador), seletor completo de serviços para WhatsApp, status ao vivo no fuso de Brasília e mapa interativo. **Não tem barra de protótipos nem links para as outras 6 versões**, ficando pronta para enviar o link diretamente.
- **`logos/` (Estúdio de Protótipos de Logos):** 6 propostas vetoriais em SVG puro com teste de fundos (Esmeralda, Creme, Preto e 1 cor), teste de escala (48/24/16 px), aplicações (WhatsApp/Instagram, cartão, placa da garagem e bordado) e download em SVG e PNG (`1024px`).
- **`index.html` + `v1-luz-da-manha/` a `v6-fio-e-forma/` (Outras 6 versões para apresentar presencialmente):** painel separando o acesso à V7 e ao estúdio de logos da vitrine com as 6 propostas alternativas. A barra flutuante das versões 1 a 6 circula somente entre `1/6` e `6/6` (sem levar à V7), com simulador de horário e destaque de campos editáveis.

## O que já é real vs. o que ainda é ilustrativo

- **Já preenchidos:** marca **Márcia Bastos**, nome completo **Márcia Alessandra Oliveira**, WhatsApp `(35) 99726-5376` (confirmar DDD `35`), endereço com coordenadas verificadas em Areado (MG) e valores iniciais de corte masculino (`R$ 20`) e barba (`R$ 5`).
- **Ainda ilustrativos:** Instagram, horários, serviços/preços femininos, ponto de referência e fotos em `assets/images/`.

## Arquivos compartilhados

- `shared/data.js` — único arquivo central com dados do salão, coordenadas do mapa e catálogos.
- `shared/logos.js` — catálogo vetorial inline das 6 logos (arquivos mestres também em `assets/logos/`).
- `shared/helpers.js` — links de WhatsApp/Maps/Waze, mapa interativo responsivo (Leaflet + OpenStreetMap), horários no fuso de Brasília (`America/Sao_Paulo`), simulador de horário e barra de navegação das versões 1 a 6.

## Como finalizar com os dados restantes

1. Edite `shared/data.js` para confirmar o DDD do WhatsApp e preencher horários, preços femininos, Instagram e ponto de referência.
2. Substitua as fotos ilustrativas em `assets/images/` por fotos reais dela, do espaço e dos trabalhos.
3. Para esconder a barra flutuante também nas versões 1 a 6, mude `isDemo: false` em `shared/data.js` (a Versão 7 já fica sempre limpa).
