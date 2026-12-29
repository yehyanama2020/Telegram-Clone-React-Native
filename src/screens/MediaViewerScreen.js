// استيراد React و useState لإدارة بيانات الشاشة
import React, { useState } from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Pressable,
  StyleSheet,
} from 'react-native';

// استيراد مكونات المناطق الآمنة
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد بيانات الصور المشتركة
import { media } from '../data/sharedMedia';

// استيراد إعدادات المظهر وحجم الخط
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة عرض الصور
export default function MediaViewerScreen({ navigation, route }) {

  // استقبال معرف المحادثة وفهرس الصورة المختارة
  const { chatId, imageIndex = 0 } = route.params;

  // الحصول على اللون المختار وحجم الخط
  const { theme, fontSize } = useTheme();

  // الحصول على المساحات الآمنة في الهاتف
  const insets = useSafeAreaInsets();


  // استخراج الصور الخاصة بالمحادثة المطلوبة
  const chatMedia = media.filter(
    (item) => item.chatId === chatId
  );


  // التأكد من أن فهرس الصورة داخل حدود المصفوفة
  const initialIndex = Math.max(
    0,
    Math.min(imageIndex, chatMedia.length - 1)
  );


  // تخزين فهرس الصورة المعروضة حالياً
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // التحكم في إظهار وإخفاء معلومات الصورة
  const [showControls, setShowControls] = useState(true);

  // تخزين عرض المساحة المخصصة لعرض الصور
  const [screenWidth, setScreenWidth] = useState(0);


  // الحصول على بيانات الصورة الحالية
  const currentImage = chatMedia[currentIndex];


  // إظهار وإخفاء عناصر التحكم
  const toggleControls = () => {

    setShowControls((previousValue) => !previousValue);

  };


  // تحديد الصورة الحالية بعد انتهاء السحب
  const handleScrollEnd = (event) => {

    // الحصول على المسافة التي تم تمريرها أفقياً
    const offsetX = event.nativeEvent.contentOffset.x;

    // الحصول على عرض الصفحة الحالية
    const pageWidth = event.nativeEvent.layoutMeasurement.width;

    // منع القسمة على صفر
    if (pageWidth === 0) {
      return;
    }

    // حساب فهرس الصورة الحالية
    const index = Math.round(offsetX / pageWidth);

    // التأكد من صحة الفهرس قبل تحديثه
    if (index >= 0 && index < chatMedia.length) {

      setCurrentIndex(index);

    }

  };


  // تصميم الصورة الواحدة داخل المعرض
  const renderImage = ({ item }) => {

    return (

      // الضغط على الصورة لإخفاء وإظهار المعلومات
      <Pressable

        style={[
          styles.imageContainer,
          { width: screenWidth },
        ]}

        onPress={toggleControls}

        accessibilityRole="button"

        accessibilityLabel="Show or hide image information"

      >

        {/* عرض الصورة كاملة دون قص أي جزء منها */}
        <Image
          source={item.image}
          style={styles.image}
          resizeMode="contain"
        />

      </Pressable>

    );

  };


  // التعامل مع حالة عدم وجود صور
  if (!currentImage) {

    return (

      <SafeAreaView style={styles.emptyContainer}>

        <StatusBar style="light" />

        {/* أيقونة عدم وجود صور */}
        <Ionicons
          name="images-outline"
          size={85}
          color="#B0BEC5"
        />

        {/* عرض رسالة للمستخدم */}
        <Text style={styles.emptyText}>
          No images available
        </Text>

        {/* العودة إلى الشاشة السابقة */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >

          <Text
            style={[
              styles.backLink,
              { color: theme.accent },
            ]}
          >
            Go Back
          </Text>

        </TouchableOpacity>

      </SafeAreaView>

    );

  }


  // بداية تصميم واجهة عرض الصور
  return (

    <View

      style={styles.container}

      // الحصول على العرض الفعلي للشاشة
      onLayout={(event) => {

        setScreenWidth(
          event.nativeEvent.layout.width
        );

      }}

    >

      {/* التحكم في ظهور شريط الحالة */}
      <StatusBar
        style="light"
        hidden={!showControls}
      />


      {/* عرض الصور بعد معرفة عرض الشاشة */}
      {screenWidth > 0 && (

        <FlatList

          // إعادة ضبط القائمة عند تغير عرض الشاشة
          key={screenWidth}

          // تحديد مصدر الصور
          data={chatMedia}

          // تحديد معرف فريد لكل صورة
          keyExtractor={(item) => String(item.id)}

          // استدعاء دالة تصميم الصورة
          renderItem={renderImage}

          // عرض الصور بشكل أفقي
          horizontal={true}

          // الانتقال بصورة كاملة عند كل عملية سحب
          pagingEnabled={true}

          // إخفاء مؤشر التمرير الأفقي
          showsHorizontalScrollIndicator={false}

          // فتح الصورة المختارة من معرض الوسائط
          initialScrollIndex={currentIndex}

          // تحديد أبعاد وموقع كل عنصر داخل القائمة
          getItemLayout={(data, index) => ({

            // عرض العنصر الواحد
            length: screenWidth,

            // المسافة بين العنصر وبداية القائمة
            offset: screenWidth * index,

            // فهرس العنصر
            index: index,

          })}

          // تحديث معلومات الصورة بعد انتهاء السحب
          onMomentumScrollEnd={handleScrollEnd}

          style={styles.imageList}

        />

      )}


      {/* إظهار الشريط العلوي عند تفعيل عناصر التحكم */}
      {showControls && (

        <View
          style={[
            styles.header,
            {
              // مراعاة المساحة الآمنة أعلى الشاشة
              paddingTop: insets.top + 8,
              paddingLeft: insets.left + 10,
              paddingRight: insets.right + 10,
            },
          ]}
        >

          {/* زر الرجوع إلى معرض الصور */}
          <TouchableOpacity

            style={styles.backButton}

            onPress={() => navigation.goBack()}

            accessibilityRole="button"

            accessibilityLabel="Go back"

          >

            <Ionicons
              name="arrow-back"
              size={27}
              color="#FFFFFF"
            />

          </TouchableOpacity>


          {/* عرض اسم المرسل وتاريخ الصورة */}
          <View style={styles.senderInfo}>

            {/* اسم مرسل الصورة */}
            <Text
              style={styles.senderName}
              numberOfLines={1}
            >
              {currentImage.sender}
            </Text>

            {/* تاريخ إرسال الصورة */}
            <Text style={styles.date}>
              {currentImage.date}
            </Text>

          </View>


          {/* عرض رقم الصورة الحالية وإجمالي الصور */}
          <View
            style={[
              styles.counterContainer,
              {
                // تطبيق اللون الرئيسي المختار
                backgroundColor: theme.accent,
              },
            ]}
          >

            <Text style={styles.counter}>
              {currentIndex + 1} / {chatMedia.length}
            </Text>

          </View>

        </View>

      )}


      {/* إظهار وصف الصورة إذا كان موجوداً */}
      {showControls && !!currentImage.caption && (

        <View
          style={[
            styles.captionContainer,
            {
              // منع تداخل الوصف مع أزرار الهاتف
              paddingBottom: insets.bottom + 20,
              paddingLeft: insets.left + 20,
              paddingRight: insets.right + 20,
            },
          ]}
        >

          {/* عرض وصف الصورة بحجم الخط المختار */}
          <Text
            style={[
              styles.caption,
              {
                fontSize: fontSize,
                lineHeight: fontSize + 8,
              },
            ]}
          >
            {currentImage.caption}
          </Text>

        </View>

      )}

    </View>

  );

}


// تنسيقات شاشة عرض الصور
const styles = StyleSheet.create({

  // خلفية سوداء ثابتة لعرض الصور بوضوح
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },

  // جعل قائمة الصور تملأ الشاشة
  imageList: {
    flex: 1,
  },

  // توسيط الصورة داخل المساحة المخصصة لها
  imageContainer: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },

  // جعل الصورة تستغل كامل مساحة الحاوية
  image: {
    width: '100%',
    height: '100%',
  },

  // تصميم الشريط العلوي فوق الصورة
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.65)',
    paddingBottom: 12,
  },

  // تنسيق زر الرجوع
  backButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // حاوية اسم المرسل والتاريخ
  senderInfo: {
    flex: 1,
    marginLeft: 10,
  },

  // اسم المرسل
  senderName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // تاريخ إرسال الصورة
  date: {
    color: '#DDDDDD',
    fontSize: 13,
    marginTop: 4,
  },

  // حاوية عداد الصور
  counterContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    marginRight: 8,
    marginLeft: 8,
  },

  // تنسيق عداد الصور
  counter: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  // تثبيت وصف الصورة أسفل الشاشة
  captionContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.65)',
    paddingTop: 20,
  },

  // تنسيق وصف الصورة
  caption: {
    color: '#FFFFFF',
  },

  // الشاشة عند عدم وجود صور
  emptyContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // رسالة عدم وجود صور
  emptyText: {
    color: '#FFFFFF',
    fontSize: 18,
    marginTop: 15,
  },

  // رابط العودة
  backLink: {
    fontSize: 16,
    marginTop: 15,
  },

});