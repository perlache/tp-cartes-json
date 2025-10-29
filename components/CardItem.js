import React from 'react';
import { View, Text, Image, StyleSheet, Pressable, Linking } from 'react-native';

export default function CardItem({ title, description, image, url }) {
  const handlePress = () => {
    Linking.openURL(url); // ouvre le lien dans le navigateur
  };

  return (
    <Pressable onPress={handlePress}>
      <View style={styles.card}>
        <Image source={{ uri: image }} style={styles.cover} />
        <View style={styles.body}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.desc}>{description}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  cover: {
    width: '100%',
    height: 150,
  },
  body: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  desc: {
    fontSize: 14,
    color: '#555',
  },
});