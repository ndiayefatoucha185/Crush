import React, {useState} from 'react';
import {StatusBar} from 'expo-status-bar';
import {View, Image, Pressable, Text, StyleSheet, BackHandler} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {screens} from './screens';

export default function App(){
 const [index,setIndex]=useState(0);
 const next=()=>setIndex(i=>Math.min(screens.length-1,i+1));
 const prev=()=>setIndex(i=>Math.max(0,i-1));
 React.useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{if(index>0){prev();return true;}return false;});return ()=>sub.remove();},[index]);
 return <SafeAreaView style={s.root} edges={['top','bottom']}><StatusBar hidden/><Image source={screens[index]} style={s.frame} resizeMode="contain"/><Pressable style={s.left} onPress={prev}/><Pressable style={s.right} onPress={next}/><View style={s.progress} pointerEvents="none"><Text style={s.count}>{index+1} / {screens.length}</Text></View></SafeAreaView>
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:'#0B0B0D',justifyContent:'center'},frame:{width:'100%',height:'100%'},left:{position:'absolute',left:0,top:'12%',bottom:'12%',width:'9%'},right:{position:'absolute',right:0,top:'12%',bottom:'12%',width:'9%'},progress:{position:'absolute',bottom:4,right:7,backgroundColor:'rgba(10,10,12,0.45)',borderRadius:8,paddingHorizontal:5,paddingVertical:2},count:{color:'rgba(226,194,119,0.45)',fontSize:8}});
