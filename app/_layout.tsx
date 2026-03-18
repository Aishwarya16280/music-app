// import { Tabs } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';

// export default function Layout() {
//   return (
//     <Tabs
//       screenOptions={({ route }) => ({
//         headerShown: false,

//         tabBarStyle: {
//           backgroundColor: '#0f0f0f',
//           borderTopWidth: 0,
//           height: 65,
//           paddingBottom: 8,
//         },

//         tabBarActiveTintColor: '#1DB954',
//         tabBarInactiveTintColor: '#aaa',

//         tabBarLabelStyle: {
//           fontSize: 12,
//         },

//         tabBarIcon: ({ color, size, focused }) => {
//           let iconName: any;

//           if (route.name === 'index') {
//             iconName = focused ? 'home' : 'home-outline';
//           } else if (route.name === 'favorites') {
//             iconName = focused ? 'heart' : 'heart-outline';
//           } else if (route.name === 'playlist') {
//             iconName = focused ? 'musical-notes' : 'musical-notes-outline';
//           } else if (route.name === 'settings') {
//             iconName = focused ? 'settings' : 'settings-outline';
//           }

//           return <Ionicons name={iconName} size={size} color={color} />;
//         },
//       })}
//     >
//       <Tabs.Screen name="index" options={{ title: 'Home' }} />
//       <Tabs.Screen name="favorites" options={{ title: 'Favorites' }} />
//       <Tabs.Screen name="playlist" options={{ title: 'Playlist' }} />
//       <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
//     </Tabs>
//   );
// }