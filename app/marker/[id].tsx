import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import Button from '@/components/Button';
import ImageList from '@/components/ImageList';
import { MarkerList } from "@/types";


export default function MarkerDetails() {
  
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const marker = MarkerList.find((marker) => marker.id === id);
    if (!marker) {
    return (
        <View style={styles.container}>
        <Text style={styles.title}>Маркер не найден </Text>
        <Button title="Вернуться к карте" onPress={() => router.back()} />
        </View>
    );
    }

  
  const [images, setImages] = useState([...marker.images]);

  const handleAddImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;
        marker.images.push(uri);
        setImages([...marker.images]);
      }
    } catch (error) {
      Alert.alert('Ошибка', 'Произошла ошибка при выборе изображения!');
      console.error(error);
    }
  };

  const handleRemoveImage = (uri: string) => {
    Alert.alert(
      'Удаление изображения',
      'Вы уверены, что хотите удалить фото?',
      [
        {
          text: 'Отменить',
          style: 'cancel',
        },
        {
          text: 'Удалить',
          onPress: () => {
            marker.images = marker.images.filter((img) => img !== uri);
            setImages([...marker.images]);
          },
        },
      ],
      { cancelable: false }
    )
  };

  return (
    <View style={styles.container}>
      <Text style={styles.fieldName}>Название</Text>
      <Text style={styles.details}>{marker.title}</Text>
      <Text style={styles.fieldName}>Описание</Text>
      <Text style={styles.details}>{marker.description}</Text>
      <Text style={styles.fieldName}>Координаты</Text>
      <Text style={styles.details}>{marker.coordinate.latitude.toFixed(8)}</Text>
      <Text style={styles.details}>{marker.coordinate.longitude.toFixed(8)}</Text>

      <ImageList images={images} removeImage={handleRemoveImage} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 50, alignSelf: 'center', marginTop: 10}}>        
        <Button style={styles.button} title="Добавить фото" variant="primary" iconName="picture-o" onPress={handleAddImage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        paddingTop: 20,
        paddingHorizontal: 20,
        backgroundColor: '#ffffffff',     
        },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#ffffffff',
        alignSelf: 'center',
        paddingVertical: 100,
    },
    details: {
        fontSize: 16,
        marginBottom: 15,
        color: '#363636ff',
    },
    fieldName : { 
        fontSize: 16,
        marginBottom: 5,
        fontWeight: 600,
        color: '#008B8B',
    },
    button: {
        borderRadius: 20,
        maxWidth: '100%',
    },
});