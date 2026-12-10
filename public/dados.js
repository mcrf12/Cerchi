const pessoas = {
  aida: {
    nome: "Aída Cerchi Ribeiro", data: "1943", lugar: "Sacramento, Minas Gerais",
    pais: ["quinto"], relacionados: ["olga"], vinculo: "familia",
    resumo: "Nascida em Sacramento, Aída é o ponto de partida desta árvore. A família confirmou sua filiação a Quinto Pellegrino Cerchi.",
    fatos: ["Casou-se com David de Souza Ribeiro."],
    ressalva: "Os dados desta geração vêm do relato familiar. Olga aparece na pesquisa como esposa de Quinto. O extrato abaixo documenta o nascimento de Quinto.",
    fontes: ["S01"],
  },
  quinto: {
    nome: "Quinto Pellegrino Cerchi", nomeNoDiagrama: "Quinto Cerchi", data: "24 nov. 1912", lugar: "Villa Collemandina, Lucca",
    pais: ["ostilio", "maria-recidivi"], relacionados: ["olga"],
    resumo: "O extrato italiano registra o nascimento de Quinto em Villa Collemandina e identifica Ostilio Cerchi e Maria Recidivi como seus pais.",
    fatos: ["Casou-se com Olga Bertolucci.", "O nascimento consta no registro civil, ato 48 de 1912."],
    fontes: ["S01", "S26", "S66"],
  },
  olga: {
    nome: "Olga Bertolucci", data: "c. 1917", relacionados: ["quinto"],
    resumo: "Esposa de Quinto Pellegrino Cerchi. O casal aparece na memória familiar registrada em Sacramento.",
    ressalva: "Os pais, o lugar de nascimento e as datas exatas continuam em pesquisa. A data aproximada vem de fontes secundárias.",
    fontes: ["S26", "S66", "S67", "S99"],
  },
  ostilio: {
    nome: "Ostilio Cerchi", data: "15 set. 1870", lugar: "Borgo a Mozzano, Lucca",
    pais: ["isaia", "faustina"], relacionados: ["maria-recidivi", "dante"],
    resumo: "O registro de nascimento o identifica como filho de Isaia Cerchi e Faustina Ciardi. O nome aparece em matrícula de imigração de 1895.",
    fatos: ["Nasceu em Borgo a Mozzano, ato civil 278 de 1870.", "Casou-se com Maria Recidivi em 27 de julho de 1899, em Sacramento, na paróquia de Nossa Senhora do Patrocínio."],
    ressalva: "O registro de óbito continua em pesquisa.",
    fontes: ["S110", "S65", "S02", "S16"],
  },
  "maria-recidivi": {
    nome: "Maria Recidivi", data: "c. 1880–1882", lugar: "Castiglione di Garfagnana",
    pais: ["domenico", "rosa-recidivi"], relacionados: ["ostilio"],
    resumo: "O casamento em Sacramento informa que Maria era natural de Castiglione e filha de Domenico Recidivi e Rosa.",
    ressalva: "A ligação com o grupo Recidivi matriculado no Brasil em 1896 segue em pesquisa. Isola é uma pista para localizar o nascimento.",
    fontes: ["S01", "S16", "S04", "S46", "S64"],
  },
  domenico: {
    nome: "Domenico Recidivi", lugar: "Garfagnana, Toscana",
    relacionados: ["rosa-recidivi", "maria-recidivi"],
    resumo: "Identificado como pai de Maria Recidivi no casamento de 1899. O prenome também aparece como Domingos em fontes brasileiras.",
    ressalva: "A confirmação da identidade no registro de imigração depende de documentação adicional do grupo familiar.",
    fontes: ["S16", "S04", "S61"],
  },
  "rosa-recidivi": {
    nome: "Rosa", relacionados: ["domenico", "maria-recidivi"],
    resumo: "O assento do casamento de Maria Recidivi, de 1899, identifica a mãe pelo prenome Rosa.",
    ressalva: "O sobrenome de solteira continua em aberto. Pioli é uma pista ainda sem confirmação.",
    fontes: ["S16", "S04", "S51", "S61"],
  },
  isaia: {
    nome: "Isaia Cerchi", data: "c. 1824–1825", lugar: "Usella, Cantagallo",
    pais: ["pietro-cerchi", "sara"], relacionados: ["faustina", "benedetto-1825", "rachele", "adelaide", "assunta"],
    resumo: "Fabricante de cobre e filho de Pietro Cerchi e Sara Trinci. O censo de Usella o registrou com 16 anos em 1841.",
    fatos: ["Casou-se com Faustina Ciardi em 26 de abril de 1855, na paróquia de San Lorenzo a Usella.", "Estava vivo em junho de 1884 e já era falecido em abril de 1892, segundo atos de seus filhos."],
    ressalva: "Um Benedetto Cerchi nasceu em 1825 dos mesmos pais. A idade e a paróquia são compatíveis com as de Isaia. A identidade entre os dois continua em pesquisa.",
    fontes: ["S171", "S202", "S203", "S220", "S225", "S222", "S71", "S72"],
  },
  faustina: {
    nome: "Maria Faustina Ciardi", data: "30 jan. 1835", lugar: "Vaiano, Toscana",
    pais: ["benedetto-ciardi", "rosa-macii"], relacionados: ["isaia", "clementina", "teresa-ciardi", "lodovico", "angiolo-ciardi"],
    resumo: "Nasceu em Vaiano, filha de Benedetto Ciardi e Rosa Macii. O ato pré-unitário registra seu batismo no dia seguinte.",
    fatos: ["Casou-se com Isaia Cerchi em Usella, em 1855. O nascimento indica que tinha 20 anos, embora o casamento registre 23."],
    fontes: ["S168", "S171", "S65", "S104"],
  },
  "pietro-cerchi": {
    nome: "Pietro Cerchi", data: "c. 1794", lugar: "Candeglia e Usella, Toscana",
    pais: ["benedetto-cerchi", "stella"], relacionados: ["sara", "carolina", "giovanni-1822", "rachele", "benedetto-1825", "adelaide", "emilia", "elia", "assunta"],
    resumo: "O casamento de 1822 o registra com 28 anos em San Pietro in Candeglia. O nascimento de Giovanni documenta a família em Usella já em novembro de 1822.",
    fatos: ["Casou-se com Sara Trinci em 26 de janeiro de 1822.", "Trabalhou com cobre. Estava vivo no censo de 1841 e já era falecido em março de 1866."],
    ressalva: "O nascimento e o óbito continuam em pesquisa.",
    fontes: ["S199", "S200", "S218", "S219", "S201", "S202", "S213", "S125", "S127", "S223", "S224", "S228"],
  },
  sara: {
    nome: "Sara Trinci", data: "c. 1796–1801", lugar: "Pistoia, Toscana",
    pais: ["bartolomeo", "celeste"], relacionados: ["pietro-cerchi", "carolina", "rachele", "adelaide", "assunta"],
    resumo: "Filha de Bartolomeo Trinci e Celeste Bucciantini. Casou-se com Pietro Cerchi em Candeglia em 1822 e morreu em Lucca em 29 de agosto de 1871.",
    fatos: ["O óbito informa que nasceu em Pistoia, era fiandeira e morava em Borgo a Mozzano."],
    ressalva: "As idades do casamento, do censo e do óbito sustentam estimativas diferentes de nascimento.",
    fontes: ["S199", "S218", "S219", "S202", "S213", "S116", "S117", "S118"],
  },
  "benedetto-cerchi": {
    nome: "Benedetto Cerchi", relacionados: ["stella", "pietro-cerchi"],
    resumo: "Pai de Pietro Cerchi, identificado no casamento de 1822 em San Pietro in Candeglia.",
    ressalva: "Seu casamento e seu nascimento continuam em pesquisa.",
    fontes: ["S199", "S209"],
  },
  stella: {
    nome: "Stella Tonini", relacionados: ["benedetto-cerchi", "pietro-cerchi"],
    resumo: "Mãe de Pietro Cerchi, identificada no casamento do filho em Candeglia.",
    ressalva: "Tonini é a leitura provável do sobrenome no manuscrito. Procuramos uma segunda ocorrência para confirmar a grafia.",
    fontes: ["S199", "S209"],
  },
  bartolomeo: {
    nome: "Bartolomeo Trinci", relacionados: ["celeste", "sara"],
    resumo: "Pai de Sara Trinci. O casamento de Sara registra o prenome abreviado. O óbito de 1871 traz Bartolomeo por extenso.",
    fontes: ["S199", "S116", "S118", "S209"],
  },
  celeste: {
    nome: "Celeste Bucciantini", relacionados: ["bartolomeo", "sara"],
    resumo: "Mãe de Sara Trinci. O óbito da filha informa o prenome, e o casamento em Candeglia recupera o sobrenome Bucciantini.",
    fontes: ["S199", "S116", "S118", "S209"],
  },
  "benedetto-ciardi": {
    nome: "Benedetto Ciardi", data: "c. 1799", lugar: "Vaiano, Toscana",
    pais: ["pietro-ciardi", "teresa-falcini"], relacionados: ["rosa-macii", "ferdinando-maria", "angiolo-maria", "giuseppe-ciardi"],
    resumo: "Filho de Pietro Ciardi e Teresa Falcini e pai de Maria Faustina Ciardi. O casamento em Vaiano confirma seus pais.",
    fatos: ["Casou-se com Rosa Macii em 25 de janeiro de 1823, em Vaiano.", "Estava vivo no censo de 1841 e já havia falecido quando Lodovico se casou em 1867."],
    ressalva: "O ano de nascimento é estimado. O batismo e o óbito continuam em pesquisa.",
    fontes: ["S185", "S168", "S96", "S92", "S187", "S210", "S211"],
  },
  "rosa-macii": {
    nome: "Maria Rosa Macii", data: "c. 1805", lugar: "Vaiano e Prato, Toscana",
    pais: ["pietro-macii", "francesca"], relacionados: ["benedetto-ciardi", "faustina"],
    resumo: "Casou-se com Benedetto Ciardi em Vaiano, em 1823. O óbito de 1869 registra seu marido e seus pais, Pietro Paolo Macii e Francesca Muti.",
    fontes: ["S185", "S95", "S168", "S103"],
  },
  "pietro-ciardi": {
    nome: "Pietro Ciardi", data: "c. 1768 · † 1837", lugar: "Vaiano, Toscana",
    pais: ["ferdinando", "alessandra"], relacionados: ["teresa-falcini", "benedetto-ciardi", "ferdinando-maria", "angiolo-maria", "giuseppe-ciardi"],
    resumo: "Marido de Teresa Falcini. Seu óbito e os registros de seus filhos associam a família a Vaiano.",
    fatos: ["Morreu em 22 de março de 1837.", "O nascimento de Angiolo Maria registra Pietro como filho do falecido Ferdinando Ciardi."],
    ressalva: "O sobrenome de sua mãe, Alessandra, está parcialmente encoberto no óbito. A leitura provável é Stoppioni.",
    fontes: ["S185", "S191", "S195", "S197", "S198"],
  },
  "teresa-falcini": {
    nome: "Teresa Falcini", data: "c. 1775 · † 1829", lugar: "Vaiano, Toscana",
    pais: ["giuseppe-falcini", "felice"], relacionados: ["pietro-ciardi", "benedetto-ciardi"],
    resumo: "Esposa de Pietro Ciardi. Seu óbito, em 3 de setembro de 1829, registra os pais Giuseppe Falcini e Felice Pelagatti.",
    fontes: ["S185", "S190", "S195", "S197"],
  },
  ferdinando: {
    nome: "Ferdinando Ciardi", relacionados: ["alessandra", "pietro-ciardi"],
    resumo: "Pai de Pietro Ciardi. Já era falecido quando nasceu seu neto Angiolo Maria, em 1812.",
    fontes: ["S191", "S195", "S197"],
  },
  alessandra: {
    nome: "Alessandra Stoppioni", relacionados: ["ferdinando", "pietro-ciardi"],
    resumo: "O óbito de Pietro Ciardi identifica sua mãe como Alessandra.",
    ressalva: "Stoppioni é a leitura provável da grafia parcialmente encoberta no assento.",
    fontes: ["S191", "S192"],
  },
  "giuseppe-falcini": {
    nome: "Giuseppe Falcini", relacionados: ["felice", "teresa-falcini"],
    resumo: "Pai de Teresa Falcini. Está nomeado no óbito da filha e nos nascimentos dos netos.",
    fontes: ["S190", "S195", "S197"],
  },
  felice: {
    nome: "Felice Pelagatti", relacionados: ["giuseppe-falcini", "teresa-falcini"],
    resumo: "Mãe de Teresa Falcini, registrada no óbito da filha em 1829.",
    fontes: ["S190"],
  },
  "pietro-macii": {
    nome: "Pietro Paolo Macii", relacionados: ["francesca", "rosa-macii"],
    resumo: "Pai de Maria Rosa Macii, identificado no óbito da filha em Prato, em 1869.",
    fontes: ["S95", "S185"],
  },
  francesca: {
    nome: "Francesca Muti", relacionados: ["pietro-macii", "rosa-macii"],
    resumo: "Mãe de Maria Rosa Macii, identificada no óbito da filha em Prato, em 1869.",
    fontes: ["S95", "S185"],
  },
  carolina: {
    nome: "Maria Carolina Cerchi", data: "29 jan. 1822", lugar: "Candeglia, Pistoia",
    pais: ["pietro-cerchi", "sara"], resumo: "Nasceu e foi batizada em Candeglia, três dias após o casamento dos pais.",
    ressalva: "Seu paradeiro no período do censo de 1841 continua em pesquisa.", fontes: ["S200", "S199", "S206", "S222"],
  },
  "giovanni-1822": {
    nome: "Giovanni Cerchi", data: "19 nov. 1822", lugar: "Usella, Cantagallo",
    pais: ["pietro-cerchi", "sara"],
    resumo: "Nasceu, foi batizado e morreu em Usella em 19 de novembro de 1822. Os dois assentos identificam Pietro Cerchi e Sara Trinci como pais.",
    fatos: ["O óbito registra que Giovanni viveu três horas.", "O nascimento descreve Pietro como trabalhador do cobre."],
    fontes: ["S218", "S219", "S200"],
  },
  rachele: {
    nome: "Maria Rachele Cerchi", data: "27 out. 1823", lugar: "Usella, Cantagallo",
    pais: ["pietro-cerchi", "sara"], resumo: "Nasceu e foi batizada em Usella. O censo de 1841 a registra com 17 anos no domicílio dos pais.",
    fatos: ["O nascimento permitiu corrigir a leitura anterior “Michele” para Rachele."], fontes: ["S201", "S202", "S206"],
  },
  "benedetto-1825": {
    nome: "Benedetto Cerchi", data: "03 jun. 1825", lugar: "Usella, Cantagallo",
    pais: ["pietro-cerchi", "sara"], relacionados: ["isaia"],
    resumo: "O nascimento e o batismo em Usella documentam um Benedetto Cerchi, filho de Pietro e Sara.",
    ressalva: "A identidade com Isaia é uma hipótese. O registro traz o prenome Benedetto, e a idade é compatível com a do noivo de 1855.",
    fontes: ["S203", "S171", "S202", "S206", "S220", "S222", "S223"],
  },
  adelaide: {
    nome: "Maria Adelaide Cerchi", data: "23 abr. 1827", lugar: "Usella, Cantagallo",
    pais: ["pietro-cerchi", "sara"], resumo: "Filha de Pietro e Sara no registro de nascimento de Usella. Aparece aos 14 anos no censo de 1841.",
    fontes: ["S204", "S202"],
  },
  emilia: {
    nome: "Emilia Cerchi", data: "c. 1829", lugar: "Usella, Cantagallo",
    pais: ["pietro-cerchi", "sara"], vinculo: "pesquisa",
    resumo: "O censo de 1841 registra Emilia com 12 anos no domicílio de Pietro e Sara, em Usella.",
    ressalva: "A data é estimada pela idade no censo. Local de nascimento e filiação aguardam confirmação. A busca nos volumes de nascimentos de Cantagallo e Prato de 1828 a 1830 ficou inconclusiva.",
    fontes: ["S202", "S216", "S215", "S220", "S221"],
  },
  elia: {
    nome: "Elia Cerchi", data: "09 mar. 1832", lugar: "Usella, Cantagallo",
    pais: ["pietro-cerchi", "sara"],
    resumo: "Nasceu e foi batizado em Usella em 9 de março. O registro nomeia Pietro Cerchi e Sara Trinci como pais.",
    fatos: ["O assento descreve Pietro como trabalhador do cobre e Sara como fiandeira.", "O censo de 1841 registra Elia aos 9 anos no domicílio dos pais."],
    ressalva: "A capa e o catálogo indicam 1831. O termo de encerramento identifica o livro como de 1832 e confirma o total de 183 nascimentos que aparece na capa.",
    fontes: ["S213", "S202", "S214"],
  },
  assunta: {
    nome: "Maria Assunta Cerchi", data: "18 jan. 1837", lugar: "Usella, Cantagallo",
    pais: ["pietro-cerchi", "sara"], resumo: "Nasceu e foi batizada em San Lorenzo a Usella. Seus proclamas de 1866 com Ferdinando Bettini confirmam a filiação.",
    fontes: ["S205", "S202", "S125", "S126", "S127"],
  },
  "ferdinando-maria": {
    nome: "Ferdinando Maria Ciardi", data: "10 set. 1809", lugar: "Vaiano, Toscana",
    pais: ["pietro-ciardi", "teresa-falcini"], resumo: "Irmão de Benedetto Ciardi. O registro de nascimento ajuda a documentar o núcleo familiar em Vaiano.",
    fontes: ["S197"],
  },
  "angiolo-maria": {
    nome: "Angiolo Maria Ciardi", data: "22 set. 1812", lugar: "Vaiano, Toscana",
    pais: ["pietro-ciardi", "teresa-falcini"], resumo: "Irmão de Benedetto Ciardi. O nascimento identifica também Ferdinando Ciardi como seu avô paterno.",
    fontes: ["S195"],
  },
  "giuseppe-ciardi": {
    nome: "Giuseppe Ciardi", data: "c. 1815", lugar: "Vaiano, Toscana",
    pais: ["pietro-ciardi", "teresa-falcini"], resumo: "Irmão de Benedetto. O casamento com Isabella Innocenti em Vaiano, em 23 de setembro de 1837, confirma a filiação.",
    fontes: ["S198", "S138"],
  },
  clementina: {
    nome: "Maria Clementina Ciardi", data: "c. 1825–1826", lugar: "Vaiano, Toscana",
    pais: ["benedetto-ciardi", "rosa-macii"], resumo: "O censo de 1841 a registra no mesmo domicílio que Faustina. Seu óbito identifica os pais.",
    ressalva: "O nascimento continua em pesquisa.", fontes: ["S94", "S105", "S175", "S176", "S177"],
  },
  "teresa-ciardi": {
    nome: "Teresa Ciardi", data: "c. 1830 · † 1900", lugar: "Vaiano, Toscana",
    pais: ["benedetto-ciardi", "rosa-macii"], resumo: "Filha de Benedetto e Rosa e esposa de Luigi Pieri. O censo de 1841 a registra com 11 anos.",
    fontes: ["S93", "S106"],
  },
  lodovico: {
    nome: "Lodovico Ciardi", pais: ["benedetto-ciardi", "rosa-macii"],
    resumo: "O casamento com Teresa Langianni, em 1867, documenta a filiação e informa que o pai já era falecido.",
    fontes: ["S92", "S111", "S112"],
  },
  "angiolo-ciardi": {
    nome: "Angiolo Ciardi", data: "† 1868", pais: ["benedetto-ciardi", "rosa-macii"],
    resumo: "O registro de óbito em Prato nomeia Benedetto e Rosa como pais.",
    fontes: ["S91", "S107"],
  },
  dante: {
    nome: "Dante Cerchi", lugar: "Borgo a Mozzano, Lucca",
    pais: ["isaia", "faustina"], resumo: "Os proclamas de Dante e Zelinda Motroni identificam os mesmos pais de Ostilio. Ambos aparecem em matrícula de imigração de 1895.",
    fontes: ["S73", "S02", "S03"],
  },
  leopoldo: {
    nome: "Enrico Leopoldo Cerchi", data: "12 ago. 1855 · † 1938", lugar: "Usella, Cantagallo",
    pais: ["isaia", "faustina"], resumo: "Nasceu em Usella. O casamento com Eleonora Testa e o óbito também identificam seus pais.",
    fontes: ["S87", "S70", "S82", "S83"],
  },
  ernesto: {
    nome: "Ernesto Cerchi", data: "c. 1857", pais: ["isaia", "faustina"],
    resumo: "Os proclamas com Natalina Barsanti registram a filiação e informam que Isaia ainda vivia em junho de 1884.",
    fontes: ["S71", "S74"],
  },
  "maria-concetta": {
    nome: "Maria Concetta Cerchi", data: "19 dez. 1863", pais: ["isaia", "faustina"],
    resumo: "Casou-se com Salvatore Pipitone em Palermo em 1892. O casamento registra Isaia como falecido e Faustina como mãe.",
    fontes: ["S72", "S80", "S81"],
  },
};

