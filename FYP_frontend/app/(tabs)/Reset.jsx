import React, { useState } from 'react';
import { Text, View, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AntDesign } from '@expo/vector-icons';
import tw from 'twrnc';

function Forgetpassword() {
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!isPasswordVisible);
  };

  const handleCreateAccount = () => {
    if (!newPassword.trim() || !password.trim()) {
      Alert.alert('Incomplete Fields', 'Please fill out all fields');
      return;
    }

    Alert.alert('Success', 'Password reset successfully!');
    setPassword('');
    setNewPassword('');
  };

  return (
    <LinearGradient
      colors={['#F28A8C', '#6D597A', '#000000']}
      style={tw`flex-1 px-8`}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Header Section */}
      <View style={tw`flex-row items-center justify-between mt-16 mb-4`}>
        <Text style={[tw`text-white leading-10`, { fontFamily: 'Gilroy-SemiBold', fontSize: 36 }]}>Reset{'\n'}Password</Text>
        <Image source={require('../../assets/images/logo.png')} style={tw`w-15 h-10 mt-[-30]`} />
      </View>

      <Text style={[tw`text-white mt-2 mb-15 leading-5`, { fontFamily: 'Gilroy-Medium', fontSize: 14 }]} >
        Set the new password for your account so {'\n'}you can login and access all the features.
      </Text>

      {/* Password Fields */}
      <View style={tw`mb-10`}>
        <Text style={[tw`text-white text-sm  mb-2`, { fontFamily: 'Gilroy-SemiBold', fontSize: 13 }]} >New Password</Text>
        <View style={tw`flex-row items-center border-2 border-white rounded-xl px-4 mb-6 h-12`}>
          <TextInput
            style={tw`flex-1 text-white text-lg`}
            placeholder="......................."
            placeholderTextColor="#fff"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry={!isPasswordVisible}
          />
          <TouchableOpacity onPress={togglePasswordVisibility}>
            <Image source={require('../../assets/images/Icon2.png')} style={tw`w-5 h-5`} />
          </TouchableOpacity>
        </View>

        <Text style={[tw`text-white text-sm font-semibold mb-2`, { fontFamily: 'Gilroy-SemiBold', fontSize: 13 }]}>Re-enter Password</Text>
        <View style={tw`flex-row items-center border-2 border-white rounded-xl px-4 h-12`}>
          <TextInput
            style={tw`flex-1 text-white text-lg`}
            placeholder="......................."
            placeholderTextColor="#fff"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!isPasswordVisible}
          />
          <TouchableOpacity onPress={togglePasswordVisibility}>
            <Image source={require('../../assets/images/Icon2.png')} style={tw`w-5 h-5`} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        style={tw`flex-row items-center justify-center bg-white/10 border border-white/20 rounded-lg py-3 mt-6 rounded-[16px]`}
        onPress={handleCreateAccount}
      >
        <Text style={[tw`text-white text-base mr-2`, { fontFamily: 'Gilroy-Regular' }]}>
          Continue
        </Text>
        <AntDesign name="arrowright" size={20} color="white" />
      </TouchableOpacity>
    </LinearGradient>
  );
}

export default Forgetpassword;
