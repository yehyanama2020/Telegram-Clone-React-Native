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
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

// استيراد إعدادات المظهر والألوان
import { useTheme } from '../context/ThemeContext';


// إنشاء مكون قابل لإعادة الاستخدام لعرض محادثة واحدة
// chat يحتوي على بيانات المحادثة
// onPress يحتوي على الدالة التي تنفذ عند الضغط عليها
export default function ChatItem({ chat, onPress }) {

  // الحصول على ألوان المظهر الحالي وحجم الخط
  const { theme, fontSize, isDarkMode } = useTheme();


  // تحديد لون عداد الرسائل غير المقروءة
  // المحادثات المكتومة تحصل على عداد رمادي
  // المحادثات العادية تحصل على اللون المختار
  const badgeColor = chat.muted
    ? (isDarkMode ? '#52677A' : '#858F99')
    : theme.accent;


  // بداية تصميم المحادثة الواحدة
  return (

    // جعل المحادثة بالكامل قابلة للضغط
    <TouchableOpacity

      style={[
        styles.container,

        // تغيير خلفية المحادثة حسب المظهر الحالي
        { backgroundColor: theme.background },
      ]}

      onPress={onPress}

      activeOpacity={0.7}

      accessibilityRole="button"

    >

      {/* إنشاء الصورة الرمزية بلون مختلف لكل محادثة */}
      <View
        style={[
          styles.avatar,
          { backgroundColor: chat.color },
        ]}
      >

        {/* عرض الأحرف الأولى من اسم المحادثة */}
        <ContactAvatar person={chat} fallback={<Text style={styles.avatarText}>
          {chat.avatar}
        </Text>} />

      </View>


      {/* حاوية جميع معلومات المحادثة */}
      <View
        style={[
          styles.chatInfo,

          // تغيير لون الخط الفاصل بين المحادثات
          { borderBottomColor: theme.border },
        ]}
      >

        {/* الصف الأول يحتوي على الاسم والتوقيت */}
        <View style={styles.topRow}>

          {/* حاوية الاسم وأيقونة كتم الإشعارات */}
          <View style={styles.nameContainer}>

            {/* عرض اسم الشخص أو المجموعة أو القناة */}
            <Text
              style={[
                styles.name,

                // تغيير لون الاسم حسب الوضع الحالي
                { color: theme.text },
              ]}
              numberOfLines={1}
            >

              {chat.name}

            </Text>


            {/* إظهار أيقونة الكتم للمحادثات المكتومة */}
            {chat.muted && (

              <Ionicons
                name="notifications-off"
                size={15}
                color={theme.secondaryText}
                style={styles.muteIcon}
              />

            )}

          </View>


          {/* عرض توقيت آخر رسالة */}
          <Text
            style={[
              styles.time,

              // تغيير لون التوقيت حسب المظهر
              { color: theme.secondaryText },
            ]}
          >

            {chat.time}

          </Text>

        </View>


        {/* الصف الثاني يحتوي على الرسالة والإشعارات */}
        <View style={styles.bottomRow}>

          {/* عرض آخر رسالة في سطر واحد فقط */}
          <Text

            style={[
              styles.lastMessage,
              {
                // تغيير لون معاينة الرسالة حسب المظهر
                color: theme.secondaryText,

                // تطبيق حجم الخط الذي اختاره المستخدم
                fontSize: fontSize,
              },
            ]}

            // منع الرسالة الطويلة من احتلال عدة أسطر
            numberOfLines={1}

            // إظهار ثلاث نقاط عند تجاوز طول الرسالة
            ellipsizeMode="tail"

          >

            {chat.lastMessage}

          </Text>


          {/* حاوية التثبيت وعدد الرسائل غير المقروءة */}
          <View style={styles.indicators}>

            {/* إظهار علامة التثبيت للمحادثات المثبتة */}
            {chat.pinned && (

              <MaterialIcons
                name="push-pin"
                size={17}
                color={theme.secondaryText}
                style={styles.pinIcon}
              />

            )}


            {/* إظهار العداد إذا كان عدد الرسائل أكبر من صفر */}
            {chat.unread > 0 && (

              <View
                style={[
                  styles.badge,

                  // تطبيق لون العداد المناسب
                  { backgroundColor: badgeColor },
                ]}
              >

                {/* عرض عدد الرسائل غير المقروءة */}
                <Text style={styles.badgeText}>

                  {chat.unread}

                </Text>

              </View>

            )}

          </View>

        </View>

      </View>

    </TouchableOpacity>

  );

}


// إنشاء تنسيقات مكون المحادثة
const styles = StyleSheet.create({

  // الحاوية الرئيسية للمحادثة
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
  },


  // تصميم الصورة الرمزية على شكل دائرة
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },


  // تنسيق الأحرف الموجودة داخل الصورة الرمزية
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },


  // تنسيق الحاوية التي تضم معلومات المحادثة
  chatInfo: {
    flex: 1,
    paddingVertical: 14,
    paddingRight: 12,
    borderBottomWidth: 0.5,
  },


  // ترتيب الاسم والتوقيت بشكل أفقي
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },


  // ترتيب اسم المحادثة وأيقونة الكتم بجانب بعضهما
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },


  // تنسيق اسم المحادثة
  name: {
    fontSize: 17,
    fontWeight: 'bold',

    // السماح بتقليص مساحة الاسم الطويل
    flexShrink: 1,
  },


  // تنسيق أيقونة كتم الإشعارات
  muteIcon: {
    marginLeft: 5,
  },


  // تنسيق توقيت آخر رسالة
  time: {
    fontSize: 12,
  },


  // ترتيب آخر رسالة والعداد بشكل أفقي
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },


  // تنسيق معاينة آخر رسالة
  lastMessage: {
    flex: 1,
    marginRight: 8,
  },


  // ترتيب علامة التثبيت والعداد أفقياً
  indicators: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 22,
  },


  // تنسيق علامة تثبيت المحادثة
  pinIcon: {
    marginRight: 5,

    // إمالة أيقونة التثبيت قليلاً
    transform: [
      { rotate: '35deg' },
    ],
  },


  // تصميم عداد الرسائل غير المقروءة
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },


  // تنسيق الرقم الموجود داخل العداد
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

});