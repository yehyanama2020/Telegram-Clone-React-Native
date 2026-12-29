// استيراد React و useState للتحكم في التبويب المختار
import React, { useState } from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد بيانات الصور والملفات والروابط
import { media, files, links } from '../data/sharedMedia';

// استيراد البيانات المشتركة للمحادثات
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر وحجم الخط
import { useTheme } from '../context/ThemeContext';


// مصفوفة تحتوي على أسماء التبويبات
const tabs = ['Media', 'Files', 'Links'];


// تحديد لون أيقونة الملف حسب نوعه
const getFileColor = (type) => {

  switch (type.toLowerCase()) {

    // ملفات PDF
    case 'pdf':
      return '#E53935';

    // ملفات Word
    case 'docx':
      return '#1E88E5';

    // ملفات Excel
    case 'xlsx':
      return '#43A047';

    // ملفات PowerPoint
    case 'pptx':
      return '#FB8C00';

    // الملفات المضغوطة
    case 'zip':
      return '#8E24AA';

    // الأنواع الأخرى
    default:
      return '#78909C';

  }

};


// إنشاء شاشة الوسائط المشتركة
export default function SharedMediaScreen({ navigation, route }) {

  // استقبال معرف المحادثة
  const { chatId } = route.params;

  // الحصول على إعدادات المظهر
  const { theme, fontSize } = useTheme();

  // الحصول على قائمة المحادثات
  const { chats } = useChat();

  // استخراج بيانات المحادثة الحالية
  const chat = chats.find(
    (item) => item.id === chatId
  );

  // تحديد التبويب الافتراضي
  const [activeTab, setActiveTab] = useState('Media');


  // استخراج الصور الخاصة بالمحادثة الحالية
  const chatMedia = media.filter(
    (item) => item.chatId === chatId
  );

  // استخراج الملفات الخاصة بالمحادثة الحالية
  const chatFiles = files.filter(
    (item) => item.chatId === chatId
  );

  // استخراج الروابط الخاصة بالمحادثة الحالية
  const chatLinks = links.filter(
    (item) => item.chatId === chatId
  );


  // فتح الصورة بالحجم الكامل
  const openImage = (index) => {

    navigation.navigate('MediaViewer', {

      // معرف المحادثة
      chatId: chatId,

      // فهرس الصورة المختارة
      imageIndex: index,

    });

  };


  // فتح الرابط باستخدام متصفح الهاتف
  const openLink = async (url) => {

    try {

      // محاولة فتح الرابط الخارجي
      await Linking.openURL(url);

    } catch (error) {

      // عرض رسالة عند فشل فتح الرابط
      Alert.alert(
        'Error',
        'Unable to open this link.'
      );

    }

  };


  // تصميم صورة واحدة داخل شبكة الصور
  const renderMedia = ({ item, index }) => {

    return (

      <TouchableOpacity

        style={[
          styles.imageContainer,
          { backgroundColor: theme.background },
        ]}

        activeOpacity={0.8}

        onPress={() => openImage(index)}

        accessibilityRole="button"

        accessibilityLabel={`Open image ${index + 1}`}

      >

        {/* عرض الصورة المحلية */}
        <Image
          source={item.image}
          style={[
            styles.image,
            {
              backgroundColor: theme.secondaryBackground,
            },
          ]}
          resizeMode="cover"
        />

      </TouchableOpacity>

    );

  };


  // تصميم ملف واحد داخل قائمة الملفات
  const renderFile = ({ item }) => {

    return (

      <View
        style={[
          styles.fileContainer,
          {
            backgroundColor: theme.background,
            borderBottomColor: theme.border,
          },
        ]}
      >

        {/* أيقونة الملف حسب نوعه */}
        <View
          style={[
            styles.fileIcon,
            { backgroundColor: getFileColor(item.type) },
          ]}
        >

          <Ionicons
            name="document-text"
            size={27}
            color="#FFFFFF"
          />

        </View>


        {/* حاوية معلومات الملف */}
        <View style={styles.fileInfo}>

          {/* عرض اسم الملف */}
          <Text
            style={[
              styles.fileName,
              {
                color: theme.text,
                fontSize: fontSize,
              },
            ]}
            numberOfLines={1}
          >
            {item.name}
          </Text>


          {/* عرض حجم الملف وتاريخه */}
          <Text
            style={[
              styles.fileDetails,
              { color: theme.secondaryText },
            ]}
          >
            {item.size} • {item.date}
          </Text>

        </View>


        {/* عرض امتداد الملف بأحرف كبيرة */}
        <Text
          style={[
            styles.fileType,
            { color: theme.secondaryText },
          ]}
        >
          {item.type.toUpperCase()}
        </Text>

      </View>

    );

  };


  // تصميم رابط واحد داخل قائمة الروابط
  const renderLink = ({ item }) => {

    return (

      <TouchableOpacity

        style={[
          styles.linkContainer,
          {
            backgroundColor: theme.background,
            borderBottomColor: theme.border,
          },
        ]}

        activeOpacity={0.7}

        onPress={() => openLink(item.url)}

        accessibilityRole="link"

      >

        {/* إنشاء صورة رمزية للرابط */}
        <View
          style={[
            styles.linkIcon,
            { backgroundColor: item.color },
          ]}
        >

          {/* عرض أول حرف من اسم الموقع */}
          <Text style={styles.linkIconText}>
            {item.title.charAt(0)}
          </Text>

        </View>


        {/* حاوية معلومات الرابط */}
        <View style={styles.linkInfo}>

          {/* عنوان الموقع */}
          <Text
            style={[
              styles.linkTitle,
              {
                color: theme.text,
                fontSize: fontSize + 1,
              },
            ]}
          >
            {item.title}
          </Text>


          {/* وصف الموقع حسب حجم الخط المختار */}
          <Text
            style={[
              styles.linkDescription,
              {
                color: theme.secondaryText,
                fontSize: fontSize,
                lineHeight: fontSize + 6,
              },
            ]}
            numberOfLines={2}
          >
            {item.description}
          </Text>


          {/* عنوان الرابط الإلكتروني */}
          <Text
            style={[
              styles.linkURL,
              { color: theme.accent },
            ]}
            numberOfLines={1}
          >
            {item.url}
          </Text>


          {/* تاريخ مشاركة الرابط */}
          <Text
            style={[
              styles.linkDate,
              { color: theme.secondaryText },
            ]}
          >
            {item.date}
          </Text>

        </View>

      </TouchableOpacity>

    );

  };


  // عرض رسالة عند عدم وجود بيانات
  const renderEmpty = () => {

    return (

      <View style={styles.emptyContainer}>

        {/* تغيير الأيقونة حسب التبويب المختار */}
        <Ionicons
          name={
            activeTab === 'Media'
              ? 'images-outline'
              : activeTab === 'Files'
              ? 'document-outline'
              : 'link-outline'
          }
          size={85}
          color={theme.secondaryText}
        />


        {/* تغيير النص حسب التبويب المختار */}
        <Text
          style={[
            styles.emptyText,
            { color: theme.secondaryText },
          ]}
        >
          No shared {activeTab.toLowerCase()} yet
        </Text>

      </View>

    );

  };


  // تحديد البيانات المناسبة للتبويب الحالي
  const activeData =
    activeTab === 'Media'
      ? chatMedia
      : activeTab === 'Files'
      ? chatFiles
      : chatLinks;


  // تحديد دالة التصميم المناسبة للتبويب الحالي
  const activeRenderer =
    activeTab === 'Media'
      ? renderMedia
      : activeTab === 'Files'
      ? renderFile
      : renderLink;


  // بداية تصميم واجهة الشاشة
  return (

    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >

      {/* تحديد لون أيقونات شريط الحالة */}
      <StatusBar style="light" />


      {/* المنطقة العلوية باللون الرئيسي المختار */}
      <SafeAreaView
        edges={['top', 'left', 'right']}
        style={{ backgroundColor: theme.accent }}
      >

        {/* الشريط العلوي */}
        <View
          style={[
            styles.header,
            { backgroundColor: theme.accent },
          ]}
        >

          {/* زر الرجوع */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >

            <Ionicons
              name="arrow-back"
              size={26}
              color="#FFFFFF"
            />

          </TouchableOpacity>


          {/* عنوان الشاشة واسم المحادثة */}
          <View style={styles.headerInfo}>

            <Text style={styles.headerTitle}>
              Shared Media
            </Text>

            <Text
              style={styles.headerSubtitle}
              numberOfLines={1}
            >
              {chat?.name}
            </Text>

          </View>

        </View>

      </SafeAreaView>


      {/* حماية المحتوى من أزرار النظام */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={[
          styles.body,
          { backgroundColor: theme.background },
        ]}
      >

        {/* شريط التبويبات الثلاثة */}
        <View
          style={[
            styles.tabsContainer,
            {
              backgroundColor: theme.card,
              borderBottomColor: theme.border,
            },
          ]}
        >

          {/* إنشاء التبويبات باستخدام map */}
          {tabs.map((tab) => {

            // التحقق من التبويب المختار حالياً
            const isActive = activeTab === tab;

            return (

              <TouchableOpacity

                key={tab}

                style={[
                  styles.tab,
                  {
                    // إظهار خط أسفل التبويب المختار
                    borderBottomColor: isActive
                      ? theme.accent
                      : 'transparent',
                  },
                ]}

                // تغيير التبويب عند الضغط عليه
                onPress={() => setActiveTab(tab)}

                activeOpacity={0.7}

                accessibilityRole="tab"

                accessibilityState={{ selected: isActive }}

              >

                {/* تغيير لون وسمك عنوان التبويب */}
                <Text
                  style={[
                    styles.tabText,
                    {
                      color: isActive
                        ? theme.accent
                        : theme.secondaryText,

                      fontWeight: isActive
                        ? 'bold'
                        : '500',
                    },
                  ]}
                >
                  {tab}
                </Text>

              </TouchableOpacity>

            );

          })}

        </View>


        {/* استخدام قائمة واحدة لجميع التبويبات */}
        <FlatList

          // إعادة إنشاء القائمة عند تغيير التبويب
          // لمنع مشكلة تغير عدد الأعمدة
          key={activeTab}

          // تحديد البيانات حسب التبويب
          data={activeData}

          // تحديد معرف فريد لكل عنصر
          keyExtractor={(item) => String(item.id)}

          // عرض ثلاث صور في الصف وعمود واحد للملفات والروابط
          numColumns={activeTab === 'Media' ? 3 : 1}

          // استدعاء دالة التصميم المناسبة
          renderItem={activeRenderer}

          // تحديث القائمة عند تغيير المظهر
          extraData={theme}

          showsVerticalScrollIndicator={false}

          contentContainerStyle={styles.listContent}

          // عرض رسالة عند عدم وجود بيانات
          ListEmptyComponent={renderEmpty}

        />

      </SafeAreaView>

    </View>

  );

}


// تنسيقات شاشة الوسائط المشتركة
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // الشريط العلوي
  header: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  // زر الرجوع
  backButton: {
    width: 45,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // حاوية عنوان الشاشة
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },

  // عنوان الشاشة
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // اسم المحادثة
  headerSubtitle: {
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: 3,
  },

  // ترتيب التبويبات أفقياً
  tabsContainer: {
    flexDirection: 'row',
    elevation: 3,
    borderBottomWidth: 0.5,
  },

  // تصميم كل تبويب
  tab: {
    flex: 1,
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 3,
  },

  // أسماء التبويبات
  tabText: {
    fontSize: 16,
  },

  // حاوية المحتوى
  body: {
    flex: 1,
  },

  // جعل المحتوى يملأ المساحة المتاحة
  listContent: {
    flexGrow: 1,
  },

  // تخصيص ثلث عرض الشاشة لكل صورة
  imageContainer: {
    width: '33.3333%',
    aspectRatio: 1,
    padding: 1,
  },

  // جعل الصورة تملأ الحاوية
  image: {
    width: '100%',
    height: '100%',
  },

  // صف الملف
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderBottomWidth: 0.5,
  },

  // تصميم أيقونة الملف
  fileIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  // حاوية معلومات الملف
  fileInfo: {
    flex: 1,
    marginRight: 8,
  },

  // اسم الملف
  fileName: {
    fontWeight: '500',
  },

  // حجم الملف والتاريخ
  fileDetails: {
    fontSize: 13,
    marginTop: 5,
  },

  // امتداد الملف
  fileType: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  // صف الرابط
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 0.5,
  },

  // الصورة الرمزية للرابط
  linkIcon: {
    width: 50,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  // أول حرف من اسم الموقع
  linkIconText: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // حاوية معلومات الرابط
  linkInfo: {
    flex: 1,
  },

  // عنوان الموقع
  linkTitle: {
    fontWeight: 'bold',
  },

  // وصف الموقع
  linkDescription: {
    marginTop: 4,
  },

  // الرابط الإلكتروني
  linkURL: {
    fontSize: 14,
    marginTop: 4,
  },

  // تاريخ مشاركة الرابط
  linkDate: {
    fontSize: 12,
    marginTop: 5,
  },

  // توسيط المحتوى عند عدم وجود بيانات
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // رسالة عدم وجود بيانات
  emptyText: {
    fontSize: 17,
    marginTop: 15,
  },

});