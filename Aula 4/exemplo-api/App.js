// @ts-nocheck
import { useEffect, useState } from "react"
import api from "./src/service/api.js"
import { Button, StyleSheet,Image, View,ScrollView } from "react-native"

export default function app(){
  const [cats, setCats] = useState([])
  useEffect(()=>{
    buscar()
  },[])

  //https://api.thecatapi.com/v1/imagens/search?limit=1

  async function buscar(){
    try {
      const result = await api.get('https://api.thecatapi.com/v1/images/search?limit=1')
      console.log(result.data)
      setCats(result.data);
    } catch (error) {
      console.log(error)
    }
  }

  const _render=()=>{
    const vet=[];
    cats.map((item,index)=>{
      vet.push(
        <View style={styles.card} key={index}>
          <Image
            source={{uri:item.url}}
            width={700}
            height={700}

          />
        </View>
      )
    })
    return vet
  }
  return(
    <View style={styles.container}>
      <Button 
        title="Clique aqui!" 
        onPress={() => buscar()} 
      />
      <ScrollView>
        {_render()}
      </ScrollView>

    </View>

  )
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
    backgroundColor: '#fff'
  },
  card:{
    marginTop: 100,
    width: '100%',
    alignItems: 'center'
  }
});