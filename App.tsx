import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import RootNav from './src/navigation';
export default function App(){ return (<SafeAreaView style={{flex:1}}><StatusBar barStyle="light-content"/><RootNav/></SafeAreaView>);}