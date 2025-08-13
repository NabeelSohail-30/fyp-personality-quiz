import React from "react";
import { TouchableOpacity, View } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";

const CircularButton = ({ onPress }) => {
  return (
    <TouchableOpacity
      className="absolute left-4 top-4 w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center shadow-lg"
      onPress={onPress}
    >
      <View className="flex items-center justify-center">
        <AntDesign name="arrowleft" size={24} color="black" />
      </View>
    </TouchableOpacity>
  );
};

export default CircularButton;
