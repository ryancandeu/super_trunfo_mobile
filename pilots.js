// Exportamos a constante 'pilots' para poder usá-la no App.js
export const pilots = [
  {
    nome: "Lewis Hamilton",
    descricao: "Heptacampeão mundial, conhecido por sua maestria em corridas com chuva.",
    equipe: "Mercedes",
    pais: "Reino Unido",
    estrelas: 5,
    // Usamos o require() para puxar a imagem local da pasta assets
    imagem: require('./assets/hamilton.jpg')
  },
  {
    nome: "Max Verstappen",
    descricao: "Jovem prodígio, piloto extremamente agressivo e tricampeão mundial.",
    equipe: "Red Bull Racing",
    pais: "Países Baixos",
    estrelas: 5,
    imagem: require('./assets/max.jpg')
  },
  {
    nome: "Fernando Alonso",
    descricao: "Bicampeão mundial, um dos pilotos mais experientes e táticos do grid.",
    equipe: "Aston Martin",
    pais: "Espanha",
    estrelas: 4,
    imagem: require('./assets/alonso.jpg')
  }
];