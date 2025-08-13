import React, { useState } from 'react';
import { Text, View, Image, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AntDesign } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useFonts } from 'expo-font';
import tw from 'twrnc';

function ForgetPassword02() {

  const [fontsLoaded] = useFonts({
    'Gilroy-Medium': require('../../assets/fonts/Inter_28pt-Medium.ttf'),
    'Gilroy-SemiBold': require('../../assets/fonts/Inter_28pt-SemiBold.ttf'),
  });

  const [email, setEmail] = useState('');

  const handleCreateAccount = () => {
    Alert.alert(
      'Email Recovered',
      'Please Enter new Password',
      [
        {
          text: 'OK',
          onPress: () => {
            router.push('/Reset');
          },
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <LinearGradient
      colors={['#F28A8C', '#6D597A', '#000000']}
      style={tw`flex-1 px-8`}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Header Section */}
      <View style={tw`flex-row items-center justify-between mt-18 mb-3`}>
        <Text style={[tw`text-4xl text-white`, { fontFamily: 'Gilroy-SemiBold' }]}>Enter 4{'\n'}Digits Code</Text>
        <Image source={require('../../assets/images/logo.png')} style={tw`w-15 h-10 mt-[-30]`} />
      </View>

      <Text style={[tw` text-sm text-white mt-2 mb-15 leading-5`, { fontFamily: 'Gilroy-Medium' }]}>
        Enter the 4 digits code that you received on {'\n'}your email.
      </Text>

      {/* Digit Code Section */}
      <View style={tw`flex-row justify-evenly my-5`}>
        {['5', '3', '0', '1'].map((digit, index) => (
          <View key={index} style={tw`w-12 h-12 border-2 border-white rounded-xl items-center justify-center`}>
            <Text style={tw`text-xl text-white`}>{digit}</Text>
          </View>
        ))}
      </View>

      {/* Continue Button */}
      <TouchableOpacity style={tw`flex-row items-center justify-center bg-white/10 border border-white/20 rounded-lg py-3 mt-6 rounded-[16px]`} onPress={handleCreateAccount}>
        <Text style={[tw`text-white text-base mr-2`, { fontFamily: 'Gilroy-Regular' }]}>
          Continue
        </Text>
        <AntDesign name="arrowright" size={20} color="white" />
      </TouchableOpacity>
    </LinearGradient>
  );
}

export default ForgetPassword02;
