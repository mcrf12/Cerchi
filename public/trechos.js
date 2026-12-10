// As coordenadas de cada trecho são [esquerda, topo, direita, base],
// em porcentagem da página original, com origem no canto superior esquerdo.
const trechosDosDocumentos = {
  S01: [
    { area: [48, 32.8, 98, 66.9], rotulo: "Nascimento e nome de Quinto", leitura: "Quinto Pellegrino Cerchi nasceu em 24 de novembro de 1912 em Villa Collemandina." },
    { area: [48, 66.4, 98, 99], rotulo: "Campos dos pais", leitura: "O pai é Ostilio Cerchi. A mãe é Maria Recidivi." },
  ],
  S110: [
    { area: [52, 24, 98, 35.8], rotulo: "Número do ato no alto do extrato", leitura: "Ato de nascimento 278, do Comune de Borgo a Mozzano." },
    { area: [4, 38.9, 61, 69], rotulo: "Data e nome de Ostilio, campos 4 a 6", leitura: "Ostilio Cerchi, nascido em 15 de setembro de 1870." },
    { area: [31, 66.3, 95, 97.8], rotulo: "Pai e mãe, campos 8 e 9", leitura: "Isaia Cerchi e Faustina Ciardi." },
  ],
  S95: [
    { area: [77, 52, 95, 66], rotulo: "Número do ato e anotação na margem", leitura: "Ato 472, no lado direito da página." },
    { area: [51, 62, 77.5, 75], rotulo: "Filiação e casamento no texto do óbito", leitura: "Rosa Macii, filha de Pietro Paolo Macii e Francesca Muti, era esposa de Benedetto Ciardi." },
  ],
  S134: [
    { area: [12, 20.5, 49, 27], rotulo: "Única entrada da tabela de dezembro", leitura: "O registro traz outro sobrenome. Esta página foi examinada na busca pelo óbito de Pietro Cerchi." },
  ],
  S168: [
    { area: [9, 16.3, 41, 21], rotulo: "Nascimento de Faustina, linha 109", leitura: "Maria Faustina Ciardi nasceu em 30 de janeiro de 1835. Os pais aparecem à direita do nome e da data, como Benedetto e Rosa Macii." },
  ],
  S171: [
    { area: [13, 20.7, 49.6, 29], rotulo: "Isaia Cerchi, primeira linha da página esquerda", leitura: "Isaia Cerchi, fabricante de cobre, de Usella, filho de Pietro e Sara Trinci." },
    { area: [49.6, 20.7, 76.3, 30], rotulo: "Faustina Ciardi, primeira linha da página direita", leitura: "O assento registra Faustina Ciardi, filha de Benedetto e Rosa, e informa 23 anos. Pelo nascimento de 1835, ela tinha 20." },
  ],
  S176: [
    { area: [9.7, 48.9, 42.1, 52.1], rotulo: "Clementina Ciardi, linha 956", leitura: "Esta Clementina é filha de Salvatore Ciardi e Rosa Corsi. A filiação permitiu excluir a homônima da busca pela filha de Benedetto e Rosa Macii." },
  ],
  S185: [
    { area: [10.5, 25.1, 42, 29.3], rotulo: "Noivos na primeira linha após a divisão de 1823", leitura: "Benedetto Ciardi, de Vaiano, e Rosa Macii." },
    { area: [51, 24.9, 84.5, 30.6], rotulo: "Data e filiação do noivo na mesma linha", leitura: "25 de janeiro de 1823. Na coluna dos pais de Benedetto, Pietro Ciardi e Teresa Falcini." },
  ],
  S190: [
    { area: [11.5, 17.8, 42.2, 21.2], rotulo: "Óbito de Teresa Falcini, linha 514", leitura: "Teresa Falcini morreu em 3 de setembro de 1829." },
    { area: [42.2, 17.1, 64.8, 21.1], rotulo: "Pais e cônjuge na mesma linha", leitura: "Giuseppe Falcini e Felice Pelagatti são os pais. Pietro Ciardi aparece como marido." },
  ],
  S191: [
    { area: [12, 70.3, 50.5, 74.5], rotulo: "Óbito de Pietro Ciardi, linha 156", leitura: "Pietro Ciardi morreu em 22 de março de 1837. À direita do nome e da data vêm Ferdinando e Alessandra. Stoppioni é a leitura provável do sobrenome dela, perto da dobra." },
  ],
  S195: [
    { area: [9, 69.9, 49.5, 93.5], rotulo: "Início do ato 593, no pé da página esquerda", leitura: "A declaração do nascimento identifica Pietro como filho do falecido Ferdinando Ciardi e começa a mencionar Teresa no fim da página." },
    { area: [55, 7, 93, 16.6], rotulo: "Nome da criança e continuação da filiação", leitura: "No começo da página direita aparecem Giuseppe Falcini, pai de Teresa, e o nome dado à criança, Angiolo Maria." },
  ],
  S197: [
    { area: [61, 22.9, 92.5, 53.6], rotulo: "Ato 660, no meio da página direita", leitura: "O assento menciona o nascimento de Ferdinando Maria em 10 de setembro de 1809, seus pais Pietro Ciardi e Teresa Falcini e os nomes dos avôs." },
  ],
  S198: [
    { area: [10.4, 33.5, 48.8, 38.4], rotulo: "Giuseppe Ciardi e seus pais, linha 184", leitura: "Giuseppe Ciardi, de Vaiano, filho de Pietro e Teresa Falcini." },
    { area: [46.6, 33.4, 77.5, 38.8], rotulo: "Data e nome da noiva na mesma linha", leitura: "23 de setembro de 1837. Na página direita aparece Isabella Innocenti." },
  ],
  S199: [
    { area: [13, 29, 37.1, 32.35], rotulo: "Pietro Cerchi na terceira linha da tabela", leitura: "No início da linha aparece Pietro Cerchi, de 28 anos. Candeglia é a paróquia indicada." },
    { area: [43.4, 29.1, 56, 32.7], rotulo: "Pais de Pietro e data junto à dobra", leitura: "Benedetto e Stella, com sobrenome lido como Tonini. O dia 26 vem acompanhado de um sinal que repete o mês de janeiro das linhas acima." },
    { area: [55.7, 29.5, 77.2, 33.3], rotulo: "Sara Trinci e seus pais na página direita", leitura: "Sara Trinci, 25 anos. Nas colunas seguintes aparecem Bartolomeo, abreviado, e Celeste Bucciantini." },
  ],
  S200: [
    { area: [11.9, 19.5, 43.2, 23.1], rotulo: "Maria Carolina Cerchi, segunda linha", leitura: "Maria Carolina Cerchi nasceu em 29 de janeiro de 1822. O manuscrito registra os pais Pietro e Sara Trinci." },
  ],
  S201: [
    { area: [9.4, 59.9, 44, 63.7], rotulo: "Maria Rachele Cerchi, linha 149", leitura: "Maria Rachele Cerchi, nascida em 27 de outubro de 1823. Depois da data aparecem Pietro e Sara Trinci." },
  ],
  S202: [
    { area: [9.2, 37.9, 48.4, 60], rotulo: "Família Cerchi e Trinci, linhas 583 a 590", leitura: "O domicílio 94 lista Pietro, Sara e, logo abaixo, Rachele (17), Isaia (16), Adelaide (14), Emilia (12), Elia (9) e Assunta (4)." },
  ],
  S203: [
    { area: [10.1, 27.2, 44.1, 31.3], rotulo: "Benedetto Cerchi, linha 112", leitura: "A linha registra Benedetto, Pietro e Sara Trinci. A data é 3 de junho de 1825. A identidade com Isaia continua em pesquisa." },
  ],
  S204: [
    { area: [10.5, 16.1, 44.3, 19.7], rotulo: "Maria Adelaide Cerchi, primeira linha", leitura: "Maria Adelaide nasceu em 23 de abril de 1827. À direita do dia e do mês aparecem Pietro e Sara Trinci." },
  ],
  S205: [
    { area: [11, 39.2, 45.7, 43.1], rotulo: "Maria Assunta Cerchi, linha 10", leitura: "Maria Assunta, filha de Pietro e Sara Trinci, nasceu em 18 de janeiro de 1837. O sinal na coluna do mês repete janeiro." },
  ],
};
