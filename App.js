import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Switch, Alert } from 'react-native';
import { Slider } from 'react-native-elements';
import { Picker } from '@react-native-picker/picker';

export default function SliderComponent() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [result, setResult] = useState("");
  const mostrarResult = () => {
    if (nome.trim() === "" || idade.trim() === "" || sexo.trim() === "") {
      console.log("⚠️ Campos vazios detectados!");
      Alert.alert(
        "Atenção ⚠️",
        "Por favor, preencha todos os campos antes de continuar."
      );
      setResult("");
    } else {
      setResult("Cadastro realizado com sucesso!");
    };
    if (nome.trim() === '' || idade.trim() === '' || sexo.trim() === '') {
      setResult("⚠️ Preencha todos os campos antes de continuar!");
    }
};
  const [valor, setValor] = useState(0);
  const [valor1, setValor1] = useState(false);
  const [sexo, setSexo] = useState("");
  const [pickerSexo] = useState("");
  const [botaoContainer] = useState("");
  const [slider] = useState("");
  const [Cadastro] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>NullBank</Text>
      <Text style={styles.Cadastro}>Cadastro</Text>
      <TextInput
      style={styles.input}
      placeholder="Digite seu Nome"
      value={nome}
      onChangeText={setNome}
      />
      <TextInput
      style={styles.input}
      placeholder="Insira a sua idade"
      value={idade}
      onChangeText={setIdade}
      />
      <View style={styles.botaoContainer}>
        <Button title="Cadastrar" onPress={mostrarResult} color="#7B42F6" />
      </View>
      {result !== "" &&(
        <Text style={styles.result}>{result}</Text>
      )}
      <Text style={styles.pickerSexo}>Sexo</Text>
      <Picker
      selectedValue={sexo}
      onValueChange={(itemValue) => setSexo(itemValue)}
      style={styles.picker}
      >
        <Picker.Item label="Selecione" value="" />
        <Picker.Item key={1} value={'Masculino'} label='Masculino'/>
        <Picker.Item key={2} value={'Feminino'} label='Feminino'/>
      </Picker>
      <Text style = {styles.limite}>Limite inicial da conta: R${(valor.toFixed(0))}</Text>
      <Slider style={{width:300}}
        value = {valor}
        onValueChange={setValor}
        step={1}
        thumbStyle={{height:15, width:15,  backgroundColor:"#7a00b1"}}
        trackStyle={{height:10, borderRadius: 15}}
        minimumValue={0}
        maximumValue={100}
        minimumTrackTintColor='# 4B0082'
        maximumTrackTintColor='#2e1460'
      />
      <Text style = {styles.slider}>Você é estudante ?</Text>
      <Switch
        value={valor1}
        onValueChange={(valorSwitch) => setValor1(valorSwitch)}
        minimumTrackTintColor=''
      />
      <Text>{valor1 ? "Sim" : "Não"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  titulo:{
    fontSize: 50,
    fontWeight: "bold",
    marginBottom: 100,
    
  },
  container: {
    flex: 1,
    backgroundColor: '#d9abff',
    alignItems: 'center',
    justifyContent: 'center',

  },
  input: {
    width: "50%",
    height: 35,
    borderColor: "#888",
    borderWidth: 1,
    borderRadius: 10,
    marginVertical: 15,
    paddingHorizontal: 10,
    backgroundColor: "#fff"
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    color: "#333",
  },
  picker: {
    width: '11%',
    height: 35,
    backgroundColor: '#fff',
    borderColor: '#888',
    borderWidth: 1,
    borderRadius: 10,
    marginVertical: 10,
    paddingHorizontal: 10,
    justifyContent: 'center',
    elevation: 4,
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    color: "green",
    fontWeight: "bold",
    backgroundColor: "#e8ffe8",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
    textAlign: "center"
  },
  limite: {
    marginTop: 25,
    marginBottom: -10,
    fontSize: 16,
    fontWeight: '500',
  },
  pickerSexo: {
    marginTop: 30,
    marginBottom: -5,
    fontWeight: '500'
  },
  botaoContainer: {
    backgroundColor: '#7B42F6',
    borderRadius: 100,
    paddingVertical: 6,
    paddingHorizontal: 15,
    marginTop: 20,
    width: '50%',
    alignItems: 'center',
    elevation: 4
  },
  slider: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: 10
  },
  Cadastro: {
    fontSize: 30,
    fontWeight: '500',
    marginBottom: 50,
    marginTop: -100
  }
});
