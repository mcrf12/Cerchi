// Dados do mapa "Onde nasceram".
// Nomes, datas, pais e ramos vêm de dados.js. Aqui ficam só o lugar de nascimento de cada pessoa
// e as coordenadas dos lugares. Quem não aparece em `nascimentos` entra na lista "Ainda sem lugar de nascimento".
//
// regiao: nome usado quando os pontos vizinhos se juntam num só marcador ao afastar o mapa.
//
// certeza:
//   "nascimento" — lugar lido no próprio assento de nascimento ou batismo
//   "declarado"  — lugar declarado em outro registro (casamento, óbito, anexos)
//   "estimado"   — inferido de onde a família morava na época; ainda sem documento

const lugaresDeNascimento = {
  "villa-collemandina": {
    nome: "Villa Collemandina", detalhe: "Garfagnana · Lucca", regiao: "Garfagnana",
    coord: [44.15876, 10.39774],
  },
  "castiglione": {
    nome: "Castiglione di Garfagnana", detalhe: "Garfagnana · Lucca", regiao: "Garfagnana",
    coord: [44.14995, 10.41090],
    nota: "O casamento de 1899 diz apenas que Maria era natural de Castiglione. O ponto marca o centro do comune. Isola, onde os pais morreram, é uma pista.",
  },
  "cerageto": {
    nome: "Cerageto", detalhe: "Castiglione di Garfagnana · Lucca", regiao: "Garfagnana",
    coord: [44.16710, 10.41403],
  },
  "cavia": {
    nome: "Cavia", detalhe: "Paróquia de San Pietro, junto a Isola · Castiglione di Garfagnana", regiao: "Garfagnana",
    coord: [44.16964, 10.42925],
  },
  "montignoso": {
    nome: "Montignoso", detalhe: "Massa-Carrara", regiao: "Montignoso",
    coord: [44.01929, 10.17643],
    nota: "A declaração de 1854 diz apenas que Luisa era natural de Montignoso. O ponto marca o centro do comune.",
  },
  "borgo-a-mozzano": {
    nome: "Borgo a Mozzano", detalhe: "Paróquia de San Giacomo · Lucca", regiao: "Borgo a Mozzano",
    coord: [43.97895, 10.54570],
  },
  "pisa": {
    nome: "Pisa", detalhe: "Pisa", regiao: "Pisa",
    coord: [43.71594, 10.40186],
    nota: "O óbito de Domenico diz que nasceu em Pisa e veio do hospital da cidade. O ponto marca o centro da cidade.",
  },
  "pistoia": {
    nome: "Pistoia", detalhe: "Pistoia", regiao: "Pistoia",
    coord: [43.93362, 10.91742],
    nota: "O óbito de Sara diz apenas que nasceu em Pistoia. O ponto marca o centro da cidade.",
  },
  "candeglia": {
    nome: "Candeglia", detalhe: "San Pietro in Candeglia · Pistoia", regiao: "Pistoia",
    coord: [43.95357, 10.94300],
  },
  "usella": {
    nome: "Usella", detalhe: "San Lorenzo a Usella · Cantagallo, Prato", regiao: "Val di Bisenzio",
    coord: [43.98628, 11.13028],
  },
  "vaiano": {
    nome: "Vaiano", detalhe: "San Salvatore a Vaiano · Prato", regiao: "Val di Bisenzio",
    coord: [43.96901, 11.12407],
  },
};

const nascimentos = {
  // Antepassados
  quinto: { lugar: "villa-collemandina", certeza: "nascimento", base: "Extrato de nascimento, ato 48 de 1912" },
  ostilio: { lugar: "borgo-a-mozzano", certeza: "nascimento", base: "Ato civil 278 de 1870" },
  "maria-recidivi": { lugar: "castiglione", certeza: "declarado", base: "Casamento de 1899: natural de Castiglione" },
  domenico: { lugar: "pisa", certeza: "declarado", base: "Óbito de 1918: nascido em Pisa" },
  "rosa-recidivi": { lugar: "cerageto", certeza: "nascimento", base: "Ato 78 de 1858" },
  "pasquale-pioli": { lugar: "cerageto", certeza: "declarado", base: "Casamento de 1854: nascido em Cerageto" },
  "chiara-pioli": { lugar: "cavia", certeza: "declarado", base: "Certidão paroquial do casamento de 1854" },
  "luisa-amborini": { lugar: "montignoso", certeza: "declarado", base: "Casamento da filha em 1854: natural de Montignoso" },
  isaia: { lugar: "usella", certeza: "estimado", base: "A família morava em Usella de 1822 a 1841" },
  faustina: { lugar: "vaiano", certeza: "nascimento", base: "Nascimento pré-unitário de 1835" },
  sara: { lugar: "pistoia", certeza: "declarado", base: "Óbito de 1871: nascida em Pistoia" },

  // Irmãos e irmãs dos antepassados
  carolina: { lugar: "candeglia", certeza: "nascimento", base: "Nascimento e batismo de 1822" },
  "giovanni-1822": { lugar: "usella", certeza: "nascimento", base: "Nascimento e batismo de 1822" },
  rachele: { lugar: "usella", certeza: "nascimento", base: "Nascimento e batismo de 1823" },
  "benedetto-1825": { lugar: "usella", certeza: "nascimento", base: "Nascimento e batismo de 1825" },
  adelaide: { lugar: "usella", certeza: "nascimento", base: "Nascimento de 1827" },
  emilia: { lugar: "usella", certeza: "estimado", base: "Censo de 1841 no domicílio dos pais" },
  elia: { lugar: "usella", certeza: "nascimento", base: "Nascimento e batismo de 1832" },
  assunta: { lugar: "usella", certeza: "nascimento", base: "Nascimento e batismo de 1837" },
  "ferdinando-maria": { lugar: "vaiano", certeza: "nascimento", base: "Nascimento de 1809" },
  "angiolo-maria": { lugar: "vaiano", certeza: "nascimento", base: "Nascimento de 1812" },
  "giuseppe-ciardi": { lugar: "vaiano", certeza: "estimado", base: "A família morava em Vaiano" },
  clementina: { lugar: "vaiano", certeza: "estimado", base: "Censo de 1841 em Vaiano" },
  "teresa-ciardi": { lugar: "vaiano", certeza: "estimado", base: "Censo de 1841 em Vaiano" },
  leopoldo: { lugar: "usella", certeza: "nascimento", base: "Batizado como Enrico em 1855" },
  ernesto: { lugar: "borgo-a-mozzano", certeza: "nascimento", base: "Extrato de batismos de 1857" },
  "maria-concetta": { lugar: "borgo-a-mozzano", certeza: "declarado", base: "Anexos do casamento de 1892" },
  dante: { lugar: "borgo-a-mozzano", certeza: "estimado", base: "A família morava em Borgo a Mozzano desde 1857" },
};
