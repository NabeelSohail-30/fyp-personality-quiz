import React, { useRef, useState,useCallback } from "react";
import { View, Text, Image, ActivityIndicator } from "react-native";
import Swiper from "react-native-swiper";
import CircularButton from "../../component/Button";
import CircularButton1 from "../../component/Button1";
import Buttons from "../../component/Button2";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import tw from "twrnc";

const Walkthrough = () => {
  
  const swiperRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [fontsLoaded] = useFonts({
      PrimarySemiBold: require("../../assets/fonts/Inter_28pt-SemiBold.ttf"),
      PrimaryMedium: require("../../assets/fonts/Inter_28pt-Medium.ttf"),
      PrimaryRegular: require("../../assets/fonts/Gilroy-Regular.ttf"),
    });

    const onLayoutRootView = useCallback(async () => {
      if (fontsLoaded) {
        await SplashScreen.hideAsync();
      }
    }, [fontsLoaded]);
    // Agar fonts load nahi huay to blank screen dikhao
    if (!fontsLoaded) {
      return null;
    }
  const goToNextSlide = () => {
    if (swiperRef.current) {
      const nextIndex = swiperRef.current.state.index + 1; // Get current swiper index
      
      if (nextIndex < 3) {
        swiperRef.current.scrollBy(1, true);

      } else {
        router.push("/Home");
      }
    }
  };

  const handleSkipPress = () => {
    router.push("/Home");
  };

  return (
    <Swiper
      loop={false}
      ref={swiperRef}
      activeDotColor="#FFD700"
      showsPagination={true} // Debugging ke liye true kar diya
      onIndexChanged={(index) => {
        console.log("Current Index:", index); // Debugging
        setCurrentIndex(index);
      }}
    >
      {/* Screen 1 */}
      <View style={tw`flex-1 justify-center items-center bg-white px-5`}>
        <Image source={require("../../assets/images/Questions.gif")} style={tw`w-[376px] h-[367px] mb-5 self-start shrink-0`} />
        <View style={[tw`bg-black rounded-[45px] w-[388px] h-[350px] p-5 items-center`]}>
          <Text  style={[tw`text-white 	text-4xl text-center mt-5 w-[325px] h-[86px] text-[36px] leading-tight`, { fontFamily:'PrimarySemiBold' }]}>
            Answer a Few{"\n"}
            <Text style={tw`text-yellow-400`}>Questions</Text>
          </Text>
          <Text style={[tw`text-white text-center text-sm font-medium w-[289px] h-[40px] mt-[24px]`, { fontFamily: "PrimaryMedium" }]}>
            Quickly complete a questionnaire to reveal your personality traits.
          </Text>
          <Text style={[tw`text-white text-center text-base mt-30 p-3`,{fontFamily: "PrimaryMedium" }]} onPress={handleSkipPress}>Skip</Text>
        </View>
        <CircularButton title="Go to Next" onPress={goToNextSlide} />
      </View>

      {/* Screen 2 */}
      <View style={tw`flex-1 justify-center items-center bg-white px-5`}>
        <Image source={require("../../assets/images/Collab.gif")} style={tw`w-[376px] h-[367px] mb-5 self-start shrink-0`} />
        <View style={[tw`bg-black rounded-[45px]  w-[388px] h-[350px] p-5 items-center`]}>
          <Text style={[tw`text-white text-center mt-5 w-[325px] h-[86px] text-[36px] leading-tight`, { fontFamily: "PrimarySemiBold" }]}>
            Get Accurate{"\n"}
            <Text style={tw`text-[#0466C8]`}>Insights</Text>
          </Text>
          <Text style={[tw`text-white text-center text-[14px] font-medium w-[289px] h-[40px] mt-[24px]`, { fontFamily: "PrimaryMedium" }]}>
            Receive unbiased personality predictions powered by advanced AI.
          </Text>
          <Text style={[tw`text-white text-center text-base mt-30 p-3`,{fontFamily: "PrimaryMedium" }]}>Skip</Text>
        </View>
        <CircularButton1 title="Go to Next" onPress={goToNextSlide} />
      </View>

      {/* Screen 3 */}
      <View style={tw`flex-1 justify-center items-center bg-white px-5`}>
        <Image source={require("../../assets/images/High Self-esteem.gif")} style={tw`w-[376px] h-[367px] mb-5 self-start shrink-0`} />
        <View style={[tw`bg-black rounded-[45px]  w-[388px] h-[350px] p-5 items-center`]}>
          <Text style={[tw`text-white text-center mt-5 w-[325px] h-[86px] text-[36px] leading-tight`, { fontFamily: "PrimarySemiBold" }]}>
            Understand {"\n"}
            <Text style={tw`text-[#E56B6F]`}>Yourself</Text>
            {"  "}Better        
          </Text>
          <Text style={[tw`text-white text-center text-[14px] font-medium w-[289px] h-[40px] mt-[24px]`, { fontFamily: "PrimaryMedium" }]}>
            Explore your unique traits and what makes you, you.
          </Text>
          <Text  style={[tw`text-white text-center text-base mt-30 p-3`,{fontFamily: "PrimaryMedium" }]} onPress={handleSkipPress}>Skip</Text>
        </View>
        < Buttons title="Go to Next" onPress={goToNextSlide} />
      </View>
    </Swiper>
  );
};

export default Walkthrough;
