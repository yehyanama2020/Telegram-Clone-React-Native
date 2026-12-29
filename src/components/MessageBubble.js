// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد الدالة المسؤولة عن إعدادات المظهر
import { useTheme } from '../context/ThemeContext';


// إنشاء مكون قابل لإعادة الاستخدام لعرض الرسائل
export default function MessageBubble({

  // بيانات الرسالة
  message,

  // تحديد إذا كانت المحادثة جماعية
  isGroup = false,

  // تحديد إمكانية إظهار فاصل التاريخ
  showDate = false

}) {

  // الحصول على الألوان وحجم الخط من ThemeContext
  const {
    theme,
    fontSize,
    isDarkMode
  } = useTheme();


  // التحقق إذا كانت الرسالة مرسلة من المستخدم الحالي
  const isMyMessage = message.sender === 'me';


  // تحديد لون اسم المرسل والصورة الرمزية
  const senderColor =
    message.senderColor || theme.accent;


  // استخراج أول حرف من اسم مرسل الرسالة
  const senderInitial =
    message.senderName?.charAt(0).toUpperCase() || '?';


  // تحديد لون خلفية فقاعة الرسالة حسب المرسل
  const bubbleColor = isMyMessage
    ? theme.outgoingBubble
    : theme.incomingBubble;


  // تحديد لون نص الرسالة حسب المرسل
  const textColor = isMyMessage
    ? theme.outgoingText
    : theme.incomingText;


  // تحديد لون توقيت الرسالة حسب المرسل
  const timeColor = isMyMessage
    ? theme.outgoingTime
    : theme.incomingTime;


  // بداية تصميم فقاعة الرسالة
  return (

    <View>

      {/* إظهار فاصل التاريخ عند الحاجة */}
      {showDate && message.date && (

        <View
          style={[
            styles.dateContainer,

            // تغيير خلفية التاريخ حسب المظهر
            { backgroundColor: theme.dateBackground }
          ]}
        >

          {/* عرض تاريخ الرسالة */}
          <Text
            style={[
              styles.dateText,

              // تحديد لون التاريخ حسب المظهر
              { color: theme.dateText }
            ]}
          >

            {message.date}

          </Text>

        </View>

      )}


      {/* تحديد مكان الرسالة حسب هوية المرسل */}
      <View
        style={[
          styles.messageRow,

          // وضع الرسائل الصادرة يميناً والواردة يساراً
          isMyMessage ? styles.myRow : styles.otherRow
        ]}
      >


        {/* عرض الصورة الرمزية للرسائل الجماعية الواردة */}
        {isGroup && !isMyMessage && (

          <View
            style={[
              styles.senderAvatar,

              // تحديد لون الصورة الرمزية للمرسل
              { backgroundColor: senderColor }
            ]}
          >

            {/* عرض أول حرف من اسم المرسل */}
            <Text style={styles.avatarText}>

              {senderInitial}

            </Text>

          </View>

        )}


        {/* الحاوية الرئيسية لفقاعة الرسالة */}
        <View
          style={[

            // التنسيقات المشتركة بين جميع الرسائل
            styles.bubble,

            // تحديد شكل الفقاعة حسب المرسل
            isMyMessage
              ? styles.myBubble
              : styles.otherBubble,

            // تحديد عرض الرسائل الجماعية الواردة
            isGroup && !isMyMessage && styles.groupBubble,

            // تغيير لون خلفية الرسالة بشكل ديناميكي
            { backgroundColor: bubbleColor }

          ]}
        >


          {/* عرض اسم المرسل داخل المحادثات الجماعية */}
          {isGroup && !isMyMessage && message.senderName && (

            <Text
              style={[
                styles.senderName,

                // استخدام لون أفتح في الوضع الليلي
                {
                  color: isDarkMode
                    ? '#90CAF9'
                    : senderColor
                }

              ]}
            >

              {message.senderName}

            </Text>

          )}


          {/* عرض محتوى الرسالة */}
          <Text
            style={[

              styles.messageText,

              // تطبيق إعدادات المظهر على نص الرسالة
              {
                // تحديد لون النص
                color: textColor,

                // تحديد حجم الخط الذي اختاره المستخدم
                fontSize: fontSize,

                // تعديل ارتفاع السطر حسب حجم الخط
                lineHeight: fontSize + 6,
              }

            ]}
          >

            {message.text}

          </Text>


          {/* حاوية توقيت الرسالة وعلامات القراءة */}
          <View style={styles.messageFooter}>

            {/* عرض توقيت إرسال الرسالة */}
            <Text
              style={[
                styles.time,

                // تغيير لون التوقيت حسب المظهر
                { color: timeColor }
              ]}
            >

              {message.time}

            </Text>


            {/* إظهار علامات القراءة للرسائل الصادرة فقط */}
            {isMyMessage && (

              <Ionicons

                // اختيار الأيقونة حسب حالة القراءة
                name={
                  message.read
                    ? 'checkmark-done'
                    : 'checkmark'
                }

                // تحديد حجم الأيقونة
                size={17}

                // تغيير لون الأيقونة حسب المظهر
                color={theme.readIcon}

                // إضافة مسافة بين التوقيت والأيقونة
                style={styles.readIcon}

              />

            )}

          </View>

        </View>

      </View>

    </View>

  );

}


// التنسيقات الثابتة الخاصة بفقاعات الرسائل
const styles = StyleSheet.create({

  // تنسيق صف الرسالة
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 10,
    marginVertical: 3,
  },

  // وضع الرسائل الصادرة في الجهة اليمنى
  myRow: {
    justifyContent: 'flex-end',
  },

  // وضع الرسائل الواردة في الجهة اليسرى
  otherRow: {
    justifyContent: 'flex-start',
  },

  // التنسيقات المشتركة لفقاعات الرسائل
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 5,
    borderRadius: 15,
    elevation: 1,
  },

  // تحديد شكل الرسائل الصادرة
  myBubble: {
    borderBottomRightRadius: 4,
  },

  // تحديد شكل الرسائل الواردة
  otherBubble: {
    borderBottomLeftRadius: 4,
  },

  // تقليل عرض الرسائل الجماعية الواردة
  groupBubble: {
    maxWidth: '75%',
  },

  // تصميم الصورة الرمزية لعضو المجموعة
  senderAvatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 7,
  },

  // تنسيق الحرف داخل الصورة الرمزية
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // تنسيق اسم المرسل
  senderName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  // تنسيق نص الرسالة
  messageText: {
    fontWeight: '400',
  },

  // ترتيب التوقيت وعلامات القراءة أفقياً
  messageFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 3,
  },

  // تحديد حجم خط التوقيت
  time: {
    fontSize: 11,
  },

  // إضافة مسافة قبل علامة القراءة
  readIcon: {
    marginLeft: 4,
  },

  // تصميم فاصل التاريخ
  dateContainer: {
    alignSelf: 'center',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
    marginVertical: 12,
  },

  // تنسيق نص التاريخ
  dateText: {
    fontSize: 13,
    fontWeight: '500',
  },

});