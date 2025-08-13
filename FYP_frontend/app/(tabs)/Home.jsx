import React, { useEffect,useState } from "react";
import { View, Text, Image, TouchableOpacity, Dimensions, ScrollView, KeyboardAvoidingView, Platform, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useFonts } from "expo-font";
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import tw from 'twrnc';

const screenHeight = Dimensions.get('window').height;

const HomeScreen = () => {
  const handleNavigateToProfile = () => {
    router.push('/(tabs)/ProfileScreen');
  };

  const [fontsLoaded] = useFonts({
    PrimarySemiBold: require("../../assets/fonts/Inter_28pt-SemiBold.ttf"),
    PrimaryMedium: require("../../assets/fonts/Inter_28pt-Medium.ttf"),
    PrimaryLight: require("../../assets/fonts/Gilroy-Light.ttf"),
    PrimaryRegular: require("../../assets/fonts/Gilroy-Regular.ttf"),
  });

  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      const storedName = await AsyncStorage.getItem('userName');
      const storedEmail = await AsyncStorage.getItem('userEmail');
      if (storedName) setUserName(storedName);
      if (storedEmail) setUserEmail(storedEmail);
    };

    fetchUserData();
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView 
        contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: '#fff',
          paddingHorizontal: 16,
          paddingBottom: 32,
          minHeight: screenHeight,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[tw`text-4xl mt-3 mb-2`, { fontFamily: "PrimaryMedium" }]}>Home</Text>

        {/* Profile Section */}
        <View style={tw`flex-row items-center mb-5`}>
          <TouchableOpacity onPress={handleNavigateToProfile}>
            <Image
              source={require("../../assets/images/Profile icon.png")}
              style={tw`w-18 h-18 rounded-full`}
            />
          </TouchableOpacity>
          <View style={tw`pl-3`}>
            <TouchableOpacity
              style={tw`px-3 h-7 bg-orange-200 justify-center items-center rounded-full mb-1`}
              onPress={handleNavigateToProfile}
            >
              <Text style={tw`text-sm text-black`}>HELLO</Text>
            </TouchableOpacity>
            <Text style={[tw`text-2xl`, { fontFamily: "PrimaryMedium" }]}>{userName}</Text>
          </View>
        </View>

        {/* Quiz Card */}
        <LinearGradient
          colors={["#fefefe", "#fafed9", "#f6ffa1"]}
          style={[tw`rounded-[28px] border border-gray-500 p-5 mb-5`]}
        >
          <TouchableOpacity onPress={() => router.push('/(tabs)/Question')}>
            <View style={tw`flex-row justify-between items-center`}>
              <Text style={[tw`text-2xl`, { fontFamily: "PrimaryMedium" }]}>Take the Quiz!</Text>
              <AntDesign name="arrowright" size={30} color="#888" style={{ transform: [{ rotate: '320deg' }] }} />
            </View>
            <Text style={[tw`text-sm text-gray-600 my-2`, { fontFamily: 'PrimaryLight' }]}>
              Discover your personality traits by answering a few questions.
            </Text>
            <Text style={[tw`text-center border border-gray-500 py-3 rounded-[22px] px-4 text-base`, { fontFamily: "PrimaryMedium" }]}>
              Start Now
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Personal Insights */}
        <LinearGradient
          colors={["#fefefe", "#cbeafc", "#93d7ff"]}
          style={[tw`rounded-[28px] border border-gray-500 p-5 mb-5`]}
        >
          <TouchableOpacity onPress={() => router.push('/(tabs)/Personal')}>
            <View style={tw`flex-row justify-between items-center`}>
              <Text style={[{ fontSize: 24, fontFamily: "Gilroy-Medium" }]}>Personal Insights</Text>
              <AntDesign name="arrowright" size={30} color="#888" style={{ transform: [{ rotate: '320deg' }] }} />
            </View>
            <Text style={[tw`text-sm text-gray-600 my-2`, { fontFamily: 'PrimaryLight' }]}>
              Access your personality report and track your growth.
            </Text>
            <Text style={[tw`text-center border border-gray-500 py-3 rounded-[22px] px-4 text-base`, { fontFamily: "PrimaryMedium" }]}>
              Start Now
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Compare Personality */}
        <LinearGradient
          colors={["#fefefe", "#fedcd9", "#febfb9"]}
          style={[tw`rounded-[28px] border border-gray-500 py-4 px-5 mb-2`]}
        >
          <TouchableOpacity onPress={() => router.push('/(tabs)/ComparePersonality')}>
            <View style={tw`flex-row justify-between items-start`}>
              <Text style={[{ fontSize: 24, lineHeight: 30, fontFamily: "Gilroy-Medium" }]}>Compare{"\n"}Personality</Text>
              <AntDesign name="arrowright" size={30} color="#888" style={{ transform: [{ rotate: '320deg' }] }} />
            </View>
            <Text style={[tw`text-sm text-gray-600 my-2`, { fontFamily: 'PrimaryLight' }]}>
              Analyze compatibility with friends or colleagues using Big Five traits.
            </Text>
            <Text style={[tw`text-center border border-gray-500 py-3 rounded-[22px] px-4 text-base`, { fontFamily: "Gilroy-Medium" }]}>
              Start Now
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default HomeScreen;
