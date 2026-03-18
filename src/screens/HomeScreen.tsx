import { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { api } from '../api/api';
import { usePlayerStore } from '../store/playerStore';

export default function HomeScreen({ navigation }: any) {
  const [query, setQuery] = useState('arijit');
  const [songs, setSongs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const playSong = usePlayerStore((state) => state.playSong);

  const fetchSongs = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/api/search/songs?query=${query}`);
      setSongs(res?.data?.data?.results || []);
    } catch (err) {
      console.log('API ERROR:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  // ✅ Correct Image
  const getImage = (item: any) => {
    return (
      item.image?.find((i: any) => i.quality === '500x500')?.url ||
      item.image?.[0]?.url
    );
  };

  // ✅ Correct Audio
  const getAudio = (item: any) => {
    return (
      item.downloadUrl?.find((q: any) => q.quality === '320kbps')?.url ||
      item.downloadUrl?.[0]?.url
    );
  };

  // ✅ Artist Name
  const getArtist = (item: any) => {
    return (
      item.artists?.primary?.map((a: any) => a.name).join(', ') ||
      'Unknown Artist'
    );
  };

  return (
    <View style={styles.container}>
      
      {/* 🔍 Search */}
      <TextInput
        placeholder="Search songs..."
        placeholderTextColor="#aaa"
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={fetchSongs}
        style={styles.search}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#1DB954" />
      ) : (
        <FlatList
          data={songs}
          keyExtractor={(item: any) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const image = getImage(item);
            const audio = getAudio(item);

            return (
              <TouchableOpacity
                style={styles.card}
                activeOpacity={0.8}
                onPress={() => {
                  if (!audio) {
                    console.log('No audio found');
                    return;
                  }

                  playSong({
                    ...item,
                    audioUrl: audio,
                  });

                  navigation.navigate('Player');
                }}
              >
                {/* 🎵 Image */}
                <Image source={{ uri: image }} style={styles.image} />

                {/* 🎼 Info */}
                <View style={styles.info}>
                  <Text numberOfLines={1} style={styles.title}>
                    {item.name}
                  </Text>

                  <Text numberOfLines={1} style={styles.artist}>
                    {getArtist(item)}
                  </Text>
                </View>

                {/* ▶ Play */}
                <View style={styles.playBtn}>
                  <Text style={styles.playText}>▶</Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },

  search: {
    backgroundColor: '#f4f4f4',
    borderRadius: 25,
    padding: 12,
    color: 'gray',
    marginBottom: 16,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f3f3f3',
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    elevation: 3,
    borderStyle:'solid',

  },

  image: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    color: 'black',
    fontSize: 15,
    fontWeight: '600',
  },

  artist: {
    color: '#aaa',
    fontSize: 13,
    marginTop: 4,
  },

  playBtn: {
    backgroundColor: '#1DB954',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  playText: {
    color: '#fff',
  },
});