const linhasDePesquisa = [
  { lugar: "Candeglia · Pistoia", titulo: "Os pais de Pietro e Sara", texto: "Buscar o casamento dos pais de Pietro e dos pais de Sara, além dos batismos do casal. Uma segunda fonte pode confirmar a grafia de Tonini.", pessoa: "pietro-cerchi", fonte: "S209" },
  { lugar: "San Lorenzo a Usella · Cantagallo", titulo: "O nascimento de Isaia", texto: "O livro paroquial de batismos cobre 1825 e tem índice. A entrada de Benedetto pode esclarecer se os dois prenomes eram usados pela mesma pessoa.", pessoa: "isaia", fonte: "S220" },
  { lugar: "Vaiano · Sofignano", titulo: "O batismo de Benedetto Ciardi", texto: "Usar os pais identificados no casamento de 1823 para procurar o batismo por volta de 1799 nos livros paroquiais disponíveis.", pessoa: "benedetto-ciardi", fonte: "S211" },
  { lugar: "Castiglione di Garfagnana", titulo: "O ramo Recidivi", texto: "Procurar os batismos de filhos de Domenico e Rosa nas paróquias de Castiglione para confirmar o domicílio e descobrir o sobrenome de Rosa.", pessoa: "maria-recidivi", fonte: "S61" },
];

