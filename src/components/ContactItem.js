// عرض صورة الشخص مع الاحتفاظ بالأحرف كخيار بديل
import ContactAvatar from './ContactAvatar';
// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد إعدادات المظهر
import { useTheme } from '../context/ThemeContext';


// إنشاء مكون قابل لإعادة الاستخدام لعرض جهة اتصال
export default function ContactItem({

  // بيانات الشخص
  contact,

  // الدالة التي تنفذ عند الضغط
  onPress,

  // تحديد حالة اختيار الشخص
  selected = false,

  // تحديد ما إذا كان الشخص مشرفاً
  isAdmin = false,

}) {

  // الحصول على إعدادات المظهر الحالي
  const { theme } = useTheme();

  // التحقق من حالة اتصال المستخدم
  const isOnline = contact.status === 'online';


  // تحديد لون حالة الاتصال
  const statusColor = isOnline
    ? theme.accent
    : theme.secondaryText;


  // بداية تصميم جهة الاتصال
  return (

    // جعل جهة الاتصال قابلة للضغط
    <TouchableOpacity

      style={[
        styles.container,
        {
          // تغيير الخلفية حسب المظهر الحالي
          backgroundColor: theme.background,
        },
      ]}

      onPress={onPress}

      // تعطيل الضغط عند عدم وجود دالة
      disabled={!onPress}

      activeOpacity={0.7}

      // تحديد حالة الاختيار لقارئ الشاشة
      accessibilityState={{ selected }}

    >

      {/* الحاوية الخاصة بالصورة الرمزية */}
      <View style={styles.avatarContainer}>

        {/* إنشاء دائرة بلون مختلف لكل مستخدم */}
        <View
          style={[
            styles.avatar,
            { backgroundColor: contact.color },
          ]}
        >

          {/* عرض الأحرف الأولى من اسم الشخص */}
          <ContactAvatar person={contact} fallback={<Text style={styles.avatarText}>
            {contact.avatar}
          </Text>} />

        </View>


        {/* إظهار علامة صح عند اختيار الشخص */}
        {selected && (

          <View
            style={[
              styles.selectedIcon,
              {
                // استخدام اللون الرئيسي المختار
                backgroundColor: theme.accent,

                // مطابقة حدود العلامة لخلفية الشاشة
                borderColor: theme.background,
              },
            ]}
          >

            <Ionicons
              name="checkmark"
              size={15}
              color="#FFFFFF"
            />

          </View>

        )}

      </View>


      {/* حاوية اسم المستخدم وحالة الاتصال */}
      <View style={styles.contactInfo}>

        {/* عرض اسم الشخص */}
        <Text
          style={[
            styles.name,
            { color: theme.text },
          ]}
          numberOfLines={1}
        >
          {contact.name}
        </Text>


        {/* عرض حالة الاتصال باللون المناسب */}
        <Text
          style={[
            styles.status,
            { color: statusColor },
          ]}
          numberOfLines={1}
        >
          {contact.status}
        </Text>

      </View>


      {/* عرض علامة المشرف إذا كان الشخص مسؤول المجموعة */}
      {isAdmin && (

        <View
          style={[
            styles.adminBadge,
            {
              // استخدام خلفية مناسبة للمظهر الحالي
              backgroundColor: theme.outgoingBubble,
            },
          ]}
        >

          {/* النص الذي يميز مشرف المجموعة */}
          <Text
            style={[
              styles.adminText,
              { color: theme.outgoingText },
            ]}
          >
            Admin
          </Text>

        </View>

      )}

    </TouchableOpacity>

  );

}


// تنسيقات مكون جهة الاتصال
const styles = StyleSheet.create({

  // الحاوية الرئيسية لكل جهة اتصال
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  // حاوية الصورة الرمزية وعلامة الاختيار
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },

  // تصميم الصورة الرمزية بشكل دائري
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // الأحرف داخل الصورة الرمزية
  avatarText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // علامة الاختيار أسفل الصورة الرمزية
  selectedIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // حاوية معلومات الشخص
  contactInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  // اسم الشخص
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  // حالة الاتصال
  status: {
    fontSize: 14,
  },

  // خلفية علامة المشرف
  adminBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 7,
    marginLeft: 8,
  },

  // تنسيق كلمة Admin
  adminText: {
    fontSize: 13,
    fontWeight: 'bold',
  },

});