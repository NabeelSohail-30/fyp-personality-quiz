import 'react-native-gesture-handler';
import React from "react";
import Walkthrough from "./Walkthrough";
import HomeScreen from "./Home";
import ProfileScreen from "./ProfileScreen";
import QuestionnaireScreen from "./Question";
import Firstscreen from "./Firstscreen";
import Secondscreen from "./Secondscreen";
import Signupscreen from "./Signupscreen"
import Signinscreen from "./Signinscreen"
import ComparePersonalitiesScreen from "./ComparePersonality";
import ForgetPassword02 from './Digit';
import Forgetpassword01 from './Forgetpassword'
import Forgetpassword03 from './Reset';
import Invitefriend from './Invitefriend';
import Results from './Result';
import { Redirect } from "expo-router";
import 'react-native-reanimated';
const MindMirrorScreen = () => {
  // return <Redirect href="(tabs)/Firstscreen" />;
  return <Firstscreen/>
};

export default MindMirrorScreen;