const notasDeFonte = {
  S02: {
    texto: "Na matrícula da Hospedaria, procure a família 55130 na página 274 do livro 47. O grupo reúne Dante, Zelinda e Ostilio Cerchi. Ostilio é registrado como irmão de Dante.",
    registros: ["S110", "S73"],
  },
  S04: {
    texto: "Na página 499 do livro 53, procure a família 108470. O grupo inclui Domenico, Rosa e uma Maria de 15 anos. O casamento de 1899 identifica os pais da noiva. A correspondência com a passageira ainda está em pesquisa.",
    registros: ["S16"],
  },
  S16: {
    texto: "O casamento foi celebrado em 27 de julho de 1899, na paróquia Nossa Senhora do Patrocínio, em Sacramento. O assento informa que Maria era de Castiglione e que seus pais eram Domenico Recidivi e Rosa.",
    registros: ["S01", "S04", "S110"],
  },
  S90: {
    texto: "O catálogo lista as duas unidades sob 1831. O termo de encerramento da unidade de segnatura 173 identifica o ano de 1832.",
    registros: ["S214", "S217"],
  },
  S65: {
    texto: "O nascimento ocorreu em 15 de setembro de 1870, às oito da noite. O pai, Isaia Cerchi, fabricante de cobre, declarou-o em 20 de setembro. O ato dá o nome da mãe, Faustina Ciardi, e indica a paróquia de San Giacomo, no lugar chamado alla Fabbrica.",
    registros: ["S110"],
  },
  S87: {
    texto: "Procure Cerchi Enrico na primeira linha da página, logo abaixo dos cabeçalhos. À esquerda aparecem a data, o pai Isaia e o avô Pietro. À direita estão Faustina Ciardi, o avô Benedetto e a paróquia de Usella.",
    registros: ["S82", "S83"],
  },
  S71: {
    texto: "Nos proclamas de 17 de junho de 1884, procure Ernesto Cerchi e Natalina Barsanti no nº 35. O registro nomeia os pais de Ernesto, Isaia Cerchi e Faustina Ciardi.",
    registros: ["S171", "S74"],
  },
  S72: {
    texto: "No ato 9 de Palermo, de 30 de abril de 1892, procure Maria Concetta Cerchi e Salvatore Pipitone. A noiva consta como filha do falecido Isaia e de Faustina. Os anexos dão a data de nascimento de Maria Concetta.",
    registros: ["S80", "S171"],
  },
  S73: {
    texto: "Nos proclamas nº 5 de Borgo a Mozzano, procure Dante Cerchi e Zelinda Motroni. O registro indica que Dante era filho de Isaia Cerchi e Faustina Ciardi.",
    registros: ["S02", "S110", "S171"],
  },
  S92: {
    texto: "A continuação do ato tem os dados dos noivos. Ela identifica Lodovico como filho do falecido Benedetto Ciardi.",
    registros: ["S185"],
  },
  S186: {
    texto: "A entrada de Vaiano registra o casamento de Benedetto Ciardi e Rosa Macii em 25 de janeiro de 1823. O registro identifica Pietro Ciardi e Teresa Falcini como pais do noivo. A filiação de Rosa é corroborada pelo óbito de 1869, e o ato de nascimento de Faustina liga o casal à geração seguinte.",
    registros: ["S185", "S95", "S168", "S210"],
  },
  S187: {
    texto: "O catálogo diocesano identifica livros em San Salvatore a Vaiano, Santi Vito e Modesto a Sofignano e San Lorenzo a Usella. O livro de casamentos de Vaiano cobre 1823. Os livros de batismos de Sofignano e Usella cobrem a janela estimada para o nascimento de Benedetto Ciardi.",
    registros: ["S210", "S211", "S212", "S194"],
  },
  S196: {
    texto: "O casamento de Benedetto em Vaiano confirmou Pietro Ciardi e Teresa Falcini. Seus óbitos e os atos dos filhos acrescentaram nomes à geração anterior. A busca no índice de batismos de Prato para 1797–1801 segue inconclusiva.",
    registros: ["S185", "S190", "S191", "S195", "S197", "S198", "S194"],
  },
  S206: {
    texto: "O casamento de 26 de janeiro de 1822 localiza Pietro e Sara em Candeglia e nomeia os quatro pais. Carolina nasceu em Candeglia em janeiro e Giovanni nasceu em Usella em novembro do mesmo ano. O censo de 1841 registra Rachele aos 17 anos. A relação entre o nascimento de Benedetto, em 1825, e Isaia segue em pesquisa.",
    registros: ["S199", "S200", "S218", "S201", "S202", "S203", "S204", "S205", "S171", "S213"],
  },
  S207: {
    texto: "Foram examinados os volumes matrimoniais de 1822 de Pistoia, Porta al Borgo, Porta Carratica, Porta Lucchese, Porta San Marco e Montale. O casamento foi localizado em Porta San Marco.",
    registros: ["S199", "S206"],
  },
  S213: {
    texto: "Na imagem 3 do livro, localize o progressivo 36 na primeira coluna da página esquerda, aproximadamente a um terço da altura. A linha registra “Cerchi Elia”, Pietro e “Trinci Sara”. As colunas de nascimento e batismo trazem 9 de março. A página direita identifica Usella.",
    registros: ["S214", "S217", "S202"],
  },
  S214: {
    texto: "Na página esquerda, o registrador certifica 183 nascimentos em 1832. A capa apresenta o mesmo total. O censo de 1841 registra Elia com 9 anos, idade compatível com o ano do encerramento.",
    registros: ["S217", "S202"],
  },
  S216: {
    texto: "Foram examinadas as colunas de nomes nos volumes civis de Cantagallo e Prato de 1828 a 1830 e de Vernio de 1829. A busca ficou inconclusiva. O repertório feminino de Florença permite ampliar a consulta por sobrenome a outros municípios e anos entre 1828 e 1834.",
    registros: ["S202", "S215", "S220", "S221"],
    volumes: [
      ["Cantagallo, 1828", "https://antenati.cultura.gov.it/ark:/12657/an_ua36223091"],
      ["Cantagallo, 1829", "https://antenati.cultura.gov.it/ark:/12657/an_ua36223339"],
      ["Cantagallo, 1830", "https://antenati.cultura.gov.it/ark:/12657/an_ua36223587"],
      ["Prato, 1828", "https://antenati.cultura.gov.it/ark:/12657/an_ua36223247"],
      ["Prato, 1829", "https://antenati.cultura.gov.it/ark:/12657/an_ua36223495"],
      ["Prato, 1830", "https://antenati.cultura.gov.it/ark:/12657/an_ua36223744"],
      ["Vernio, 1829", "https://antenati.cultura.gov.it/ark:/12657/an_ua36223549"],
    ],
  },
  S218: {
    texto: "Na imagem 7, procure o progressivo 157, penúltima entrada da página esquerda. A linha traz “Cerchi Giovanni”, “Pietro” e “Sara Trinci”. O mês de novembro aparece por extenso na entrada 151 e é repetido por sinal de idem na linha de Giovanni. Na página direita, Usella é a paróquia, também indicada por idem.",
    registros: ["S219", "S200", "S201"],
  },
  S219: {
    texto: "Na imagem 5, procure o progressivo 94 na margem esquerda, pouco abaixo da metade da página. A linha traz “Cerchi Giovanni”, os pais e três horas de vida. O mês de novembro aparece por extenso no progressivo 85. Usella está escrita nas colunas de domicílio e paróquia.",
    registros: ["S218", "S222"],
  },
  S220: {
    texto: "Na ficha do catálogo, a seção Contenuto e struttura descreve um índice nominal organizado pelo pároco Giuseppe Tondi e menciona uma cópia paroquial dos nascimentos de 1823 a 1836. Os dois instrumentos cobrem a busca pelo batismo de Benedetto e pelo nascimento de Emilia.",
    registros: ["S203", "S215", "S221", "S222", "S227"],
  },
  S221: {
    texto: "O levantamento paroquial de 1829–1830 pode mostrar quais filhos moravam com Pietro e Sara mais de uma década antes do censo de 1841. A família ainda precisa ser localizada no manuscrito.",
    registros: ["S202", "S220", "S216", "S226"],
  },
  S222: {
    texto: "A consulta às colunas de nomes dos dez volumes de óbitos de Cantagallo de 1822 a 1831 encontrou Giovanni em 1822. Para Benedetto, filho de Pietro e Sara nascido em 1825, e Maria Carolina, a leitura ficou inconclusiva nessa série. A hipótese sobre a identidade de Benedetto e Isaia segue em aberto.",
    registros: ["S219", "S200", "S203", "S220", "S223"],
    volumes: [
      ["Cantagallo, 1822", "https://antenati.cultura.gov.it/ark:/12657/an_ua36216890"],
      ["Cantagallo, 1823", "https://antenati.cultura.gov.it/ark:/12657/an_ua36217141"],
      ["Cantagallo, 1824", "https://antenati.cultura.gov.it/ark:/12657/an_ua36217391"],
      ["Cantagallo, 1825", "https://antenati.cultura.gov.it/ark:/12657/an_ua36217640"],
      ["Cantagallo, 1826", "https://antenati.cultura.gov.it/ark:/12657/an_ua36217887"],
      ["Cantagallo, 1827", "https://antenati.cultura.gov.it/ark:/12657/an_ua36218116"],
      ["Cantagallo, 1828", "https://antenati.cultura.gov.it/ark:/12657/an_ua36218364"],
      ["Cantagallo, 1829", "https://antenati.cultura.gov.it/ark:/12657/an_ua36218613"],
      ["Cantagallo, 1830", "https://antenati.cultura.gov.it/ark:/12657/an_ua36218863"],
      ["Cantagallo, 1831", "https://antenati.cultura.gov.it/ark:/12657/an_ua36219112"],
    ],
  },
  S225: {
    texto: "O índice matrimonial foi compilado pelo pároco Giuseppe Tondi. O livro abrange abril de 1855 e permite conferir a versão paroquial do casamento de Isaia e Faustina.",
    registros: ["S171", "S220"],
  },
  S228: {
    texto: "O catálogo lista levantamentos paroquiais de 1843, 1849 e 1866–1871, unidades 4916 a 4918. Eles oferecem datas para testar a presença de Pietro e Sara em Usella depois do censo de 1841.",
    registros: ["S202", "S223", "S224"],
    volumes: [
      ["Ficha de 1843", "https://www.beweb.chiesacattolica.it/UI/fondi_html/CEI259A000012004001/UA/4916.html"],
      ["Ficha de 1849", "https://www.beweb.chiesacattolica.it/UI/fondi_html/CEI259A000012004001/UA/4917.html"],
      ["Ficha de 1866–1871", "https://www.beweb.chiesacattolica.it/UI/fondi_html/CEI259A000012004001/UA/4918.html"],
    ],
  },
};
