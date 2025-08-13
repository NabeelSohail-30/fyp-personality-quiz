import {Stack} from "expo-router"

export default function Layout() {
    return (
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Firstscreen" options={{ title: "First Screen" }} />
        <Stack.Screen name="index" options={{ title: "index" }} />
        <Stack.Screen name="Walkthrough" options={{ title: "Walkthrough" }} />
        <Stack.Screen name="Home" options={{ title: "Home" }} />
        <Stack.Screen name="Profile" options={{ title: "Profile" }} />
        <Stack.Screen name="Question" options={{ title: "Questionnaire" }} />
        
        <Stack.Screen name="Secondscreen" options={{ title: "Second Screen" }} />
        <Stack.Screen name="Signupscreen" options={{ title: "Sign Up" }} />
        <Stack.Screen name="Signinscreen" options={{ title: "Sign In" }} />
        <Stack.Screen name="Forgetpassword" options={{ title: "Forgetpassword" }} />
        <Stack.Screen name="Digit" options={{ title: "EnterCode" }} />
        <Stack.Screen name="Reset" options={{ title: "Reset Screen" }} />
        <Stack.Screen name="Personal" options={{ title: "Personal" }} />
        <Stack.Screen name="drawer-layout" options={{ title: "drawer" }} />
       <Stack.Screen name="personaltwo" options={{ title: "Personal Two" }} /> 
        <Stack.Screen name="ComparePersonality" options={{ title: "Compare Personalities" }} />
        <Stack.Screen name="Invitefriend" options={{ title: "Invite Screen" }} />
        <Stack.Screen name="Result" options={{ title: "Results" }} />
      </Stack>
    );
  }