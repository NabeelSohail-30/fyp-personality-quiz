import 'react-native-gesture-handler'
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="Personal" 
          options={{
            title: 'personal',
            header:'Personal Screen'
            
          }}
        />
        <Drawer.Screen
          name="Personaltwo" 
          options={{
            title: 'history',
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

