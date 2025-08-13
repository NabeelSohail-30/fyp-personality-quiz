import React,{useEffect,useState} from "react";
import { View, Text, TouchableOpacity, Image, Alert } from "react-native";
import CircularButton from "../../component/GobackButton";
import { useFonts } from "expo-font";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";
import tw from "twrnc"; 
import AsyncStorage from '@react-native-async-storage/async-storage';



const ComparePersonalitiesScreen = () => {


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

  const handleBackButton = () => {
    Alert.alert("Confirmation", "Are you sure you want to quit?", [
      { text: "Cancel", style: "cancel" },
      { text: "OK", onPress: () => router.push("/Home") },
    ]);
  };

  const handleSoloButton = () => {
    Alert.alert("Confirmation", "Are you sure you want to play Solo?", [
      { text: "Cancel", style: "cancel" },
      { text: "OK", onPress: () => router.push("/(tabs)/Question") },
    ]);
  };

  const handleFriendButton = () => {
    Alert.alert("Confirmation", "Are you sure you want to Play with Friend?", [
      { text: "Cancel", style: "cancel" },
      { text: "OK", onPress: () => router.push("/(tabs)/Invitefriend") },
    ]);
  };

  return (
    <View style={tw`flex-1 bg-white p-4`}>
      <CircularButton onPress={handleBackButton} />

      <View style={tw`mt-14`}>
        <Text style={[tw`text-4xl  text-black`, { fontFamily: 'Gilroy-SemiBold' }]}>Compare {'\n'}Personalities</Text>
      </View>

      <View style={tw`border-2 border-black rounded-3xl h-132 p-4 mt-6`}>
        <View style={tw`bg-red-200 rounded-full w-20 items-center ml-2`}>
          <Text style={tw`text-xs font-medium p-1`}>GAME</Text>
        </View>
        <View>
          <Text style={tw`text-[32px] text-black mt-2 font-[Gilroy-Medium]`}>
            Compare. Discover. Connect!
          </Text>
          <Text style={tw`text-sm text-gray-700 mt-1 font-[Gilroy-Light]`}>
            Discover how alike you and your friends really  are!
          </Text>
        </View>

        <View style={tw`flex-row items-center bg-gray-200 rounded-xl border border-gray-400 p-2 mt-3`}>
          <TouchableOpacity style={tw`flex-row items-center bg-purple-600 px-4 py-2 rounded-lg flex-1 justify-center`}>
            <FontAwesome5 name="question" size={20} color="white" />
            <Text style={tw`text-white text-sm font-medium ml-2`}>25 questions</Text>
          </TouchableOpacity>

          <View style={tw`w-0.5 bg-gray-400 h-7 mx-3`} />

          <TouchableOpacity style={tw`flex-row items-center bg-red-500 px-4 py-2 rounded-lg flex-1 justify-center`}>
            <FontAwesome name="star-o" size={20} color="white" />
            <Text style={tw`text-white text-sm font-medium ml-2`}>Big 5 Traits</Text>
          </TouchableOpacity>
        </View>

        <View>
          <Text style={tw`text-base text-gray-400 mt-4 font-[Gilroy-Medium]`}>
            DESCRIPTION
          </Text>
          <Text style={tw`text-base text-black leading-4 tracking-widest font-[Gilroy-Medium]`}>
            Dive into fun with Personality Pool! Answer 20 quick questions, compare your Big 5 traits
            with a friend, and see how similar (or different!) you really are. Play, discover, and bond over your unique personalities!
          </Text>
        </View>

        <View>
          <Text style={tw`text-xs text-gray-400 font-medium mt-4`}>PLAYERS</Text>
          <View style={tw`flex-row items-center mt-2`}>
            <Image
              source={require('../../assets/images/Profile icon.png')}
              style={tw`w-12 h-12 rounded-full mr-3`}
            />
            <View>
              <Text style={tw`text-sm text-black`}>{userName}</Text>
              <Text style={tw`text-sm text-gray-500`}>{userTag}</Text>
            </View>
          </View>
        </View>

        <View style={tw`flex-row justify-between mt-6`}>
          <TouchableOpacity style={tw`w-36 h-12 border-2 border-black rounded-full flex items-center justify-center`}
          onPress={handleSoloButton}
          >
            <Text style={tw`text-black text-base font-medium`}>Play Solo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={tw`w-36 h-12 border-2 bg-yellow-400 rounded-full flex items-center justify-center`}
            onPress={handleFriendButton} // ✅ Redirecting on Click
          >
            <Text style={tw`text-black text-base font-medium`}>Play with Friends</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ComparePersonalitiesScreen;
