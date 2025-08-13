import React, { useEffect } from "react";
import { TouchableOpacity, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from "react-native-reanimated";
import { Svg, Circle } from "react-native-svg"; // 🔺 Add this at the top

import tw from "twrnc";

const CircularButton = ({ onPress, currentIndex }) => {
  // Animated shared value for border color transition
  const borderColorAnim = useSharedValue(0);
  // Define different colors for each screen
  const borderColors = ["#E56B6F"]; // Yellow, Red, Blue
  useEffect(() => {
    // Animate the border color change smoothly
    borderColorAnim.value = withTiming(currentIndex, { duration: 500 });
  }, [currentIndex]);
  // Animated border style
  const animatedBorderStyle = useAnimatedStyle(() => {
    return {
      borderColor: borderColors[Math.round(borderColorAnim.value)], // Pick nearest color
    };
  });
  return (
    <TouchableOpacity
      style={[
        tw`absolute left-40 top-[630px] w-[77px] h-[76px] bg-black rounded-full flex items-center justify-center`,
      ]}
      onPress={onPress}
    >
      {/* Outer Animated Border */}
      <Svg
    width={77}
    height={77}
    style={tw`absolute`}
  >
    <Circle
      cx={77 / 2}
      cy={77 / 2}
      r={(77 - 4) / 2}
      stroke="#E56B6F"
      strokeWidth={2}
      strokeDasharray={`${2 * Math.PI * ((77 - 4) / 2)} ${2 * Math.PI * ((77 - 4) / 2)}`}
      strokeDashoffset={(1 - 360 / 360) * 2 * Math.PI * ((77 - 4) / 2)}
      strokeLinecap="round"
      fill="none"
      rotation="-90"
      origin={`${77 / 2}, ${77 / 2}`}
    />
  </Svg>

      {/* Inner Static Gray Border */}
      <View style={tw`absolute inset-1 rounded-full border-3 border-gray-500`} />

      {/* Button Content */}
      <View style={tw`flex items-center justify-center`}>
        <AntDesign name="arrowright" size={35} color="#FFFFFF" />
      </View>
    </TouchableOpacity>
  );
};

export default CircularButton;
