import React from 'react';
import {Text, View, Image } from 'react-native';
import Cabecalho from "./src/Components/Cabecalho";
import Conteudo from "./src/Components/Conteudo";
import Rodape from "./src/Components/Rodape";
import { estilos } from "./styleSheet/Estilo";

function App() {
  return (
    <View style={estilos.fundo}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </View>
  );
}
export default App;