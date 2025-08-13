import React,{useEffect,useState} from "react";
import { View, TouchableOpacity, Image, Text, TextInput, Alert, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import CircularButton from "../../component/GobackButton";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import tw from "twrnc";
import AsyncStorage from '@react-native-async-storage/async-storage';

function Invitefriend() {

  const [userName, setUserName] = useState('');
  const [userTag, setUserTag] = useState('');
  
    useEffect(() => {
      const fetchUserData = async () => {
        const storedName = await AsyncStorage.getItem('userName');
        const storedTag = await AsyncStorage.getItem('userTag');
        if (storedName) setUserName(storedName);
        if (storedTag) setUserTag(storedTag);
      };
  
      fetchUserData();
    }, []);




  const [tag, setTag] = useState("");

  const handleBackButton = () => {
    router.push('/(tabs)/ComparePersonality');
  };

  const handleLetsGoButton = () => {
    if (!tag.trim()) {
      Alert.alert("Incomplete Fields", "Please enter a tag.");
      return;
    }
    console.log("Entered Tag:", tag);
    setTimeout(() => {
      router.push("/(tabs)/Question");
    }, 1000);
  };

  const [fontsLoaded] = useFonts({
    "Gilroy-Medium": require("../../assets/fonts/Inter_28pt-Medium.ttf"),
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={tw`flex-1`}
    >
      <LinearGradient colors={["#ffffff", "rgba(229, 107, 111, 0.36)"]} style={tw`flex-1`}>
        <ScrollView
          contentContainerStyle={tw`flex-grow p-4 pb-20`}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <CircularButton onPress={handleBackButton} />

          {/* Title */}
          <View style={tw`mt-15 px-5`}>
            <Text style={[tw`text-4xl text-black`, { fontFamily: 'Gilroy-SemiBold' }]}>
              Invite Friends
            </Text>
          </View>

          {/* Card */}
          <View style={tw`mt-8 border-2 border-black rounded-2xl p-5 w-[100%] mx-auto bg-white`}>
            <Text style={[tw`text-[32px]`, { fontFamily: 'Gilroy-Medium' }]}>
              Create a Pool
            </Text>
            <Text style={[tw`text-sm text-gray-600`, { fontFamily: 'Gilroy-Light' }]}>
              Create a pool to uncover your shared personality traits.
            </Text>

            {/* Player Info Box */}
            <View style={tw`mt-4 border border-black rounded-2xl p-10 flex flex-row justify-between items-center`}>
              <View style={tw`flex items-center`}>
                <Image
                  source={require("../../assets/images/Profile icon.png")}
                  style={tw`w-12 h-12 rounded-full mb-2`}
                />
                <Text style={tw`text-sm font-semibold`}>{userName}</Text>
                <Text style={tw`text-xs text-gray-400`}>{userTag}</Text>
              </View>

              <Text style={tw`text-2xl font-semibold italic`}>VS</Text>

              <View style={tw`flex items-center`}>
                <Image
                  source={require("../../assets/images/Profile icon.png")}
                  style={tw`w-12 h-12 rounded-full mb-2`}
                />
                <Text style={tw`text-sm font-semibold`}>Unknown</Text>
                <Text style={tw`text-xs text-gray-400`}>TAG#4567</Text>
              </View>
            </View>

            {/* Description */}
            <View style={tw`mt-4`}>
              <Text style={[tw`text-sm text-gray-400`, { fontFamily: 'Gilroy-Medium' }]}>DESCRIPTION</Text>
              <Text style={[tw`text-sm text-black`, { fontFamily: 'Gilroy-Medium' }]}>
                Paste the TAG of your Friend down here,{'\n'}To play with your Friend.
              </Text>
            </View>

            {/* Input Field */}
            <View style={tw`mt-5 w-[100%] h-14 border-2 border-black rounded-full px-4 flex justify-center`}>
              <TextInput
                placeholder="Paste The Tag Here"
                  placeholderTextColor="#A9A9A9"
                value={tag}
                onChangeText={setTag}
                style={tw`text-lg`}
              />
            </View>
            {/* Let's Go Button */}
            <View style={tw`flex items-end mt-16`}>
              <TouchableOpacity style={tw`bg-yellow-400 rounded-full py-3 px-6`} onPress={handleLetsGoButton}>
                <Text style={tw`text-lg font-semibold text-black`} onPress={() => router.push('/(tabs)/Question')} >Let's GO!</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

export default Invitefriend;
