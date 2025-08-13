import React, { useEffect } from 'react';
import { Image } from 'expo-image';
import { View, Text, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import tw from 'twrnc';

const { width, height } = Dimensions.get('window');

const Firstscreen = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/(tabs)/Secondscreen');
    }, 7000);

    return () => clearTimeout(timer); 
  }, []);

  return (
    <View style={tw`flex-1 items-center justify-center`}>
      <Image
        source={require('../../assets/images/Firstimage.gif')} 
        style={[tw`w-full`, { height }]} 
        contentFit="cover"
      />
      <View style={tw`w-36 h-1 bg-black mt-2 self-center`} />
    </View>
  );
};

export default Firstscreen;
