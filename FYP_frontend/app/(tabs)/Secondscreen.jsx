import React, { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  Easing,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import tw from 'twrnc'; // Importing tw for tailwind styles

const secondscreen = () => {

//   const [fontsLoaded] = useFonts({
//     'Gilroy-Medium': require('../../assets/fonts/Inter_28pt-Medium.ttf'),
//     'Gilroy-SemiBold': require('../../assets/fonts/Inter_28pt-SemiBold.ttf'),
//   });
//  // Show a loading indicator until fonts are loaded
//   if (!fontsLoaded) {
//     return <ActivityIndicator size="large" color="#FFD900" style={tw`flex-1 justify-center`} />;
//   }

  // if (!fontsLoaded) {
  //   return <AppLoading />;
  // }
  const translateY = useSharedValue(600); // Initial position (off-screen)
  useEffect(() => {
    
    translateY.value = withTiming(0, {
      duration: 800, 
      easing: Easing.out(Easing.ease),
    });
  }, []);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const handlepress = () => {
    router.push('/(tabs)/Signupscreen');
  };

  return (
    <ImageBackground
      source={require('../../assets/images/personimage.png')}
      style={tw`flex-1 resize-cover`}
    >
      <View style={tw`flex-1 justify-end items-center p-5 bg-black bg-opacity-50`}>
        <Animated.View
          style={[animatedStyle, tw`absolute bottom-0 bg-white bg-opacity-10 p-5 w-[404px] h-[340px] rounded-t-[40px] rounded-b-none self-center`]}
        >
          <View style={tw`mb-5 items-center`}>
            <Text style={[
              tw`text-3xl text-center text-white mt-3 w-[334px]`,
              { fontFamily: 'Gilroy-Semibold', fontSize: 36 }
            ]} >
              Discover Your True Personality Insights
            </Text>
            {/* second part */}
            <Text style={[tw`text-sm text-center text-white mt-6 max-w-[289px] leading-6`,
            { fontFamily: 'Gilroy-Medium', fontSize: 14 }
            ]}>
              Dive deep into unbiased insights and {'\n'} explore your unique traits like never before.
            </Text>
          </View>
          {/* Third part */}
          <TouchableOpacity
            style={tw`bg-white bg-opacity-10 rounded-[16px] mt-1 w-full h-12 flex justify-center items-center`}
            onPress={handlepress}
          >
            <Text style={tw`text-white text-lg font-semibold`}>Let’s Get Started</Text>
          </TouchableOpacity>

          {/* Sign-in link */}
          <Text style={tw`text-white text-sm text-center mt-3 mb-7 w-[336px] h-5`}>
            Already have an account?{' '}
            <Text
              style={[
                tw`text-yellow-400 font-semibold underline`, 
                { fontFamily: 'Gilroy-Semibold' } 
              ]}
              onPress={() => {
                router.push('/(tabs)/Signinscreen');
              }}
            >
              Sign in
            </Text>
          </Text>

          {/* Optional Horizontal Line */}
          {/* <View style={styles.horizontalLine} /> */}
        </Animated.View>
      </View>
    </ImageBackground>
  );
};

export default secondscreen;
