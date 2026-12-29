// عرض صورة الشخص مع الاحتفاظ بالأحرف كخيار بديل
import ContactAvatar from '../components/ContactAvatar';
// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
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

// استيراد بيانات جهات الاتصال
import contacts from '../data/contacts';

// استيراد البيانات والدوال المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر وحجم الخط
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة الملف الشخصي
export default function ContactProfileScreen({ navigation, route }) {

  // استقبال معرف الشخص ومصدر فتح الملف الشخصي
  const { chatId, fromGroup = false } = route.params;

  // الحصول على إعدادات المظهر الحالي
  const { theme, fontSize, isDarkMode } = useTheme();

  // الحصول على المحادثات ودالة كتم الإشعارات
  const { chats, toggleMute } = useChat();


  // البحث عن المحادثة الحالية
  const chat = chats.find(
    (item) => item.id === chatId
  );

  // استخراج المعلومات الشخصية للمستخدم
  const contact = contacts.find(
    (item) => item.id === chatId
  );


  // التعامل مع عدم العثور على بيانات الشخص
  if (!contact || !chat) {

    return (

      <SafeAreaView
        style={[
          styles.errorContainer,
          { backgroundColor: theme.background },
        ]}
      >

        <StatusBar style={isDarkMode ? 'light' : 'dark'} />

        <Text style={{ color: theme.text, fontSize }}>
          Contact not found
        </Text>

        {/* زر العودة إلى الشاشة السابقة */}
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


  // دالة الانتقال إلى شاشة الوسائط المشتركة
  const openSharedMedia = () => {

    navigation.navigate('SharedMedia', {
      chatId: chatId,
    });

  };


  // دالة تغيير حالة الإشعارات
  const handleNotifications = () => {

    toggleMute(chatId);

  };


  // تحديد الشاشة المناسبة عند الضغط على زر المحادثة
  const openConversation = () => {

    // فتح محادثة خاصة عند الوصول من المجموعة
    if (fromGroup) {

      navigation.navigate('PrivateChat', {
        chatId: chatId,
      });

    } else {

      // العودة إلى المحادثة المفتوحة سابقاً
      navigation.goBack();

    }

  };


  // بداية تصميم واجهة الملف الشخصي
  return (

    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.secondaryBackground,
        },
      ]}
    >

      {/* جعل أيقونات شريط الحالة بيضاء */}
      <StatusBar style="light" />


      {/* تطبيق اللون الرئيسي على المنطقة العلوية */}
      <SafeAreaView
        edges={['top', 'left', 'right']}
        style={{ backgroundColor: theme.accent }}
      >

        {/* الشريط العلوي للشاشة */}
        <View
          style={[
            styles.header,
            { backgroundColor: theme.accent },
          ]}
        >

          {/* زر الرجوع إلى الشاشة السابقة */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >

            <Ionicons
              name="arrow-back"
              size={27}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>

      </SafeAreaView>


      {/* حماية المحتوى من أزرار النظام السفلية */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={styles.container}
      >

        {/* السماح بتمرير محتويات الملف الشخصي */}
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

          {/* الجزء العلوي الخاص ببيانات المستخدم */}
          <View
            style={[
              styles.profileSection,
              { backgroundColor: theme.accent },
            ]}
          >

            {/* الصورة الرمزية للشخص */}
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


            {/* حاوية اسم المستخدم وحالة الاتصال */}
            <View style={styles.profileInfo}>

              {/* عرض اسم الشخص */}
              <Text
                style={styles.name}
                numberOfLines={1}
              >
                {contact.name}
              </Text>

              {/* عرض حالة الاتصال */}
              <Text style={styles.status}>
                {contact.status}
              </Text>

            </View>

          </View>


          {/* قسم المعلومات الشخصية */}
          <View
            style={[
              styles.infoSection,
              { backgroundColor: theme.card },
            ]}
          >

            {/* زر عائم للعودة إلى المحادثة */}
            <TouchableOpacity

              style={[
                styles.messageButton,
                { backgroundColor: theme.accent },
              ]}

              onPress={openConversation}

              activeOpacity={0.8}

              accessibilityRole="button"

              accessibilityLabel="Open conversation"

            >

              <Ionicons
                name="chatbubble"
                size={25}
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


            {/* عرض رقم الهاتف */}
            <View style={styles.infoItem}>

              <Ionicons
                name="call-outline"
                size={24}
                color={theme.secondaryText}
              />

              {/* رقم الهاتف والوصف الخاص به */}
              <View style={styles.infoContent}>

                <Text
                  style={[
                    styles.infoValue,
                    { color: theme.text },
                  ]}
                  selectable={true}
                >
                  {contact.phone}
                </Text>

                <Text
                  style={[
                    styles.infoLabel,
                    { color: theme.secondaryText },
                  ]}
                >
                  Mobile
                </Text>

              </View>

            </View>


            {/* عرض النبذة الشخصية */}
            <View style={styles.infoItem}>

              <Ionicons
                name="information-circle-outline"
                size={25}
                color={theme.secondaryText}
              />

              <View style={styles.infoContent}>

                {/* تطبيق حجم الخط المختار على النبذة */}
                <Text
                  style={[
                    styles.infoValue,
                    {
                      color: theme.text,
                      fontSize: fontSize,
                      lineHeight: fontSize + 7,
                    },
                  ]}
                >
                  {contact.bio}
                </Text>

                <Text
                  style={[
                    styles.infoLabel,
                    { color: theme.secondaryText },
                  ]}
                >
                  Bio
                </Text>

              </View>

            </View>


            {/* عرض اسم المستخدم */}
            <View style={styles.infoItem}>

              <Ionicons
                name="at-outline"
                size={25}
                color={theme.secondaryText}
              />

              <View style={styles.infoContent}>

                {/* عرض اسم المستخدم باللون المختار */}
                <Text
                  style={[
                    styles.username,
                    { color: theme.accent },
                  ]}
                  selectable={true}
                >
                  @{contact.username}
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

          </View>


          {/* فاصل بين الأقسام */}
          <View style={styles.separator} />


          {/* قسم التحكم في الإشعارات */}
          <View
            style={[
              styles.settingsSection,
              { backgroundColor: theme.card },
            ]}
          >

            <View style={styles.notificationRow}>

              {/* تغيير أيقونة الجرس حسب حالة الكتم */}
              <Ionicons
                name={
                  chat.muted
                    ? 'notifications-off-outline'
                    : 'notifications-outline'
                }
                size={25}
                color={theme.secondaryText}
              />


              {/* عرض عنوان الإشعارات وحالتها */}
              <View style={styles.notificationInfo}>

                <Text
                  style={[
                    styles.infoValue,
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

                // الإشعارات مفعلة عندما تكون المحادثة غير مكتومة
                value={!chat.muted}

                onValueChange={handleNotifications}

                // تحديد لون مسار المفتاح حسب الوضع الحالي
                trackColor={{
                  false: isDarkMode ? '#52616F' : '#CCCCCC',
                  true: theme.accent + '80',
                }}

                // تحديد لون الدائرة المتحركة
                thumbColor={
                  chat.muted
                    ? (isDarkMode ? '#B0BEC5' : '#EEEEEE')
                    : theme.accent
                }

              />

            </View>

          </View>


          {/* فاصل بين الأقسام */}
          <View style={styles.separator} />


          {/* قسم الوسائط المشتركة */}
          <TouchableOpacity

            style={[
              styles.mediaSection,
              { backgroundColor: theme.card },
            ]}

            onPress={openSharedMedia}

            activeOpacity={0.7}

          >

            {/* أيقونة الصور */}
            <Ionicons
              name="images-outline"
              size={25}
              color={theme.secondaryText}
            />


            {/* عنوان الوسائط المشتركة */}
            <Text
              style={[
                styles.mediaText,
                { color: theme.text },
              ]}
            >
              Shared Media
            </Text>


            {/* سهم الانتقال إلى الشاشة التالية */}
            <Ionicons
              name="chevron-forward"
              size={21}
              color={theme.secondaryText}
            />

          </TouchableOpacity>

        </ScrollView>

      </SafeAreaView>

    </View>

  );

}


// تنسيقات شاشة الملف الشخصي
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // الشريط العلوي
  header: {
    minHeight: 50,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  // زر الرجوع
  backButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // المحتوى القابل للتمرير
  scrollView: {
    flex: 1,
  },

  // مساحة أسفل المحتوى
  scrollContent: {
    paddingBottom: 20,
  },

  // الجزء العلوي للملف الشخصي
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 32,
  },

  // تصميم الصورة الرمزية بشكل دائري
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },

  // الأحرف داخل الصورة الرمزية
  avatarText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // حاوية الاسم وحالة الاتصال
  profileInfo: {
    flex: 1,
  },

  // اسم المستخدم
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },

  // حالة الاتصال
  status: {
    fontSize: 15,
    color: '#FFFFFF',
  },

  // قسم المعلومات الشخصية
  infoSection: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 10,
    position: 'relative',
  },

  // زر العودة إلى المحادثة
  messageButton: {
    position: 'absolute',
    top: -28,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    zIndex: 1,
  },

  // عنوان قسم المعلومات
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  // صف المعلومات
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },

  // حاوية النصوص بجانب الأيقونة
  infoContent: {
    flex: 1,
    marginLeft: 22,
  },

  // القيمة الرئيسية للمعلومات
  infoValue: {
    fontSize: 17,
  },

  // الوصف الموجود أسفل كل معلومة
  infoLabel: {
    fontSize: 14,
    marginTop: 4,
  },

  // اسم المستخدم
  username: {
    fontSize: 17,
  },

  // الفاصل بين الأقسام
  separator: {
    height: 10,
  },

  // قسم الإعدادات
  settingsSection: {
    paddingHorizontal: 20,
  },

  // ترتيب عناصر الإشعارات أفقياً
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },

  // عنوان الإشعارات وحالتها
  notificationInfo: {
    flex: 1,
    marginLeft: 22,
  },

  // قسم الوسائط المشتركة
  mediaSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  // نص الوسائط المشتركة
  mediaText: {
    flex: 1,
    fontSize: 17,
    marginLeft: 22,
  },

  // شاشة عدم العثور على المستخدم
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // رابط العودة
  backLink: {
    fontSize: 16,
    marginTop: 15,
  },

});