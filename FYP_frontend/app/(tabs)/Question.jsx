import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { router } from "expo-router";
import AwesomeAlert from "react-native-awesome-alerts";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";
import tw from "twrnc";

import questions from "../../assets/questions.json";

const screenWidth = Dimensions.get("window").width;
const circleSize = screenWidth * 0.28;

const QuestionnaireScreen = () => {
  const [fontsLoaded] = useFonts({
    PrimarySemiBold: require("../../assets/fonts/Inter_28pt-SemiBold.ttf"),
    PrimaryMedium: require("../../assets/fonts/Inter_28pt-Medium.ttf"),
    PrimaryLight: require("../../assets/fonts/Gilroy-Light.ttf"),
    PrimaryRegular: require("../../assets/fonts/Gilroy-Regular.ttf"),
    PrimaryHeavy: require("../../assets/fonts/Gilroy-Heavy.ttf"),
  });

  const [userEmail, setUserEmail] = useState("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [allAnswers, setAllAnswers] = useState([]);
  const [completion, setCompletion] = useState(0);
  const [circularCompletion, setCircularCompletion] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [iconColor, setIconColor] = useState("#C0C0C0");

  useEffect(() => {
    const fetchUserData = async () => {
      const storedEmail = await AsyncStorage.getItem("userEmail");
      if (storedEmail) setUserEmail(storedEmail);
    };
    fetchUserData();
  }, []);

  const handleOptionSelect = (index) => {
    setSelectedOption(index);
  };

  const handleNextOrSubmit = async () => {
    if (selectedOption === null) return;

    const answer = {
      questionId: questions[currentQuestionIndex].id,
      question: questions[currentQuestionIndex].text,
      selectedOption: [
        "Strongly disagree",
        "Disagree",
        "Neutral",
        "Agree",
        "Strongly Agree",
      ][selectedOption],
    };

    setAllAnswers((prevAnswers) => [...prevAnswers, answer]);

    const nextQuestionIndex = currentQuestionIndex + 1;

    if (nextQuestionIndex < questions.length) {
      // Go to next question
      setCurrentQuestionIndex(nextQuestionIndex);
      setSelectedOption(null);
      setCompletion((prev) => Math.min(prev + 1 / 25, 1));
      setCircularCompletion((prev) => Math.min(prev + 100 / 25, 100));
    } else {
      // Submit all answers after last question
      await submitAllAnswers([...allAnswers, answer]);
      router.push("/(tabs)/Result");
    }
  };

  const submitAllAnswers = async (finalAnswers) => {
    try {
      const response = await axios.post("http://192.168.1.106:5000/user/submit-quiz", {
        userEmail,
        answers: finalAnswers,
      });
      console.log(response.data.message);
    } catch (error) {
      console.error("Error submitting quiz answers:", error);
    }
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <LinearGradient colors={["#FFFFFF", "#FDECA9"]} style={tw`flex-1`}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1`}
      >
        <SafeAreaView style={tw`flex-1`}>

          <View style={tw`flex-row justify-between items-center p-4`}>
            <TouchableOpacity onPress={() => setShowAlert(true)}>
              <Ionicons name="arrow-back-circle" size={55} color={iconColor} />
            </TouchableOpacity>

            <AwesomeAlert
              show={showAlert}
              title="Exit"
              message="Are you sure you want to exit?"
              showCancelButton
              showConfirmButton
              confirmButtonColor="#ff0000"
              onCancelPressed={() => setShowAlert(false)}
              onConfirmPressed={() => {
                setShowAlert(false);
                router.push("/(tabs)/Home");
              }}
            />

            <View
              style={[
                tw`rounded-full bg-transparent items-center justify-center pt-8 pr-5`,
                { width: circleSize, height: circleSize },
              ]}
            >
              <AnimatedCircularProgress
                size={circleSize}
                width={10}
                fill={circularCompletion}
                tintColor="#FFD700"
                backgroundColor="#E2E2E8"
                arcSweepAngle={220}
                rotation={-110}
                lineCap="round"
              >
                {(fill) => (
                  <Text style={tw`text-xl font-semibold mb-3`}>
                    {`${Math.round(fill)}%`}
                  </Text>
                )}
              </AnimatedCircularProgress>
            </View>
          </View>


          <ScrollView contentContainerStyle={tw`p-4 flex-grow`}>
            <Text style={[tw`text-4xl text-gray-800`, { fontFamily: "PrimaryMedium" }]}>
              Personality Questionnaire
            </Text>

            <View style={tw`my-4`}>
              <Text style={tw`text-lg font-semibold`}>
                {questions[currentQuestionIndex]?.category}
              </Text>
              <Text style={tw`text-gray-600`}>
                Question {currentQuestionIndex + 1} of 25
              </Text>
              <View style={tw`h-1 bg-gray-500 rounded-full overflow-hidden mt-2`}>
                <View
                  style={[
                    tw`h-full bg-yellow-400`,
                    { width: `${completion * 100}%` },
                  ]}
                />
              </View>
            </View>

            <Text
              style={[tw`text-l text-black-500 mb-2`, { fontFamily: "PrimaryRegular" }]}
            >
              {questions[currentQuestionIndex]?.explain}
            </Text>

            <Text
              style={[tw`text-lg font-semibold text-gray-800 mb-4`, { fontFamily: "PrimaryMedium" }]}
            >
              {questions[currentQuestionIndex]?.text}
            </Text>


            {[
              "Strongly disagree",
              "Disagree",
              "Neutral",
              "Agree",
              "Strongly Agree",
            ].map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  tw`flex-row items-center p-3 my-1 border rounded-full`,
                  selectedOption === index
                    ? tw`bg-yellow-200 border-gray-700`
                    : tw`border-gray-800`,
                ]}
                onPress={() => handleOptionSelect(index)}
              >
                <View
                  style={[
                    tw`w-5 h-5 rounded-full border items-center justify-center`,
                    selectedOption === index
                      ? tw`border-gray-700`
                      : tw`border-gray-500`,
                  ]}
                >
                  {selectedOption === index && (
                    <View style={tw`w-3 h-3 bg-gray-700 rounded-full`} />
                  )}
                </View>
                <Text style={tw`ml-3 text-gray-800`}>{option}</Text>
              </TouchableOpacity>
            ))}


            <TouchableOpacity
              style={tw`bg-yellow-400 p-4 rounded-full w-32 mt-6 border border-black self-end`}
              onPress={handleNextOrSubmit}
              disabled={selectedOption === null}
            >
              <Text style={[tw`text-black text-center`, { fontFamily: "PrimaryMedium" }]}>
                {currentQuestionIndex < 24 ? "Next →" : "Submit"}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default QuestionnaireScreen;
