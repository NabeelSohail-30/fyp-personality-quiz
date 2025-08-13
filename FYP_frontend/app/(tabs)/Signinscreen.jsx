import React, { useState } from 'react';
import {
  Text, View, TextInput, Image, TouchableOpacity, Alert,
  ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AntDesign } from '@expo/vector-icons';
import { router } from 'expo-router';
import AwesomeAlert from 'react-native-awesome-alerts';
import tw from 'twrnc';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

function Signin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Incomplete Fields', 'Please fill out all fields');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    setLoading(true);

    const url = 'http://192.168.1.106:5000/user/login';
    const credentials = { email, password };

    try {
      const res = await axios.post(url, credentials);

      if (res.status === 200 && res.data?.success) {
        await AsyncStorage.setItem('userName', res.data.user.name);
        await AsyncStorage.setItem('userEmail', res.data.user.email);
        await AsyncStorage.setItem('userTag', res?.data?.user?.hashCode ?? '');
        setEmail('');
        setPassword('');
        setShowAlert(true);

      }
    } catch (error) {
      const errData = error.response?.data;

      if (errData?.errorType === 'email') {
        Alert.alert('Email Error', errData.message || 'No account with this email');
      } else if (errData?.errorType === 'password') {
        Alert.alert('Incorrect Password', errData.message || 'Password does not match');
      } else {
        Alert.alert('Login Failed', errData?.message || 'Something went wrong. Please try again.');
      }

      console.error('Login Error:', errData || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={tw`flex-1`}
    >
      <LinearGradient colors={['#F28A8C', '#6D597A', '#000000']} style={tw`flex-1 px-8`}>
        <ScrollView
          contentContainerStyle={tw`flex-grow pb-20`}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={tw`flex-row items-center mt-16 mb-8`}>
            <Text style={[tw`text-4xl text-white`, { fontFamily: 'Gilroy-SemiBold' }]}>Sign in</Text>
            <Image
              source={require('../../assets/images/logo.png')}
              style={tw`w-15 h-8 ml-auto`}
              resizeMode="contain"
            />
          </View>

          {/* Email Input */}
          <Text style={[tw`text-sm text-white mb-2 mt-4`, { fontFamily: 'Gilroy-SemiBold' }]}>Your Email</Text>
          <View style={tw`flex-row items-center border-2 border-white rounded-xl px-4 h-12`}>
            <TextInput
              style={[tw`flex-1 text-white`, { fontFamily: 'Gilroy-Medium' }]}
              placeholder="Enter your email"
              placeholderTextColor="#fff"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <Image
              source={require('../../assets/images/icon1.png')}
              style={tw`w-6 h-6 ml-2`}
              resizeMode="contain"
            />
          </View>

          {/* Password Input */}
          <Text style={[tw`text-white mt-4 mb-2`, { fontFamily: 'Gilroy-SemiBold', fontSize: 14 }]}>Password</Text>
          <View style={tw`flex-row items-center border-2 border-white rounded-xl px-4 h-12`}>
            <TextInput
              style={tw`flex-1 text-white`}
              placeholder="Enter your password"
              placeholderTextColor="#fff"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!isPasswordVisible}
            />
            <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
              <Image
                source={require('../../assets/images/Icon2.png')}
                style={tw`w-6 h-6 ml-2`}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          {/* Remember Me & Forget Password */}
          <View style={tw`flex-row items-center justify-between mt-4`}>
            <TouchableOpacity onPress={() => setIsChecked(!isChecked)} style={tw`flex-row items-center`}>
              <View style={tw`w-5 h-5 border-2 border-white rounded-md items-center justify-center mr-2`}>
                {isChecked && <Text style={tw`text-white text-xs`}>✔</Text>}
              </View>
              <Text style={[tw`text-white text-sm`, { fontFamily: 'Gilroy-Medium' }]}>Remember me</Text>
            </TouchableOpacity>
            <Text
              style={[tw`text-yellow-400 underline text-sm`, { fontFamily: 'Gilroy-Medium' }]}
              onPress={() => router.push('/Forgetpassword')}
            >
              Forget Password?
            </Text>
          </View>

          {/* Let's Roll Button */}
          <TouchableOpacity
            style={tw`flex-row items-center justify-center bg-white/10 border border-white/20 rounded-lg py-3 mt-6`}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <>
                <Text style={[tw`text-white text-base mr-2`, { fontFamily: 'Gilroy-Regular' }]}>
                  Let's Roll
                </Text>
                <AntDesign name="arrowright" size={20} color="white" />
              </>
            )}
          </TouchableOpacity>

          {/* Sign In with Other Options */}
          <View style={tw`flex-row items-center justify-center mt-8`}>
            <View style={tw`h-0.5 flex-1 bg-white/10`} />
            <Text style={[tw`text-white text-sm mx-4`, { fontFamily: 'Gilroy-Regular' }]}>or sign in with</Text>
            <View style={tw`h-0.5 flex-1 bg-white/10`} />
          </View>

          {/* Sign Up Link */}
          <Text style={[tw`text-white mt-12 text-center`, { fontFamily: 'Gilroy-Regular' }]}>
            Don't have an account?{' '}
            <Text
              style={[tw`text-yellow-400 font-semibold underline`, { fontFamily: 'Gilroy-Regular' }]}
              onPress={() => router.push('/(tabs)/Signupscreen')}
            >
              Sign Up
            </Text>
          </Text>

          {/* Success Alert */}
          <AwesomeAlert
            show={showAlert}
            title="Sign In Successful"
            message="You have logged in successfully!"
            closeOnTouchOutside={false}
            showCancelButton={false}
            showConfirmButton={true}
            confirmText="OK"
            confirmButtonColor="#6D597A"
            onConfirmPressed={() => {
              setShowAlert(false);
              router.push('/(tabs)/Walkthrough');
            }}
          />
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

export default Signin;
