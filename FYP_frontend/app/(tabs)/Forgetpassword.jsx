import React, { useState } from 'react';
import { Text, View, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AntDesign } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import tw from 'twrnc';

function Forgetpassword01() {


  const [email, setEmail] = useState('');

  const handleCreateAccount = () => {
    if (!email.trim()) {
      Alert.alert('Incomplete Fields', 'Please fill out the email field');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    Alert.alert('Email Submitted', 'You have received an OTP on this Email', [
      {
        text: 'OK',
        onPress: () => {
          router.push('/Digit');
        },
      },
    ]);

    setEmail('');
  };

  return (
    <LinearGradient
      colors={['#F28A8C', '#6D597A', '#000000']}
      style={tw`flex-1 px-8`}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={tw`flex-row items-center justify-between mt-20 mb-4`}>
        <Text style={[tw`text-4xl text-white`, { fontFamily: 'Gilroy-SemiBold' }]}>Forgot{'\n'}Password</Text>
        <Image source={require('../../assets/images/logo.png')} style={tw`w-15 h-10 -mt-5`} />
      </View>
      <Text style={[tw`text-sm  text-white mt-2 mb-15 leading-5`, { fontFamily: 'Gilroy-Medium' }]}>
        Enter your email for the verification {'\n'}process, we will send a 4-digit code to your {'\n'} email.
      </Text>
      <Text style={[tw`text-sm text-white mb-2 mt-4 `, { fontFamily: 'Gilroy-SemiBold' }]}>Your Email</Text>
      <View style={tw`mb-8`}>
        <View style={tw`relative w-full`}>
          <TextInput
            style={[
              tw`h-14 border-2 border-gray-200 rounded-[16px] text-white px-5 pr-12 text-base w-full`,
              { fontFamily: 'Gilroy-Medium' }
            ]}
            placeholder="Hirsto@gmail.com"
            placeholderTextColor="rgba(255, 255, 255, 0.6)"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <Image source={require('../../assets/images/icon1.png')} style={tw`absolute right-4 w-5 h-5 top-4`} />
        </View>
      </View>

      <TouchableOpacity style={tw`flex-row items-center justify-center bg-white/10 border border-white/20 rounded-lg py-3 mt-6 rounded-[16px]`} onPress={handleCreateAccount}>
        <Text style={[tw`text-white text-base mr-2`, { fontFamily: 'Gilroy-Regular' }]}>
          Continue
        </Text>
        <AntDesign name="arrowright" size={20} color="white" />
      </TouchableOpacity>
    </LinearGradient>
  );
}

export default Forgetpassword01;
