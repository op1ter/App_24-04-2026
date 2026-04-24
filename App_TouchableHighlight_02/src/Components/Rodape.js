import React from 'react';
import { Text, View, Image } from 'react-native';
import { estilos } from "../../styleSheet/Estilo";

function Rodape() {
    return (
        <View style={estilos.rodape}>
            <Text>João & Pedro</Text>
            <Text>24/04/2026</Text>
        </View>
    );
}
export default Rodape;