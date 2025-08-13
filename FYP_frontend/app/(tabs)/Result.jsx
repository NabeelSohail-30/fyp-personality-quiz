import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import CircularButton from "../../component/GobackButton";
import { LinearGradient } from "expo-linear-gradient";
import { router } from 'expo-router';
import tw from 'twrnc';

function Results() {
  const handleBackButton = () => {
    router.push('/(tabs)/Home');
  };

  return (
    <LinearGradient
      colors={["#FFFFFF", "#FDECA9"]}
      style={tw`flex-1 pt-2`}
      start={{ x: 1, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={tw`flex-row justify-between items-center p-4`}>
        <CircularButton onPress={handleBackButton} />
      </View>

      {/* Main Container with Heading */}
      <View style={tw`mt-15 text-left px-5`}>
        <Text style={[tw`text-4xl  text-black`, { fontFamily: 'Gilroy-Medium' }]}>Results</Text>
        {/* Graph Image */}
        <View style={tw`mt-8 w-full h-72`}>
          <Image
            source={require('../../assets/images/Charts.png')}
            style={tw`w-full h-full`}
            resizeMode="contain"
          />
        </View>
      </View>
    </LinearGradient>
  );
}

export default Results;
