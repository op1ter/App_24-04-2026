import React from 'react';
import { Text, View, Image } from 'react-native';
import { estilos } from "../../styleSheet/Estilo";

function Cabecalho() {
    let img_logo = require('../imagens/logo.png');
    return (
        <View style={estilos.cabecalho}>
            <Image source={img_logo} 
                style={{width: 200, height: 100, borderWidth: 3, marginTop: 10}} />
            <Text style={estilos.subtitulo}>DSV - MOBILE</Text>
        </View>
    );
}
export default Cabecalho;