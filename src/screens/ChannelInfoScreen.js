// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد البيانات المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر
import { useTheme } from '../context/ThemeContext';


// إنشاء شاشة معلومات القناة
export default function ChannelInfoScreen({ navigation, route }) {

  // استقبال معرف القناة
  const { chatId } = route.params;

  // الحصول على الألوان وحجم الخط والوضع الحالي
  const { theme, fontSize, isDarkMode } = useTheme();

  // الحصول على البيانات والدوال المشتركة
  const {
    chats,
    channels,
    toggleMute,
    getChatMessages,
  } = useChat();


  // البحث عن القناة الحالية
  const channel = channels.find(
    (item) => item.id === chatId
  );

  // استخراج المحادثة لمعرفة حالة الإشعارات
  const chat = chats.find(
    (item) => item.id === chatId
  );

  // حساب عدد المنشورات
  const postsCount = getChatMessages(chatId).length;


  // التعامل مع عدم العثور على القناة
  if (!channel || !chat) {

    return (

      <SafeAreaView
        style={[
          styles.errorContainer,
          { backgroundColor: theme.background },
        ]}
      >

        <StatusBar style={isDarkMode ? 'light' : 'dark'} />

        <Text style={{ color: theme.text, fontSize }}>
          Channel not found
        </Text>

        {/* زر الرجوع */}
        <TouchableOpacity onPress={() => navigation.goBack()}>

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


  // تغيير حالة إشعارات القناة
  const handleNotifications = () => {

    toggleMute(chatId);

  };


  // العودة إلى منشورات القناة
  const backToChannel = () => {

    navigation.goBack();

  };


  // إنشاء مصفوفة تحتوي على إحصائيات القناة
  // لتجنب تكرار تصميم الصف نفسه عدة مرات
  const statistics = [

    {
      id: 'subscribers',
      icon: 'people-outline',
      title: 'Subscribers',
      value: channel.subscribers.toLocaleString('en-US'),
    },

    {
      id: 'posts',
      icon: 'document-text-outline',
      title: 'Posts',
      value: postsCount,
    },

    {
      id: 'type',
      icon: channel.isPublic
        ? 'globe-outline'
        : 'lock-closed-outline',
      title: 'Channel Type',
      value: channel.isPublic ? 'Public' : 'Private',
    },

  ];


  // بداية تصميم شاشة معلومات القناة
  return (

    <View
      style={[
        styles.container,
        { backgroundColor: theme.secondaryBackground },
      ]}
    >

      {/* تحديد لون أيقونات شريط الحالة */}
      <StatusBar style="light" />


      {/* المنطقة العلوية باللون المختار */}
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

          {/* زر العودة إلى القناة */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={backToChannel}
          >

            <Ionicons
              name="arrow-back"
              size={27}
              color="#FFFFFF"
            />

          </TouchableOpacity>

          {/* عنوان الشاشة */}
          <Text style={styles.headerTitle}>
            Channel Info
          </Text>

        </View>

      </SafeAreaView>


      {/* حماية المحتوى من أزرار النظام */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={styles.container}
      >

        {/* السماح بتمرير محتويات الشاشة */}
        <ScrollView
          style={[
            styles.scrollView,
            {
              backgroundColor: theme.secondaryBackground,
            },
          ]}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* الجزء العلوي الخاص ببيانات القناة */}
          <View
            style={[
              styles.profileSection,
              { backgroundColor: theme.accent },
            ]}
          >

            {/* عرض صورة القناة أو الأحرف الأولى */}
            {channel.image ? (

              <Image
                source={channel.image}
                style={styles.channelImage}
                resizeMode="cover"
              />

            ) : (

              <View
                style={[
                  styles.channelImage,
                  styles.defaultAvatar,
                  { backgroundColor: channel.color },
                ]}
              >

                <Text style={styles.avatarText}>
                  {channel.avatar}
                </Text>

              </View>

            )}


            {/* حاوية اسم القناة وعدد المشتركين */}
            <View style={styles.channelInfo}>

              <Text style={styles.channelName}>
                {channel.name}
              </Text>

              <Text style={styles.subscribers}>
                {channel.subscribers.toLocaleString('en-US')}
                {' '}subscribers
              </Text>

            </View>

          </View>


          {/* قسم معلومات القناة */}
          <View
            style={[
              styles.infoSection,
              { backgroundColor: theme.card },
            ]}
          >

            {/* زر العودة العائم */}
            <TouchableOpacity
              style={[
                styles.floatingButton,
                { backgroundColor: theme.accent },
              ]}
              onPress={backToChannel}
              activeOpacity={0.8}
            >

              <Ionicons
                name="megaphone"
                size={26}
                color="#FFFFFF"
              />

            </TouchableOpacity>


            {/* عنوان قسم المعلومات */}
            <Text
              style={[
                styles.sectionTitle,
                { color: theme.accent },
              ]}
            >
              Info
            </Text>


            {/* وصف القناة حسب حجم الخط المختار */}
            <Text
              style={[
                styles.description,
                {
                  color: theme.text,
                  fontSize: fontSize,
                  lineHeight: fontSize + 8,
                },
              ]}
            >
              {channel.description}
            </Text>


            {/* توضيح نوع المعلومة */}
            <Text
              style={[
                styles.infoLabel,
                { color: theme.secondaryText },
              ]}
            >
              Description
            </Text>


            {/* الخط الفاصل */}
            <View
              style={[
                styles.divider,
                { backgroundColor: theme.border },
              ]}
            />


            {/* عرض الرابط إذا كانت القناة عامة */}
            {channel.isPublic && !!channel.link && (

              <View style={styles.linkContainer}>

                <Ionicons
                  name="link-outline"
                  size={25}
                  color={theme.secondaryText}
                />

                {/* عرض الرابط مع إمكانية نسخه */}
                <View style={styles.linkInfo}>

                  <Text
                    style={[
                      styles.linkText,
                      {
                        color: theme.accent,
                        fontSize: fontSize,
                      },
                    ]}
                    selectable={true}
                  >
                    {channel.link}
                  </Text>

                  <Text
                    style={[
                      styles.infoLabel,
                      { color: theme.secondaryText },
                    ]}
                  >
                    Public Link
                  </Text>

                </View>

              </View>

            )}


            {/* عرض اسم المستخدم الخاص بالقناة */}
            {!!channel.username && (

              <View style={styles.usernameContainer}>

                <Ionicons
                  name="at-outline"
                  size={25}
                  color={theme.secondaryText}
                />

                <View style={styles.linkInfo}>

                  {/* إضافة علامة @ قبل اسم المستخدم */}
                  <Text
                    style={[
                      styles.linkText,
                      {
                        color: theme.accent,
                        fontSize: fontSize,
                      },
                    ]}
                    selectable={true}
                  >
                    @{channel.username}
                  </Text>

                  <Text
                    style={[
                      styles.infoLabel,
                      { color: theme.secondaryText },
                    ]}
                  >
                    Username
                  </Text>

                </View>

              </View>

            )}

          </View>


          {/* فاصل بين الأقسام */}
          <View style={styles.separator} />


          {/* قسم التحكم في الإشعارات */}
          <View
            style={[
              styles.notificationSection,
              { backgroundColor: theme.card },
            ]}
          >

            {/* تغيير الأيقونة حسب حالة الإشعارات */}
            <Ionicons
              name={
                chat.muted
                  ? 'notifications-off-outline'
                  : 'notifications-outline'
              }
              size={25}
              color={theme.secondaryText}
            />


            {/* عنوان الإشعارات وحالتها */}
            <View style={styles.notificationInfo}>

              <Text
                style={[
                  styles.infoTitle,
                  { color: theme.text },
                ]}
              >
                Notifications
              </Text>

              <Text
                style={[
                  styles.infoLabel,
                  { color: theme.secondaryText },
                ]}
              >
                {chat.muted ? 'Off' : 'On'}
              </Text>

            </View>


            {/* مفتاح تشغيل وإيقاف الإشعارات */}
            <Switch

              // تحديد حالة المفتاح الحالية
              value={!chat.muted}

              // تغيير حالة الإشعارات
              onValueChange={handleNotifications}

              // تغيير لون مسار المفتاح حسب المظهر
              trackColor={{
                false: isDarkMode ? '#52616F' : '#CCCCCC',
                true: theme.accent + '80',
              }}

              // تغيير لون الدائرة المتحركة
              thumbColor={
                chat.muted
                  ? (isDarkMode ? '#B0BEC5' : '#EEEEEE')
                  : theme.accent
              }

            />

          </View>


          {/* فاصل بين الأقسام */}
          <View style={styles.separator} />


          {/* قسم إحصائيات القناة */}
          <View
            style={[
              styles.statisticsSection,
              { backgroundColor: theme.card },
            ]}
          >

            {/* عنوان قسم الإحصائيات */}
            <Text
              style={[
                styles.sectionTitle,
                { color: theme.accent },
              ]}
            >
              Channel Statistics
            </Text>


            {/* إنشاء صفوف الإحصائيات باستخدام map */}
            {statistics.map((item) => (

              <View
                key={item.id}
                style={styles.statisticsRow}
              >

                {/* أيقونة الإحصائية */}
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={theme.secondaryText}
                />

                {/* عنوان الإحصائية */}
                <Text
                  style={[
                    styles.statisticsTitle,
                    { color: theme.text },
                  ]}
                >
                  {item.title}
                </Text>

                {/* قيمة الإحصائية */}
                <Text
                  style={[
                    styles.statisticsValue,
                    { color: theme.accent },
                  ]}
                >
                  {item.value}
                </Text>

              </View>

            ))}

          </View>


          {/* فاصل بين الأقسام */}
          <View style={styles.separator} />


          {/* زر العودة إلى منشورات القناة */}
          <TouchableOpacity
            style={[
              styles.viewChannelButton,
              { backgroundColor: theme.card },
            ]}
            onPress={backToChannel}
            activeOpacity={0.7}
          >

            <Ionicons
              name="megaphone-outline"
              size={24}
              color={theme.accent}
            />

            <Text
              style={[
                styles.viewChannelText,
                { color: theme.accent },
              ]}
            >
              View Channel
            </Text>

          </TouchableOpacity>

        </ScrollView>

      </SafeAreaView>

    </View>

  );

}


// تنسيقات شاشة معلومات القناة
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // الشريط العلوي
  header: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  // زر الرجوع
  backButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // عنوان الشاشة
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 12,
  },

  // حاوية التمرير
  scrollView: {
    flex: 1,
  },

  // مساحة أسفل الشاشة
  scrollContent: {
    paddingBottom: 20,
  },

  // الجزء العلوي لمعلومات القناة
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 35,
  },

  // صورة القناة الدائرية
  channelImage: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    marginRight: 18,
  },

  // توسيط الأحرف عند عدم وجود صورة
  defaultAvatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // الأحرف الأولى من اسم القناة
  avatarText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // حاوية معلومات القناة
  channelInfo: {
    flex: 1,
  },

  // اسم القناة
  channelName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 7,
  },

  // عدد المشتركين
  subscribers: {
    fontSize: 15,
    color: '#FFFFFF',
  },

  // قسم معلومات القناة
  infoSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 20,
    position: 'relative',
  },

  // زر العودة العائم
  floatingButton: {
    position: 'absolute',
    top: -28,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    zIndex: 1,
  },

  // عناوين الأقسام
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  // وصف القناة
  description: {
    marginTop: 15,
  },

  // النصوص التوضيحية
  infoLabel: {
    fontSize: 14,
    marginTop: 5,
  },

  // الخط الفاصل بين المعلومات
  divider: {
    height: 0.5,
    marginVertical: 18,
  },

  // حاوية الرابط العام
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  // حاوية اسم المستخدم
  usernameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // معلومات الرابط واسم المستخدم
  linkInfo: {
    flex: 1,
    marginLeft: 18,
  },

  // تنسيق الرابط
  linkText: {
    fontWeight: '400',
  },

  // المسافة الفاصلة بين الأقسام
  separator: {
    height: 10,
  },

  // قسم الإشعارات
  notificationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },

  // معلومات الإشعارات
  notificationInfo: {
    flex: 1,
    marginLeft: 20,
  },

  // عنوان الإشعارات
  infoTitle: {
    fontSize: 17,
  },

  // قسم الإحصائيات
  statisticsSection: {
    paddingHorizontal: 20,
    paddingVertical: 18,
  },

  // ترتيب عناصر الإحصائيات
  statisticsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  // عنوان الإحصائية
  statisticsTitle: {
    flex: 1,
    fontSize: 16,
    marginLeft: 18,
  },

  // قيمة الإحصائية
  statisticsValue: {
    fontSize: 16,
    fontWeight: '500',
  },

  // زر عرض القناة
  viewChannelButton: {
    minHeight: 58,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // نص زر عرض القناة
  viewChannelText: {
    fontSize: 17,
    fontWeight: 'bold',
    marginLeft: 10,
  },

  // شاشة عدم العثور على القناة
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // رابط الرجوع
  backLink: {
    fontSize: 16,
    marginTop: 15,
  },

});