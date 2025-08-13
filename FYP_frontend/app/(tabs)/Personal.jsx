import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TouchableOpacity,
  Image,
  Text,
  TextInput,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import tw from "twrnc";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { BarChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";
import * as FileSystem from "expo-file-system";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { saveChat } from "./api";


function Header() {
  const router = useRouter();
  const scrollViewRef = useRef(null);

  const [displayText, setDisplayText] = useState("");
  const [showIntro, setShowIntro] = useState(true);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [pendingEmotions, setPendingEmotions] = useState(null);
  const [graphData, setGraphData] = useState(null); // New state for chart
  const [showChart, setShowChart] = useState(false);
  const [imageUri, setImageUri] = useState(null);

  const [userEmail, setUserEmail] = useState("");

useEffect(() => {
  const fetchUserData = async () => {
    const storedEmail = await AsyncStorage.getItem("userEmail");
    if (storedEmail) setUserEmail(storedEmail);
  };

  fetchUserData();
}, []);


  const fullText = "Watch your traits, for they shape your fate.";
  const typingSpeed = 80;
  const indexRef = useRef(0);

  useEffect(() => {
    (async () => {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission required",
          "Please grant media library permissions to use image picker."
        );
      }
    })();
  }, []);

  useEffect(() => {
    if (showIntro) {
      const interval = setInterval(() => {
        if (indexRef.current < fullText.length) {
          setDisplayText((prev) => prev + fullText.charAt(indexRef.current));
          indexRef.current += 1;
        } else {
          clearInterval(interval);
        }
      }, typingSpeed);
      return () => clearInterval(interval);
    }
  }, [showIntro]);

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [chat, showChart]);

  const handleBackButton = () => {
    Alert.alert("Confirmation", "Are you sure you want to quit?", [
      { text: "Cancel", style: "cancel" },
      { text: "OK", onPress: () => router.push("/Home") },
    ]);
  };

  const handleDrawer = () => {
    router.push("/(tabs)/Personaltwo");
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.getMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission required",
        "Please grant media library permissions to use image picker."
      );
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
        base64: false,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        console.log("❌ No image selected.");
        return;
      }

      const image = result.assets[0];
      const fileUri = image.uri;

      // Copy to file system for upload
      const fileName = fileUri.split("/").pop();
      const newPath = FileSystem.documentDirectory + fileName;

      await FileSystem.copyAsync({
        from: fileUri,
        to: newPath,
      });

      const formData = new FormData();
      formData.append("image", {
        uri: Platform.OS === "ios" ? newPath.replace("file://", "") : newPath,
        name: fileName,
        type: "image/jpeg",
      });

      const newChat = [
        ...chat,
        { type: "sent", text: "📷 Sent an image for analysis." },
      ];
      setChat(newChat);
      setShowIntro(false);
      setShowChart(false);
      setGraphData(null);

      await saveChat(userEmail, { type: "sent", text: "📷 Sent an image for analysis." });

      const response = await fetch(
        "http://192.168.100.20:5000/user/analyze-image",
        {
          method: "POST",
          headers: {
            "Content-Type": "multipart/form-data",
          },
          body: formData,
        }
      );

      const resultJson = await response.json();
      

      const emotions = resultJson.emotionAnalysis?.[0] || [];

      if (emotions.length === 0) {
        setChat([
          ...newChat,
          { type: "received", text: "❌ No emotions detected from image." },
        ]);
        return;
      }

      const emojiMap = {
        sadness: "😢",
        neutral: "😐",
        fear: "😨",
        joy: "😊",
        anger: "😡",
      };

      const formatted = emotions.map((e) => {
        const percent = (e.score * 100).toFixed(2);
        const emoji = emojiMap[e.label] || "🔍";
        return `- ${emoji} ${capitalize(e.label)}: ${percent}%`;
      });

      const replyText = `🧠 Personality trait analysis (from image):\n${formatted.join(
        "\n"
      )}`;
      setChat([...newChat, { type: "received", text: replyText }]);
      await saveChat(userEmail, { type: "received", text: replyText });
      setPendingEmotions(emotions);
    } catch (error) {
      console.error("Image upload error:", error);
      setChat([
        ...chat,
        { type: "received", text: "❌ Failed to analyze image." },
      ]);
    }
  };

  const pickDocument = async () => {
    let result = await DocumentPicker.getDocumentAsync({ type: "*/*" });
    if (result.type === "success") {
      console.log("📄 File Selected: ", result.uri);
    }
  };

  const handleSend = async () => {
    if (!message.trim()) return;

    const newChat = [...chat, { type: "sent", text: message }];
    const sentMsg = { type: "sent", text: message };
    setChat(newChat);
    setMessage("");
    setShowIntro(false);
    setShowChart(false);
    setGraphData(null); // Clear old chart data

    await saveChat(userEmail, sentMsg);

    try {
      const response = await fetch(
        "http://192.168.100.20:5000/user/analyze-text",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: message }),
        }
      );

      const result = await response.json();
      const emotions = result.textAnalysis?.[0] || [];

      if (emotions.length === 0) {
        setChat([
          ...newChat,
          { type: "received", text: "❌ No emotions detected." },
        ]);
        return;
      }

      const emojiMap = {
        sadness: "😢",
        neutral: "😐",
        fear: "😨",
        joy: "😊",
        anger: "😡",
      };

      const formatted = emotions.map((e) => {
        const percent = (e.score * 100).toFixed(2);
        const emoji = emojiMap[e.label] || "🔍";
        return `- ${emoji} ${capitalize(e.label)}: ${percent}%`;
      });

      const replyText = `Personality trait analysis:\n${formatted.join("\n")}`;
      const replyMessage = { type: "received", text: replyText };
      setChat([...newChat, { type: "received", text: replyText }]);
      setPendingEmotions(emotions);
      await saveChat(userEmail, replyMessage);
    } catch (error) {
      console.error("Error:", error);
      setChat([
        ...newChat,
        { type: "received", text: "❌ Failed to analyze." },
      ]);
    }
  };

  const handleYes = () => {
    if (pendingEmotions) {
      setGraphData(pendingEmotions);
      setShowChart(true);
    }
    setPendingEmotions(null);
  };

  const handleNo = () => {
    setPendingEmotions(null);
  };

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <LinearGradient colors={["#ffffff", "#ADD8E6"]} style={tw`flex-1`}>
        <View style={tw`flex-1`}>
          <View
            style={tw`flex-row items-center justify-between mt-5 mb-7 px-5`}
          >
            <TouchableOpacity onPress={handleBackButton}>
              <Image
                source={require("../../assets/images/Vector.png")}
                style={tw`w-5 h-5`}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDrawer}>
              <Image
                source={require("../../assets/images/pclo.png")}
                style={tw`w-5 h-5`}
              />
            </TouchableOpacity>
          </View>

          {showIntro && (
            <View style={tw`mt-20 items-center`}>
              <Text
                style={[
                  tw`text-4xl text-gray-500`,
                  { fontFamily: "Gilroy-semiBold" },
                ]}
              >
                Your Personality Insight
              </Text>
              <Text style={tw`text-lg text-gray-400`}>{displayText}</Text>
            </View>
          )}

          <ScrollView
            ref={scrollViewRef}
            style={tw`px-5 mt-3 flex-1`}
            contentContainerStyle={{ paddingBottom: 80 }}
          >
            {chat.map((msg, idx) => (
              <View
                key={idx}
                style={tw`mb-3 ${
                  msg.type === "sent" ? "items-end" : "items-start"
                }`}
              >
                <View
                  style={tw`bg-white px-4 py-2 rounded-xl max-w-[75%] ${
                    msg.type === "sent" ? "rounded-tr-none" : "rounded-tl-none"
                  }`}
                >
                  <Text style={tw`text-gray-800`}>{msg.text}</Text>
                </View>
              </View>
            ))}

            {pendingEmotions && (
              <View style={tw`mb-4 items-start`}>
                <Text style={tw`text-base text-black mb-2`}>
                  Do you want to view these traits in graphical form?
                </Text>
                <View style={tw`flex-row gap-3`}>
                  <TouchableOpacity
                    onPress={handleYes}
                    style={tw`bg-blue-500 px-4 py-2 rounded-full`}
                  >
                    <Text style={tw`text-white`}>Yes</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleNo}
                    style={tw`bg-gray-400 px-4 py-2 rounded-full`}
                  >
                    <Text style={tw`text-white`}>No</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {showChart && graphData && (
              <View style={tw`mt-4 items-center`}>
                <Text style={tw`mb-2 text-lg font-bold`}>Trait Scores</Text>
                <BarChart
                  data={{
                    labels: graphData.map((e) => capitalize(e.label)),
                    datasets: [
                      {
                        data: graphData.map((e) =>
                          parseFloat((e.score * 100).toFixed(2))
                        ),
                      },
                    ],
                  }}
                  width={Dimensions.get("window").width - 40}
                  height={220}
                  yAxisSuffix="%"
                  chartConfig={{
                    backgroundColor: "#ffffff",
                    backgroundGradientFrom: "#fff",
                    backgroundGradientTo: "#fff",
                    decimalPlaces: 2,
                    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                    style: { borderRadius: 16 },
                    propsForDots: {
                      r: "6",
                      strokeWidth: "2",
                      stroke: "#ffa726",
                    },
                    barPercentage: 0.6,
                  }}
                  verticalLabelRotation={0}
                  style={{ borderRadius: 16 }}
                />
              </View>
            )}
          </ScrollView>

          <View
            style={tw`w-full px-5 py-3 flex-row items-center justify-between bg-transparent absolute bottom-0`}
          >
            <View style={tw`flex-row items-center gap-3`}>
              <TouchableOpacity onPress={pickImage}>
                <Image
                  source={require("../../assets/images/Camera.png")}
                  style={tw`w-6 h-6`}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={pickImage}>
                <Image
                  source={require("../../assets/images/Image.png")}
                  style={tw`w-6 h-6`}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={pickDocument}>
                <Image
                  source={require("../../assets/images/Folder.png")}
                  style={tw`w-6 h-6`}
                />
              </TouchableOpacity>
            </View>

            <View
              style={tw`flex-row items-center ml-3 border border-black rounded-full px-3 py-1 flex-1`}
            >
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Message"
                placeholderTextColor="#A9A9A9"
                style={tw`flex-1 text-base`}
                onSubmitEditing={handleSend}
              />
              <TouchableOpacity onPress={handleSend}>
                <FontAwesome name="send" color="#000" size={24} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

export default Header;
