import { View, Text, StyleSheet, TextInput, Switch } from "react-native";
import { SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context'
import { useState, useEffect } from 'react'
import {s, vs} from 'react-native-size-matters'
import SegmentedControl from '@react-native-segmented-control/segmented-control'
import AsyncStorage from "@react-native-async-storage/async-storage"

export default function SettingsScreen() {

    const [theme, setTheme] = useState<number | null>(0)
    const [autoPlay, setAutoPlay] = useState<boolean | null>(false)
    const [category, setCategory] = useState<string | null>("")
 
    const loadData = async()=>{
        try {
            const storagedTheme = await AsyncStorage("theme")
            const storagedAutoPlay = await AsyncStorage("autoPlay")
            const storageCategory = await AsyncStorage("category")

            if(storagedTheme){ // se existir storagedTheme
                setTheme(Number(storagedTheme))
            }

            if(storagedAutoPlay){ // se existir storagedTheme
                setAutoPlay(storagedAutoPlay === "true")
            }

            if(storageCategory){ // se existir storagedTheme
                setAutoPlay(storageCategory)
            }

        } catch (error) {
            console.log("Erro ao carregar os ajustes: ", error)
        }
    }

    useEffect(()=>{
        loadData()
    }, []) // [] significa: execute quando a tela carregar

    useEffect(()=>{
        if(theme){
            AsyncStorage.setItem("theme", String(theme))
        }
    }, [theme]) // toda vez que o theme for alterado

        useEffect(()=>{
        if(autoPlay){
            AsyncStorage.setItem("autoPlay", String(autoPlay))
        }
    }, [autoPlay]) // toda vez que o autoPlay for alterado
    useEffect(()=>{
        if(category){
            AsyncStorage.setItem("category", category)
        }
    }, [category]) // toda vez que o category for alterado

    return(
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <Text style={styles.title}>Ajustes</Text>

                {/*Tema de cores */}
                <Text style={styles.sectionTitle}>TEMA</Text>
                <SegmentedControl
                style={{marginBottom: 32}}
                values={["Vermelho", "Azul", "Laranja"]}
                selectedIndex={0}
                onChange={(event)=> {
                    setTheme(event.nativeEvent.selectedSegmentIndex)
                }}  
                />

                {/* Auto Play */}
                <View style={styles.autoPlaySection}>
                    <Text style={[styles.sectionTitle, {marginBottom: 0}]}>AUTOPLAY</Text>
                    <Switch
                    value={autoPlay}
                    onValueChange={setAutoPlay}
                    trackColor={{false: "#bbb", true: "#EB4435"}}
                    thumbColor={'white'}
                    />
                </View>

                {/* Categoria */}
                <Text style={styles.sectionTitle}>CATEGORIA FAVORITA</Text>
                <TextInput
                    style={styles.input}
                    value={category}
                    onChangeText={setCategory}
                    placeholder="Digite sua categoria favorita"
                />

            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F2F2F7",
        paddingTop: 20,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        marginBottom: 24
    },
    sectionTitle: {
        fontSize: s(12),
        color: '#8d8d8d',
        marginBottom: 14,
    },
    autoPlaySection: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 32
    },
    input: {
        height: 42,
        backgroundColor: '#FFF',
        borderRadius: 8,
        paddingHorizontal: 10,
        marginBottom: 20
    }

})