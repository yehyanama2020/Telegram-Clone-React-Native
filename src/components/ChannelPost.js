// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد البيانات المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر وحجم الخط
import { useTheme } from '../context/ThemeContext';


// مصفوفة تحتوي على أنواع التفاعلات المتاحة
const reactionTypes = [

  {
    type: 'like',
    emoji: '👍',
  },

  {
    type: 'love',
    emoji: '❤️',
  },

  {
    type: 'fire',
    emoji: '🔥',
  },

];


// دالة تنسيق عدد المشاهدات
const formatViews = (views = 0) => {

  // عرض عدد المشاهدات بالملايين
  if (views >= 1000000) {

    return (views / 1000000).toFixed(1) + 'M';

  }

  // عرض عدد المشاهدات بالآلاف
  if (views >= 1000) {

    return (views / 1000).toFixed(1) + 'K';

  }

  // عرض العدد كما هو إذا كان أقل من ألف
  return String(views);

};


// إنشاء مكون قابل لإعادة الاستخدام لعرض منشور واحد
export default function ChannelPost({ post, channelName }) {

  // الحصول على دالة التحكم بالتفاعلات
  const { toggleReaction } = useChat();

  // الحصول على إعدادات المظهر وحجم الخط
  const { theme, fontSize } = useTheme();


  // دالة التعامل مع الضغط على أحد التفاعلات
  const handleReaction = (reactionType) => {

    // إرسال معرف المنشور ونوع التفاعل
    toggleReaction(post.id, reactionType);

  };


  // بداية تصميم المنشور
  return (

    // الحاوية الخارجية للمنشور
    <View style={styles.container}>

      {/* بطاقة المنشور حسب المظهر الحالي */}
      <View
        style={[
          styles.postCard,
          { backgroundColor: theme.incomingBubble },
        ]}
      >

        {/* عرض اسم القناة باللون المختار */}
        <Text
          style={[
            styles.channelName,
            { color: theme.accent },
          ]}
        >
          {channelName}
        </Text>


        {/* عرض الصورة إذا كان المنشور مصوراً */}
        {post.postType === 'image' && !!post.image && (

          <Image

            // تحديد مصدر الصورة المحلية
            source={post.image}

            // تحديد خلفية الصورة حسب المظهر
            style={[
              styles.postImage,
              {
                backgroundColor: theme.secondaryBackground,
              },
            ]}

            resizeMode="cover"

          />

        )}


        {/* حاوية محتويات المنشور */}
        <View style={styles.postContent}>

          {/* عرض عنوان المنشور إذا كان موجوداً */}
          {!!post.title && (

            <Text
              style={[
                styles.postTitle,
                {
                  // تغيير لون العنوان
                  color: theme.incomingText,

                  // جعل العنوان أكبر قليلاً من النص
                  fontSize: fontSize + 1,

                  // تحديد المسافة بين الأسطر
                  lineHeight: fontSize + 8,
                },
              ]}
            >
              {post.title}
            </Text>

          )}


          {/* النص الرئيسي للمنشور */}
          {!!post.text && (

            <Text
              style={[
                styles.postText,
                {
                  // تغيير لون النص حسب الوضع الحالي
                  color: theme.incomingText,

                  // تطبيق حجم الخط المختار من الإعدادات
                  fontSize: fontSize,

                  // تعديل المسافة بين الأسطر تلقائياً
                  lineHeight: fontSize + 7,
                },
              ]}
            >
              {post.text}
            </Text>

          )}


          {/* حاوية أزرار التفاعلات */}
          <View style={styles.reactionsContainer}>

            {/* إنشاء أزرار التفاعلات باستخدام map */}
            {reactionTypes.map((reaction) => {

              // التحقق من اختيار المستخدم لهذا التفاعل
              const isSelected =
                post.userReaction === reaction.type;

              // استخراج عدد التفاعلات
              const reactionCount =
                post.reactions?.[reaction.type] ?? 0;

              return (

                <TouchableOpacity

                  // تحديد مفتاح فريد لكل تفاعل
                  key={reaction.type}

                  // تغيير خلفية التفاعل حسب حالة الاختيار
                  style={[
                    styles.reactionButton,
                    {
                      backgroundColor: isSelected
                        ? theme.accent
                        : theme.secondaryBackground,
                    },
                  ]}

                  // تنفيذ التفاعل عند الضغط
                  onPress={() =>
                    handleReaction(reaction.type)
                  }

                  activeOpacity={0.7}

                  // دعم قارئ الشاشة
                  accessibilityRole="button"

                  accessibilityLabel={
                    `${reaction.type} ${reactionCount}`
                  }

                  accessibilityState={{
                    selected: isSelected,
                  }}

                >

                  {/* عرض الرمز التعبيري */}
                  <Text style={styles.reactionEmoji}>
                    {reaction.emoji}
                  </Text>


                  {/* عرض عدد التفاعلات */}
                  <Text
                    style={[
                      styles.reactionCount,
                      {
                        // تغيير لون العدد عند اختيار التفاعل
                        color: isSelected
                          ? '#FFFFFF'
                          : theme.text,
                      },
                    ]}
                  >
                    {reactionCount}
                  </Text>

                </TouchableOpacity>

              );

            })}

          </View>


          {/* الجزء السفلي للمشاهدات والتوقيت */}
          <View style={styles.postFooter}>

            {/* أيقونة عدد المشاهدات */}
            <Ionicons
              name="eye-outline"
              size={17}
              color={theme.incomingTime}
            />


            {/* عرض عدد المشاهدات بعد تنسيقه */}
            <Text
              style={[
                styles.viewsText,
                { color: theme.incomingTime },
              ]}
            >
              {formatViews(post.views)}
            </Text>


            {/* عرض توقيت نشر المنشور */}
            <Text
              style={[
                styles.timeText,
                { color: theme.incomingTime },
              ]}
            >
              {post.time}
            </Text>

          </View>

        </View>

      </View>

    </View>

  );

}


// تنسيقات منشورات القنوات
const styles = StyleSheet.create({

  // الحاوية الخارجية للمنشور
  container: {
    width: '100%',
    paddingHorizontal: 10,
    marginVertical: 6,
    alignItems: 'flex-start',
  },

  // تصميم بطاقة المنشور
  postCard: {
    width: '92%',
    borderRadius: 15,
    borderBottomLeftRadius: 4,
    overflow: 'hidden',
    elevation: 2,
  },

  // تنسيق اسم القناة أعلى المنشور
  channelName: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 9,
  },

  // الصورة المرفقة بالمنشور
  postImage: {
    width: '100%',
    aspectRatio: 4 / 3,
  },

  // حاوية النصوص والتفاعلات
  postContent: {
    paddingHorizontal: 13,
    paddingTop: 8,
    paddingBottom: 9,
  },

  // عنوان المنشور
  postTitle: {
    fontWeight: 'bold',
    marginBottom: 7,
  },

  // النص الرئيسي للمنشور
  postText: {
    fontWeight: '400',
  },

  // ترتيب التفاعلات بشكل أفقي
  reactionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 13,
  },

  // تصميم زر التفاعل
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 7,
    marginBottom: 6,
  },

  // الرمز التعبيري للتفاعل
  reactionEmoji: {
    fontSize: 17,
    marginRight: 5,
  },

  // عدد التفاعلات
  reactionCount: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  // ترتيب المشاهدات والتوقيت أسفل المنشور
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 3,
  },

  // عدد المشاهدات
  viewsText: {
    fontSize: 12,
    marginLeft: 4,
    marginRight: 10,
  },

  // توقيت المنشور
  timeText: {
    fontSize: 12,
  },

});