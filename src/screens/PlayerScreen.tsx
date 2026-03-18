import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { usePlayerStore } from '../store/playerStore';

export default function PlayerScreen() {
  const { currentSong, isPlaying, togglePlay } = usePlayerStore();

  if (!currentSong) {
    return (
      <View style={styles.empty}>
        <Text style={{ color: '#fff' }}>No song selected</Text>
      </View>
    );
  }

  const image =
    currentSong.image?.find((i: any) => i.quality === '500x500')?.url ||
    currentSong.image?.[0]?.url;

  const artist =
    currentSong.artists?.primary?.map((a: any) => a.name).join(', ') ||
    'Unknown Artist';

  return (
    <View style={styles.container}>
      
      {/* 🎵 Album Art */}
      <Image source={{ uri: image }} style={styles.image} />

      {/* 🎶 Song Info */}
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.title}>
          {currentSong.name}
        </Text>

        <Text numberOfLines={1} style={styles.artist}>
          {artist}
        </Text>
      </View>

      {/* ⏱ Progress Bar (UI only) */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar} />
      </View>

      {/* ⏯ Controls */}
      <View style={styles.controls}>
        <TouchableOpacity>
          <Text style={styles.controlIcon}>⏮</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.playBtn} onPress={togglePlay}>
          <Text style={styles.playIcon}>
            {isPlaying ? '⏸' : '▶'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.controlIcon}>⏭</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
  },

  /* 🎵 Album Art */
  image: {
    width: 280,
    height: 280,
    borderRadius: 20,
    marginBottom: 30,
  },

  /* 🎶 Info */
  info: {
    alignItems: 'center',
    marginBottom: 30,
  },

  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  artist: {
    color: '#aaa',
    marginTop: 6,
    fontSize: 14,
  },

  /* ⏱ Progress */
  progressContainer: {
    width: '100%',
    height: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    marginBottom: 30,
  },

  progressBar: {
    width: '40%', // static for now
    height: 4,
    backgroundColor: '#1DB954',
    borderRadius: 2,
  },

  /* 🎛 Controls */
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
  },

  controlIcon: {
    color: '#fff',
    fontSize: 26,
  },

  playBtn: {
    backgroundColor: '#1DB954',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign:'center'
  },


  playIcon: {
    color: '#fff',
    fontSize: 26,
  },
});
// import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
// import { usePlayerStore } from '../store/playerStore';

// export default function PlayerScreen() {
//   const { currentSong, isPlaying, togglePlay } = usePlayerStore();

//   if (!currentSong) {
//     return (
//       <View style={styles.empty}>
//         <Text style={{ color: '#fff' }}>No song selected</Text>
//       </View>
//     );
//   }

//   const image =
//     currentSong.image?.find((i: any) => i.quality === '500x500')?.url ||
//     currentSong.image?.[0]?.url;

//   return (
//     <View style={styles.container}>
      
//       <Image source={{ uri: image }} style={styles.image} />

//       <Text style={styles.title}>{currentSong.name}</Text>

//       <Text style={styles.artist}>
//         {currentSong.artists?.primary?.[0]?.name || 'Unknown Artist'}
//       </Text>

//       <TouchableOpacity style={styles.button} onPress={togglePlay}>
//         <Text style={styles.buttonText}>
//           {isPlaying ? 'Pause ⏸️' : 'Play ▶️'}
//         </Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#0f0f0f',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },

//   empty: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#0f0f0f',
//   },

//   image: {
//     width: 260,
//     height: 260,
//     borderRadius: 20,
//     marginBottom: 30,
//   },

//   title: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: '700',
//     textAlign: 'center',
//   },

//   artist: {
//     color: '#aaa',
//     marginTop: 6,
//     marginBottom: 30,
//   },

//   button: {
//     backgroundColor: '#1DB954',
//     paddingHorizontal: 40,
//     paddingVertical: 14,
//     borderRadius: 30,
//   },

//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });