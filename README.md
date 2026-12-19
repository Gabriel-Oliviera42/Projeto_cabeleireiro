# Protótipos de site | Espaço Márcia

Coleção com **6 versões visuais e funcionais diferentes** para o **Espaço Márcia** (**Márcia Alessandra Oliveira**), em **Areado, MG** (`Rua Olímpio Batista dos Santos, 170`, CEP `37140-000`), com foco principal em cuidados femininos (escova, chapinha, hidratação e finalização) e valores iniciais para serviços em prática (corte masculino `R$ 20` e barba `R$ 5`).

Todas as páginas são feitas em **HTML, CSS e JavaScript puros** (sem etapa de build) e compartilham um único arquivo de dados.

## O que já é real vs. o que ainda é ilustrativo

- **Já preenchidos:** nome da profissional, endereço e valores iniciais de corte masculino (`R$ 20`) e barba (`R$ 5`).
- **Ainda ilustrativos:** telefone/WhatsApp (DDD `35` de exemplo), Instagram, horários, serviços femininos, ponto de referência e fotos em `assets/images/`.

## Estrutura do projeto

- `index.html` — vitrine inicial para navegar e comparar as 6 versões.
- `shared/data.js` — **único arquivo de dados** (nome, telefone, horários, endereço, serviços e modo demo).
- `shared/helpers.js` — links de WhatsApp/Maps/Waze, URL de mapa incorporado, cálculo de horário no fuso de Brasília (`America/Sao_Paulo`), simulador de horário e barra flutuante de navegação dos protótipos.
- `assets/images/` — fotos ilustrativas otimizadas para carregamento rápido no celular.
- `v1-luz-da-manha/` — editorial quente (linho, café e caramelo), história curta, preços iniciais (com corte e barba) e modo privacidade (sem número na página).
- `v2-sol-de-sabado/` — pop brasileiro (manteiga, goiaba e azul), galeria estilo álbum, status ao vivo de aberto/fechado, Instagram e botão direto para o Google Maps.
- `v3-folha-e-brilho/` — botânico/spa em casa (sálvia, floresta e argila), seletor de serviços que monta a mensagem do WhatsApp, FAQ e link do Google Maps.
- `v4-vinho-e-seda/` — noturno acolhedor (bordô, champanhe e marfim), preços sob consulta, destaque para eventos e modo privacidade.
- `v5-caderno-de-bairro/` — retrô artesanal brasileiro (papel, telha e musgo), ficha/tabela de serviços, endereço completo com **mapa interativo incorporado**, Waze e bloco corte/barba em prática.
- `v6-fio-e-forma/` — gráfico minimalista (giz, tinta e cereja, com fonte `Archivo`), formato enxuto com abas e **mapa interativo carregado sob demanda** dentro da aba *Local e contato*.

## Como finalizar com os dados restantes

1. Edite apenas `shared/data.js`:
   - `contact.whatsappDigits` (no formato `5535` + número, somente dígitos), `phoneDisplay` e `instagramHandle`.
   - `brand.neighborhood` (opcional) e `brand.addressReference` (ponto de referência real).
   - `services` e `hours` (avaliados automaticamente no horário de Brasília).
   - `isDemo`: mude para `false` quando for publicar a versão final para esconder a barra flutuante (inclusive o simulador de horário e o botão **Campos editáveis**).
2. Substitua as fotos ilustrativas em `assets/images/` por fotos reais dela, do espaço e dos trabalhos.
3. No modo demo, use o **ícone de relógio** na barra inferior esquerda de qualquer versão para simular outros dias/horários (ex.: sexta à tarde aberto vs. sexta à noite encerrado) e conferir o comportamento dos horários.
