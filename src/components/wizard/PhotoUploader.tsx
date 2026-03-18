import React from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';

interface PhotoUploaderProps {
  photoUri: string | null;
  onPhotoSelected: (uri: string) => void;
}

export default function PhotoUploader({ photoUri, onPhotoSelected }: PhotoUploaderProps) {
  const pickFromLibrary = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Please grant photo library access to choose a photo.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      onPhotoSelected(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Please grant camera access to take a photo.'
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      onPhotoSelected(result.assets[0].uri);
    }
  };

  return (
    <View className="w-full items-center">
      {/* Upload area / Preview */}
      {photoUri ? (
        <View className="w-full aspect-[3/4] max-h-96 rounded-2xl overflow-hidden relative">
          <Image
            source={{ uri: photoUri }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
          {/* Change Photo overlay */}
          <Pressable
            onPress={pickFromLibrary}
            className="absolute inset-0 bg-black/30 items-center justify-center active:bg-black/50"
          >
            <View className="bg-black/60 px-4 py-2 rounded-xl">
              <Text className="text-white text-sm font-semibold">Change Photo</Text>
            </View>
          </Pressable>
        </View>
      ) : (
        <View className="w-full aspect-[3/4] max-h-96 rounded-2xl border-2 border-dashed border-zinc-600 bg-zinc-900 items-center justify-center">
          <Text className="text-zinc-500 text-4xl mb-2">+</Text>
          <Text className="text-zinc-400 text-base font-medium">Upload a Photo</Text>
          <Text className="text-zinc-600 text-sm mt-1">3:4 aspect ratio recommended</Text>
        </View>
      )}

      {/* Action buttons */}
      <View className="flex-row w-full mt-4 gap-3">
        <Pressable
          onPress={takePhoto}
          className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl py-3 items-center active:opacity-80"
        >
          <Text className="text-white text-sm font-semibold">Take Photo</Text>
        </Pressable>
        <Pressable
          onPress={pickFromLibrary}
          className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl py-3 items-center active:opacity-80"
        >
          <Text className="text-white text-sm font-semibold">Choose from Library</Text>
        </Pressable>
      </View>
    </View>
  );
}
