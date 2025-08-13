import React,{useEffect,useState} from "react";
import { View, Text, Image, TouchableOpacity, SafeAreaView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Feather from "@expo/vector-icons/Feather";
import { router } from "expo-router";
import tw from "twrnc"; 
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = () => {
  const handleSignOut = async ()  => {
    await AsyncStorage.removeItem('userName');
    await AsyncStorage.removeItem('userEmail');
    await AsyncStorage.removeItem('userTag');
     router.push('/(tabs)/Signinscreen')
  };

  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userTag, setUserTag] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      const storedName = await AsyncStorage.getItem('userName');
      const storedEmail = await AsyncStorage.getItem('userEmail');
      const storedTag = await AsyncStorage.getItem('userTag');
      if (storedName) setUserName(storedName);
      if (storedEmail) setUserEmail(storedEmail);
      if (storedTag) setUserTag(storedTag);
    };

    fetchUserData();
  }, []);


  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      <LinearGradient colors={["#ffe5e0", "#ffffff"]} style={tw`flex-1`}>
        {/* Back Button - Now inside a safe container */}
        <View style={tw`w-full px-5 mt-5`}>
          <TouchableOpacity
            style={tw`w-12 h-12 bg-white rounded-full border border-gray-300 items-center justify-center shadow-lg`}
            onPress={() => router.push('/(tabs)/Home')}
          >
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
        </View>
        <Text style={[tw`text-4xl  mt-7 ml-4`, { fontFamily: "Gilroy-Medium" }]}>Profile</Text>
        {/* Profile Section */}
        <View style={tw`flex-1 items-center justify-center px-5 -mt-55`}>
          <Image
            source={require("../../assets/images/Profile icon.png")}
            style={tw`w-[140px] h-[141px] rounded-[37px]`}
          />
          <Text style={tw`text-2xl font-bold text-gray-800`}>{userName}</Text>
          <View style={tw`flex-row items-center mt-1`}>
            <FontAwesome name="envelope-o" size={15} color="black" />
            <Text style={tw`text-base text-gray-600 ml-2 text-center`}>
              {userEmail}
            </Text>
          </View>
        </View>


        {/* Sign-out Button */}
        <View style={tw`w-full items-center mb-8`}>
          <TouchableOpacity
            style={tw`flex-row bg-red-600 px-6 py-3 rounded-full items-center justify-center w-10/12 max-w-md`}
            onPress={handleSignOut}
          >
            <Feather name="log-out" size={24} color="white" />
            <Text style={tw`text-white text-lg font-bold ml-2`}>Sign out</Text>
          </TouchableOpacity>
        </View>

      </LinearGradient>
    </SafeAreaView>
  );
};

export default ProfileScreen;
