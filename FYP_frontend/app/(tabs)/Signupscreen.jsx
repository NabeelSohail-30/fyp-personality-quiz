import React, { useState } from "react";
import {
  Text,
  View,
  TextInput,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import axios from "axios";
import tw from "twrnc";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!username.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Incomplete Fields", "Please fill out all fields");
      return;
    }
    if (!email.includes("@")) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
      console.log("Sending signup request...");
      const response = await axios.post(
        "http://192.168.1.106:5000/user/signup",
        {
          name: username,
          email,
          password,
        }
      );

      if (response.data.success) {
        console.log("Response received:", response.data);
        Alert.alert("Success", "Your account has been successfully created!", [
          { text: "OK", onPress: () => router.push("/(tabs)/Walkthrough") },
        ]);
        await AsyncStorage.setItem('userName', response.data.user.name);
        await AsyncStorage.setItem('userEmail', response.data.user.email);
        await AsyncStorage.setItem('userTag', response?.data?.user?.hashCode ?? '');

        const userName = await AsyncStorage.getItem('userName');
        const userEmail = await AsyncStorage.getItem('userEmail');
        const userTag = await AsyncStorage.getItem('userTag');


        setUsername("");
        setEmail("");
        setPassword("");

      } else {
        Alert.alert(
          "Signup Failed",
          response.data.message || "Please try again"
        );
      }
    } catch (error) {
      console.error("Signup error:", error);
      Alert.alert(
        "Error",
        "Something went wrong. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={tw`flex-1`}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
    >
      <LinearGradient
        colors={["#F28A8C", "#6D597A", "#000000"]}
        style={tw`flex-1 px-8`}
      >
        <ScrollView
          contentContainerStyle={tw`flex-grow pb-20`}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={tw`flex-row items-center mt-16 mb-8`}>
            <Text
              style={[
                tw`text-4xl text-white`,
                { fontFamily: "Gilroy-SemiBold" },
              ]}
            >
              Sign Up
            </Text>
            <Image
              source={require("../../assets/images/logo.png")}
              style={tw`w-16 h-10 ml-auto`}
            />
          </View>

          {/* Name Field */}
          <Text
            style={[
              tw`text-sm text-white mb-2`,
              { fontFamily: "Gilroy-SemiBold" },
            ]}
          >
            Your Name
          </Text>
          <TextInput
            style={tw`h-12 border-2 border-white rounded-[16px] text-white px-4`}
            placeholder="Enter your name"
            placeholderTextColor="#fff"
            value={username}
            onChangeText={setUsername}
          />

          {/* Email Field */}
          <Text
            style={[
              tw`text-sm text-white mt-4 mb-2`,
              { fontFamily: "Gilroy-SemiBold" },
            ]}
          >
            Your Email
          </Text>
          <View
            style={tw`flex-row items-center border-2 border-white rounded-[16px] px-4 h-12`}
          >
            <TextInput
              style={tw`flex-1 text-white`}
              placeholder="Enter your email"
              placeholderTextColor="#fff"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <Image
              source={require("../../assets/images/icon1.png")}
              style={tw`w-6 h-6 ml-2`}
            />
          </View>

          {/* Password Field */}
          <Text
            style={[
              tw`text-sm text-white mt-4 mb-2`,
              { fontFamily: "Gilroy-SemiBold" },
            ]}
          >
            Password
          </Text>
          <View
            style={tw`flex-row items-center border-2 border-white rounded-[16px] px-4 h-12`}
          >
            <TextInput
              style={tw`flex-1 text-white`}
              placeholder="Enter your password"
              placeholderTextColor="#fff"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!isPasswordVisible}
            />
            <TouchableOpacity
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            >
              <Image
                source={require("../../assets/images/Icon2.png")}
                style={tw`w-6 h-6 ml-2`}
              />
            </TouchableOpacity>
          </View>

          {/* Terms & Conditions */}
          <View style={tw`flex-row items-center mt-4`}>
            <TouchableOpacity
              onPress={() => setIsChecked(!isChecked)}
              style={tw`flex-row items-center`}
            >
              <View
                style={tw`w-5 h-5 border-2 border-white rounded-md flex items-center justify-center mr-2`}
              >
                {isChecked && <Text style={tw`text-white text-xs`}>✔</Text>}
              </View>
            </TouchableOpacity>
            <Text style={[tw`text-white`, { fontFamily: "Gilroy-Medium" }]}>
              I accept the{" "}
              <Text
                style={[
                  tw`text-[#FFD900] font-bold underline`,
                  { fontFamily: "Gilroy-Bold" },
                ]}
              >
                Terms & Conditions
              </Text>
            </Text>
          </View>

          {/* Create Account Button */}
          <TouchableOpacity
            style={tw`flex-row items-center justify-center bg-white/10 border border-white/20 rounded-[16px] py-3 mt-6`}
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text
                  style={[
                    tw`text-white text-base mr-2`,
                    { fontFamily: "Gilroy-Regular" },
                  ]}
                >
                  Create Account
                </Text>
                <AntDesign name="arrowright" size={20} color="white" />
              </>
            )}
          </TouchableOpacity>

          {/* Social Sign-In */}
          <View style={tw`flex-row items-center justify-center mt-8`}>
            <View style={tw`h-0.5 flex-1 bg-white/10`} />
            <Text
              style={[
                tw`text-white text-sm mx-4`,
                { fontFamily: "Gilroy-Regular" },
              ]}
            >
              or sign in with
            </Text>
            <View style={tw`h-0.5 flex-1 bg-white/10`} />
          </View>

          <View style={tw`flex-row justify-between items-center mt-4`}>
            <TouchableOpacity
              onPress={() => Linking.openURL("https://www.apple.com")}
              style={tw`p-2`}
            >
              <Image
                source={require("../../assets/images/Apple.png")}
                style={tw`w-24 h-14 rounded-[16px]`}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => Linking.openURL("https://www.google.com")}
              style={tw`p-2`}
            >
              <Image
                source={require("../../assets/images/Google.png")}
                style={tw`w-24 h-14 rounded-[16px]`}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => Linking.openURL("https://www.facebook.com")}
              style={tw`p-2`}
            >
              <Image
                source={require("../../assets/images/facebook.png")}
                style={tw`w-24 h-14 rounded-[16px]`}
              />
            </TouchableOpacity>
          </View>

          {/* Sign In Link */}
          <Text
            style={[
              tw`text-white text-center mt-6`,
              { fontFamily: "Gilroy-Regular" },
            ]}
          >
            Already have an account?{" "}
            <Text
              style={[
                tw`text-yellow-400 font-semibold underline`,
                { fontFamily: "Gilroy-Regular" },
              ]}
              onPress={() => router.push("/(tabs)/Signinscreen")}
            >
              Sign in
            </Text>
          </Text>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

export default Signup;
