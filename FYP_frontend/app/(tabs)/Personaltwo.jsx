import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import tw from "twrnc";
import Feather from "@expo/vector-icons/Feather";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

function ChatScreen({ route }) {
  const [chatList, setChatList] = useState([]);
  const [search, setSearch] = useState("");
  const [userId, setUserId] = useState("");
  const navigation = useNavigation();

  useEffect(() => {
    const fetchUserDataAndChats = async () => {
      try {
        const storedUserId = await AsyncStorage.getItem("userEmail");

        if (storedUserId) {
          setUserId(storedUserId);
          await fetchChats(storedUserId);
        }
      } catch (err) {
        console.error("Error fetching userId from storage:", err);
      }
    };

    fetchUserDataAndChats();
  }, []);
  const fetchChats = async (uid) => {
    try {
      const res = await fetch(
        "http://192.168.1.106:5000/user/personal-chat-history",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({ userId: uid }),
        }
      );

      const data = await res.json();

      if (res.ok && data && data.chats) {
        setChatList(data.chats);
      } else {
        console.warn("No chat data found or response not OK");
        setChatList([]);
      }
    } catch (err) {
      console.error("Failed to fetch chats:", err);
      setChatList([]);
    }
  };

  const deleteChat = async (messageId) => {
    try {
      const uid = await AsyncStorage.getItem("userEmail");

      const res = await fetch(
        `http://192.168.100.20:5000/user/personal-chat-history/message?userId=${uid}&messageId=${messageId}`,
        {
          method: "DELETE",
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        console.log("Backend error text:", errorText);
        Alert.alert("Error", "Failed to delete chat");
        return;
      }

      const result = await res.json();

      setChatList((prev) => prev.filter((chat) => chat._id !== messageId));
    } catch (err) {
      console.error("Delete failed:", err);
      Alert.alert("Error", "Failed to delete chat");
    }
  };

  const handleChatPress = (chat) => {
    navigation.navigate("ChatDetailScreen", { chat });
  };

  return (
    <LinearGradient
      colors={["#ffffff", "#ADD8E6"]}
      style={tw`flex-1`}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <ScrollView style={tw`flex-1 px-5 pt-5`}>
        {/* Search */}
        <View
          style={tw`flex-row items-center bg-white rounded-full px-4 py-2 shadow-md`}
        >
          <Image
            source={require("../../assets/images/search.png")}
            style={tw`w-5 h-5 mr-2`}
          />
          <TextInput
            style={tw`flex-1 text-base font-medium text-gray-700`}
            placeholder="Search"
            placeholderTextColor="#A9A9A9"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={tw`border-b border-gray-300 my-5`} />

        <Text style={tw`text-xs text-gray-700 font-semibold uppercase mb-3`}>
          Chats
        </Text>

        {chatList
          .filter((c) => {
            if (!search.trim()) return true;
            return c.text?.toLowerCase().includes(search.toLowerCase());
          })
          .map((chat, index) => (
            <View
              key={chat._id || index}
              style={tw`flex-row justify-between items-center mb-3`}
            >
              <TouchableOpacity
                onPress={() => handleChatPress(chat)}
                style={tw`flex-1`}
              >
                <Text
                  style={tw`text-lg text-gray-800 font-medium flex-row flex-wrap`}
                >
                  {(() => {
                    const content = chat.text || "Image message";
                    const lowerContent = content.toLowerCase();
                    const lowerSearch = search.toLowerCase();
                    const index = lowerContent.indexOf(lowerSearch);

                    if (!search || index === -1) {
                      return content;
                    }

                    const before = content.slice(0, index);
                    const match = content.slice(index, index + search.length);
                    const after = content.slice(index + search.length);

                    return (
                      <>
                        <Text>{before}</Text>
                        <Text style={tw`bg-red-200 text-black font-bold`}>
                          {match}
                        </Text>
                        <Text>{after}</Text>
                      </>
                    );
                  })()}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteChat(chat._id)}>
                <Feather name="trash-2" size={24} color="black" />
              </TouchableOpacity>
            </View>
          ))}
      </ScrollView>
    </LinearGradient>
  );
}

export default ChatScreen;
