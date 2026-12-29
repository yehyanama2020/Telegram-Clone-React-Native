// هذا المكون يحل محل نص الأحرف داخل الدائرة الموجودة في الشاشة
import React, { useState } from 'react';
import { Image, View, StyleSheet } from 'react-native';

// صورة محلية واحدة تضم ثلاثة أعمدة وصفين
const sheet = require('../../assets/avatars/contacts.png');

// ربط كل صورة بمعرف الشخص حتى لا تتغير عند فرز الأسماء
const positions = {
  '1': [0, 0], // Ahmad Ali
  '3': [1, 0], // Mohammed Saleh
  '5': [2, 0], // Omar Hassan
  '7': [0, 1], // Ali Khaled
  '9': [1, 1], // Khaled Ahmed
  '10': [2, 1], // Yousef Mahmoud
};

export default function ContactAvatar({ person, fallback }) {
  // قياس الدائرة الفعلية بدلاً من افتراض حجم موحد لكل الشاشات
  const [size, setSize] = useState(0);
  const [failed, setFailed] = useState(false);
  const position = positions[person?.id];

  // إبقاء الأحرف الأصلية للمجموعات والقنوات والأشخاص بلا صورة
  if (!Array.isArray(position) || failed ||
      (person.type && person.type !== 'private')) {
    return fallback;
  }

  const [column, row] = position;
  return (
    <View
      pointerEvents="none"
      onLayout={({ nativeEvent }) => setSize(nativeEvent.layout.width)}
      style={[StyleSheet.absoluteFill, styles.clip]}
    >
      {/* إزاحة الصورة لإظهار المربع الخاص بهذا الشخص فقط */}
      {size > 0 && (
        <Image
          source={sheet}
          resizeMode="stretch"
          accessible={false}
          onError={() => setFailed(true)}
          style={{
            position: 'absolute',
            width: size * 3,
            height: size * 2,
            left: -column * size,
            top: -row * size,
          }}
        />
      )}
    </View>
  );
}

// قص الصورة داخل دائرة مستقلة حتى تظل علامة اختيار العضو ظاهرة
const styles = StyleSheet.create({
  clip: { overflow: 'hidden', borderRadius: 999, direction: 'ltr' },
});
