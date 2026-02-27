import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => { setContador(contador + 1); };

  const decrementar = () => { setContador(contador - 1); };

  const reiniciar = () => {
    setContador(0)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador Digital</Text>

      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={styles.botaoMenos} onPress={decrementar}>
          <Text style={styles.estiloTexto}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoMais} onPress={incrementar}>
         <Text style={styles.estiloTexto}>+</Text>
        </TouchableOpacity>

          <TouchableOpacity style={styles.reiniciar} onPress={reiniciar}>
         <Text style={styles.estiloTexto}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#68aae7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  titulo: {
    fontSize: 25,
    marginBottom: 20,
    fontFamily: 'Georgia',
    color: '#e3e7eb',
  },

  estiloTexto: {
    fontSize: 14,
    fontFamily: 'Georgia',
    color: '#e3e7eb',
  },

  numero: {
    fontSize: 48,
    marginBottom: 20,
    color: '#e3e7eb',
    fontFamily: 'Georgia',
  },

  linhaDeBotoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  botaoMais: {
    backgroundColor: '#5c93c7',
    
    padding: 12,
    margin: 10,
    borderRadius: 8,
    width: 75,
    height: 40,
    alignItems: 'center',
  },

  botaoMenos: {
    backgroundColor: '#5c93c7',
    padding: 12,
    margin: 10,
    borderRadius: 8,
    width: 75,
    height: 40,
    alignItems: 'center',
  },

  reiniciar: {
    backgroundColor: '#5c93c7',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    width: 75,
    height: 40,
  }

});
