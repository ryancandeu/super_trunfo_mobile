import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

// IMPORTANTE: Os pontinhos '../../' fazem o código sair da pasta (tabs), 
// sair da pasta app, e buscar o arquivo pilots.js na pasta principal do projeto.
import { pilots } from '../../pilots';

export default function HomeScreen() {
  return (
    // ScrollView permite rolar a tela para baixo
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

// O nosso "guarda-roupa" de estilos continua igualzinho
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E', 
    paddingTop: 60, // Aumentei um pouco para não ficar em cima da barra do celular
    paddingBottom: 40,
  },
  appTitle: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFF', 
    marginHorizontal: 20, 
    marginBottom: 30, 
    borderRadius: 15, 
    overflow: 'hidden', 
  },
  pilotImage: {
    width: '100%', 
    height: 250, 
  },
  infoContainer: {
    padding: 15, 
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
    fontStyle: 'italic',
  }
});