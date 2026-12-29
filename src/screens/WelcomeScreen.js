import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen({ navigation }) {

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.content}>

        <Image
          source={require('../../assets/telegram.png')}
          style={styles.logo}
        />

        <Text style={styles.title}>
          Telegram
        </Text>

        <Text style={styles.description}>
          The world's fastest messaging app.
          {'\n'}
          It is free and secure.
        </Text>

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('PhoneNumber')}
      >

        <Text style={styles.buttonText}>
          Start Messaging
        </Text>

      </TouchableOpacity>

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingBottom: 40,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 15,
  },

  description: {
    fontSize: 17,
    color: '#707070',
    textAlign: 'center',
    lineHeight: 25,
  },

  button: {
    backgroundColor: '#2AABEE',
    width: '85%',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

});