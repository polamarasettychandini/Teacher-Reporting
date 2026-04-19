import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function StarRating({ rating = 0, maxStars = 5, size = 28, onRate, readonly = false }) {
  const [currentRating, setCurrentRating] = useState(rating);

  const handlePress = (star) => {
    if (readonly) return;
    setCurrentRating(star);
    onRate && onRate(star);
  };

  return (
    <View style={styles.row}>
      {Array.from({ length: maxStars }, (_, i) => i + 1).map((star) => (
        <TouchableOpacity
          key={star}
          onPress={() => handlePress(star)}
          activeOpacity={readonly ? 1 : 0.7}
          style={styles.starBtn}
        >
          <MaterialIcons
            name={star <= currentRating ? 'star' : 'star-border'}
            size={size}
            color={star <= currentRating ? COLORS.star : COLORS.starEmpty}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starBtn: {
    marginRight: 2,
  },
});
