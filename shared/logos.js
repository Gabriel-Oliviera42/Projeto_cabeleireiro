/**
 * Catálogo vetorial das 6 propostas de logo para Márcia Bastos.
 * Cada item espelha o arquivo mestre em /assets/logos/ e usa currentColor
 * para permitir testes ao vivo em diferentes fundos e exportação em SVG/PNG.
 */
window.SALON_LOGOS = [
  {
    id: "logo-01",
    file: "../assets/logos/logo-01-monograma-oficial.svg",
    downloadName: "marcia-bastos-logo-01-monograma-oficial",
    name: "Monograma Oficial (M + Secador)",
    category: "Evolução fiel da arte atual",
    usedInV7: true,
    idea: "Redesenho vetorial limpo da marca da foto: o M clássico dentro dos arcos abertos integrando o secador e duas ondas paralelas mais legíveis.",
    bestFor: "Manter o reconhecimento que as clientes já têm, agora com traço profissional para site, placa e impressão.",
    svgInner: `
      <path d="M 54 78 A 92 92 0 0 1 196 58 L 190 65 A 83 83 0 0 0 62 83 Z"/>
      <path d="M 74 210 A 86 86 0 0 0 182 210 L 177 203 A 77 77 0 0 1 79 203 Z"/>
      <path d="M 24 88 C 46 80 72 86 84 104 L 122 170 L 146 128 L 152 132 L 122 184 C 120 188 115 188 113 184 L 74 116 L 74 184 C 74 190 79 192 88 192 L 88 198 L 48 198 L 48 192 C 57 192 62 190 62 184 L 62 104 C 52 93 38 90 24 92 Z"/>
      <path fill-rule="evenodd" d="M 148 122 L 151 106 C 142 104 136 97 136 87 C 136 75 145 68 158 68 C 174 68 189 74 203 74 L 207 74 L 207 98 L 203 98 C 189 98 178 102 167 105 L 167 184 C 167 190 172 192 181 192 L 181 198 L 141 198 L 141 192 C 150 192 155 190 155 184 L 155 122 Z M 157 78 C 151 78 147 81 147 87 C 147 92 151 95 157 95 C 170 95 182 91 197 91 L 197 81 C 182 81 170 78 157 78 Z"/>
      <rect x="212" y="72" width="6" height="28" rx="3"/>
      <path d="M 225 96 C 237 101 237 115 225 121 C 216 126 216 136 226 142 C 232 145 232 153 225 157 L 221 151 C 224 149 224 147 221 145 C 208 138 208 122 221 115 C 228 111 228 105 221 102 Z"/>
      <path d="M 205 110 C 214 115 214 126 205 132 C 198 136 198 144 205 149 L 201 155 C 189 148 189 133 200 126 C 205 123 205 118 200 115 Z"/>
    `,
  },
  {
    id: "logo-02",
    file: "../assets/logos/logo-02-selo-mb.svg",
    downloadName: "marcia-bastos-logo-02-selo-mb",
    name: "Selo Monograma MB",
    category: "Emblema circular",
    usedInV7: false,
    idea: "As iniciais M e B compartilham a haste central dentro de um anel duplo, criando um selo atemporal e fácil de ler em qualquer tamanho.",
    bestFor: "Foto de perfil do WhatsApp e Instagram, adesivos redondos, carimbos e marca d'água em fotos.",
    svgInner: `
      <path fill-rule="evenodd" d="M 128 18 A 110 110 0 1 1 127.9 18 Z M 128 26 A 102 102 0 1 0 128.1 26 Z"/>
      <path fill-rule="evenodd" d="M 128 36 A 92 92 0 1 1 127.9 36 Z M 128 40 A 88 88 0 1 0 128.1 40 Z"/>
      <path fill-rule="evenodd" d="M 60 80 L 82 80 L 106 138 L 130 80 L 160 80 C 181 80 194 90 194 106 C 194 117 187 125 176 128 C 190 131 198 141 198 154 C 198 172 184 184 160 184 L 132 184 L 132 108 L 108 164 L 102 164 L 78 108 L 78 184 L 60 184 Z M 148 94 L 148 122 L 159 122 C 170 122 177 117 177 108 C 177 99 170 94 159 94 Z M 148 136 L 148 170 L 161 170 C 173 170 180 164 180 153 C 180 142 173 136 161 136 Z"/>
    `,
  },
  {
    id: "logo-03",
    file: "../assets/logos/logo-03-fio-continuo.svg",
    downloadName: "marcia-bastos-logo-03-fio-continuo",
    name: "Fio Editorial M",
    category: "Assinatura fluida",
    usedInV7: false,
    idea: "Um M caligráfico leve sobre uma onda contínua que remete ao movimento do cabelo escovado, sem recorrer a ícones literais.",
    bestFor: "Passar leveza, cuidado feminino e estética de revista em cartões, redes sociais e cabeçalhos.",
    svgInner: `
      <path d="M 38 186 C 46 130 58 78 72 58 C 75 54 81 54 84 59 L 128 138 L 168 59 C 171 54 178 54 181 59 C 194 82 204 128 208 172 C 210 186 218 190 228 184 L 232 192 C 214 204 196 194 192 170 C 188 140 182 108 174 86 L 132 166 C 129 172 121 172 118 166 L 78 92 C 68 118 60 152 54 186 Z"/>
      <path d="M 42 204 C 86 190 132 214 184 200 C 198 196 210 198 220 202 L 216 210 C 206 206 196 206 184 209 C 132 223 86 200 46 212 Z"/>
    `,
  },
  {
    id: "logo-04",
    file: "../assets/logos/logo-04-arco-espelho.svg",
    downloadName: "marcia-bastos-logo-04-arco-espelho",
    name: "Arco Espelho",
    category: "Símbolo de estúdio",
    usedInV7: false,
    idea: "Silhueta de espelho em arco sobre a bancada do salão, emoldurando um M serifado clássico e um pequeno ponto de brilho.",
    bestFor: "Placa na porta do espaço, fachada limpa e identidade com cara de estúdio acolhedor.",
    svgInner: `
      <path fill-rule="evenodd" d="M 56 212 L 56 104 A 72 72 0 0 1 200 104 L 200 212 Z M 66 202 L 190 202 L 190 104 A 62 62 0 0 0 66 104 Z"/>
      <rect x="34" y="218" width="188" height="8" rx="4"/>
      <path d="M 128 54 C 128 65 132 69 143 69 C 132 69 128 73 128 84 C 128 73 124 69 113 69 C 124 69 128 65 128 54 Z"/>
      <path d="M 78 186 L 78 181 C 84 181 87 179 87 174 L 87 112 C 87 107 84 105 78 105 L 78 100 L 103 100 L 128 143.3 L 153 100 L 178 100 L 178 105 C 172 105 169 107 169 112 L 169 174 C 169 179 172 181 178 181 L 178 186 L 148 186 L 148 181 C 154 181 157 179 157 174 L 157 120.7 L 130.5 166.6 L 125.5 166.6 L 99 120.7 L 99 174 C 99 179 102 181 108 181 L 108 186 Z"/>
    `,
  },
  {
    id: "logo-05",
    file: "../assets/logos/logo-05-tesoura-m.svg",
    downloadName: "marcia-bastos-logo-05-tesoura-m",
    name: "M e Tesoura",
    category: "Monograma conceitual",
    usedInV7: false,
    idea: "As duas lâminas cruzadas de uma tesoura formam o centro da letra M, unindo o nome dela à nova fase de cortes e cuidados.",
    bestFor: "Comunicar de imediato que também atende cortes (feminino e masculino) sem parecer desenho genérico.",
    svgInner: `
      <path d="M 40 50 L 68 50 L 68 56 L 62 56 L 62 180 L 68 180 L 68 186 L 40 186 L 40 180 L 46 180 L 46 56 L 40 56 Z"/>
      <path d="M 188 50 L 216 50 L 216 56 L 210 56 L 210 180 L 216 180 L 216 186 L 188 186 L 188 180 L 194 180 L 194 56 L 188 56 Z"/>
      <path d="M 54 50 L 72 50 L 146 178.2 L 134 185.1 L 60 56.9 Z"/>
      <path d="M 202 50 L 184 50 L 110 178.2 L 122 185.1 L 196 56.9 Z"/>
      <path fill-rule="evenodd" d="M 104 176 A 20 20 0 1 1 103.9 176 Z M 104 186 A 10 10 0 1 0 104.1 186 Z"/>
      <path fill-rule="evenodd" d="M 152 176 A 20 20 0 1 1 151.9 176 Z M 152 186 A 10 10 0 1 0 152.1 186 Z"/>
    `,
  },
  {
    id: "logo-06",
    file: "../assets/logos/logo-06-fita-geometrica.svg",
    downloadName: "marcia-bastos-logo-06-fita-geometrica",
    name: "Fita Geométrica M",
    category: "Minimalista e moderno",
    usedInV7: false,
    idea: "Um M arquitetônico formado por duas fitas dobradas sobre um filete horizontal: máxima força visual até em 16 px.",
    bestFor: "Favicon, bordado em avental/toalha, perfil minimalista e quem prefere visual contemporâneo sem adornos.",
    svgInner: `
      <path d="M 36 196 L 36 60 L 72 60 L 128 157 L 110 188 L 66 111.8 L 66 196 Z"/>
      <path d="M 220 196 L 220 60 L 184 60 L 128 157 L 146 188 L 190 111.8 L 190 196 Z"/>
      <rect x="96" y="196" width="64" height="10" rx="5"/>
    `,
  },
];
