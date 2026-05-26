import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
// Importamos a nossa lista de pilotos do arquivo que criamos
import { pilots } from './pilots';

export default function App() {
  return (
    // ScrollView permite rolar a tela para baixo caso tenha muitas cartas
    <ScrollView style={styles.container}>
      
      {/* Título do App */}
      <Text style={styles.appTitle}>Super Trunfo F1</Text>

      {/* --- CARTA DO PILOTO 1 (pilots[0]) --- */}
      <View style={styles.card}>
        <Image source={pilots[0].imagem} style={styles.pilotImage} />
        
        <View style={styles.infoContainer}>
          <Text style={styles.nameText}>{pilots[0].nome}</Text>
          <Text style={styles.teamText}>Equipe: {pilots[0].equipe}</Text>
          <Text style={styles.countryText}>País: {pilots[0].pais}</Text>
          
          {/* O comando repeat repete a estrela a quantidade de vezes que definimos no arquivo js */}
          <Text style={styles.starsText}>{'⭐'.repeat(pilots[0].estrelas)}</Text>
          
          <Text style={styles.descriptionText}>{pilots[0].descricao}</Text>
        </View>
      </View>

      {/* --- CARTA DO PILOTO 2 (pilots[1]) --- */}
      <View style={styles.card}>
        <Image source={pilots[1].imagem} style={styles.pilotImage} />
        
        <View style={styles.infoContainer}>
          <Text style={styles.nameText}>{pilots[1].nome}</Text>
          <Text style={styles.teamText}>Equipe: {pilots[1].equipe}</Text>
          <Text style={styles.countryText}>País: {pilots[1].pais}</Text>
          <Text style={styles.starsText}>{'⭐'.repeat(pilots[1].estrelas)}</Text>
          <Text style={styles.descriptionText}>{pilots[1].descricao}</Text>
        </View>
      </View>

      {/* --- CARTA DO PILOTO 3 (pilots[2]) --- */}
      <View style={styles.card}>
        <Image source={pilots[2].imagem} style={styles.pilotImage} />
        
        <View style={styles.infoContainer}>
          <Text style={styles.nameText}>{pilots[2].nome}</Text>
          <Text style={styles.teamText}>Equipe: {pilots[2].equipe}</Text>
          <Text style={styles.countryText}>País: {pilots[2].pais}</Text>
          <Text style={styles.starsText}>{'⭐'.repeat(pilots[2].estrelas)}</Text>
          <Text style={styles.descriptionText}>{pilots[2].descricao}</Text>
        </View>
      </View>

    </ScrollView>
  );
}

// Aqui criamos o "guarda-roupa" com todas as estilizações da tela
const styles = StyleSheet.create({
  // Fundo cinza escuro para a tela toda
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E', 
    paddingTop: 50, // Dá um espaço do topo do celular
  },
  appTitle: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  // O formato da carta
  card: {
    backgroundColor: '#FFF', // Fundo branco
    marginHorizontal: 20, // Distância das bordas laterais do celular
    marginBottom: 30, // Distância para a próxima carta
    borderRadius: 15, // Quinas arredondadas
    overflow: 'hidden', // Corta a imagem se ela passar da borda arredondada
  },
  pilotImage: {
    width: '100%', // Ocupa toda a largura da carta
    height: 250, // Altura fixa
  },
  infoContainer: {
    padding: 15, // Espaço entre o texto e as bordas da carta
  },
  nameText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  teamText: {
    fontSize: 16,
    color: '#555',
  },
  countryText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  starsText: {
    fontSize: 18,
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 14,
    color: '#333',
    fontStyle: 'italic', // Deixa a letra em itálico
  }
});