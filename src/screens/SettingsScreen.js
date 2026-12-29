// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد بيانات المستخدم الحالي
import currentUser from '../data/user';

// استيراد مكون عنصر الإعدادات
import SettingItem from '../components/SettingItem';

// استيراد البيانات المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر والألوان
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة الإعدادات
export default function SettingsScreen({ navigation }) {

  // الحصول على ألوان المظهر وحجم الخط
  const { theme, isDarkMode, fontSize } = useTheme();

  // الحصول على بيانات المحادثات والمجموعات والقنوات
  const {
    chats,
    groups,
    channels,
  } = useChat();


  // تحديد لون تسجيل الخروج حسب المظهر الحالي
  const logoutColor = isDarkMode
    ? '#FF7676'
    : '#D32F2F';


  // حساب عدد المحادثات الخاصة
  const privateChatsCount = chats.filter(

    (chat) => chat.type === 'private'

  ).length;


  // حساب عدد المجموعات
  const groupsCount = groups.length;

  // حساب عدد القنوات
  const channelsCount = channels.length;


  // الانتقال إلى شاشة تخصيص مظهر المحادثات
  const openAppearance = () => {

    navigation.navigate('ChatAppearance');

  };


  // الانتقال إلى شاشة جهات الاتصال
  const openContacts = () => {

    navigation.navigate('Contacts');

  };


  // دالة تسجيل الخروج من الحساب التجريبي
  const handleLogout = () => {

    // عرض رسالة تأكيد قبل تسجيل الخروج
    Alert.alert(

      'Log Out',

      'Are you sure you want to log out?',

      [

        // زر إلغاء عملية تسجيل الخروج
        {
          text: 'Cancel',
          style: 'cancel',
        },

        // زر تأكيد تسجيل الخروج
        {
          text: 'Log Out',

          style: 'destructive',

          onPress: () => {

            // إزالة الشاشات السابقة والعودة لشاشة الترحيب
            navigation.reset({

              index: 0,

              routes: [
                { name: 'Welcome' },
              ],

            });

          },

        },

      ]

    );

  };


  // بداية تصميم شاشة الإعدادات
  return (

    <View
      style={[
        styles.container,
        {
          // تغيير خلفية الشاشة حسب الوضع الحالي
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

        {/* الشريط العلوي */}
        <View
          style={[
            styles.header,
            { backgroundColor: theme.accent },
          ]}
        >

          {/* زر العودة إلى الشاشة السابقة */}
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


          {/* عنوان الشاشة */}
          <Text style={styles.headerTitle}>
            Settings
          </Text>

        </View>

      </SafeAreaView>


      {/* حماية المحتوى من أزرار النظام السفلية */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={styles.container}
      >

        {/* السماح بتمرير جميع أقسام الإعدادات */}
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


          {/* قسم الصورة الشخصية واسم المستخدم */}
          <View
            style={[
              styles.profileSection,
              { backgroundColor: theme.accent },
            ]}
          >

            {/* عرض الصورة الشخصية للمستخدم */}
            <Image

              source={currentUser.image}

              style={styles.profileImage}

              resizeMode="cover"

            />


            {/* عرض الاسم الكامل */}
            <Text style={styles.profileName}>
              {currentUser.fullName}
            </Text>


            {/* عرض حالة الاتصال */}
            <Text style={styles.profileStatus}>
              {currentUser.status}
            </Text>

          </View>


          {/* قسم معلومات الحساب */}
          <View
            style={[
              styles.section,
              { backgroundColor: theme.card },
            ]}
          >

            {/* عنوان قسم الحساب */}
            <Text
              style={[
                styles.sectionTitle,
                { color: theme.accent },
              ]}
            >
              Account
            </Text>


            {/* عرض رقم الهاتف */}
            <SettingItem

              icon="call-outline"

              title={currentUser.phone}

              subtitle="Mobile"

            />


            {/* خط فاصل بين العناصر */}
            <View
              style={[
                styles.divider,
                { backgroundColor: theme.border },
              ]}
            />


            {/* عرض اسم المستخدم */}
            <SettingItem

              icon="at-outline"

              title={`@${currentUser.username}`}

              subtitle="Username"

            />


            {/* خط فاصل بين العناصر */}
            <View
              style={[
                styles.divider,
                { backgroundColor: theme.border },
              ]}
            />


            {/* عرض النبذة الشخصية */}
            <SettingItem

              icon="information-circle-outline"

              title={currentUser.bio}

              subtitle="Bio"

            />

          </View>


          {/* فاصل بين الأقسام */}
          <View style={styles.separator} />


          {/* قسم الإعدادات العامة */}
          <View
            style={[
              styles.section,
              { backgroundColor: theme.card },
            ]}
          >

            {/* عنوان قسم الإعدادات */}
            <Text
              style={[
                styles.sectionTitle,
                { color: theme.accent },
              ]}
            >
              Settings
            </Text>


            {/* الانتقال إلى إعدادات المظهر */}
            {/* عرض الوضع الحالي وحجم الخط للمستخدم */}
            <SettingItem

              icon="color-palette-outline"

              title="Chat Appearance"

              subtitle={
                `${isDarkMode ? 'Dark Mode' : 'Light Mode'} • Text size ${fontSize}`
              }

              iconColor={theme.accent}

              onPress={openAppearance}

            />


            {/* خط فاصل بين العناصر */}
            <View
              style={[
                styles.divider,
                { backgroundColor: theme.border },
              ]}
            />


            {/* الانتقال إلى شاشة جهات الاتصال */}
            <SettingItem

              icon="person-outline"

              title="Contacts"

              subtitle="View your contacts"

              onPress={openContacts}

            />

          </View>


          {/* فاصل بين الأقسام */}
          <View style={styles.separator} />


          {/* قسم إحصائيات الحساب */}
          <View
            style={[
              styles.section,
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
              Account Statistics
            </Text>


            {/* عرض عدد المحادثات الخاصة */}
            <SettingItem

              icon="chatbubbles-outline"

              title="Private Chats"

              value={privateChatsCount}

            />


            {/* خط فاصل */}
            <View
              style={[
                styles.divider,
                { backgroundColor: theme.border },
              ]}
            />


            {/* عرض عدد المجموعات */}
            <SettingItem

              icon="people-outline"

              title="Groups"

              value={groupsCount}

            />


            {/* خط فاصل */}
            <View
              style={[
                styles.divider,
                { backgroundColor: theme.border },
              ]}
            />


            {/* عرض عدد القنوات */}
            <SettingItem

              icon="megaphone-outline"

              title="Channels"

              value={channelsCount}

            />

          </View>


          {/* فاصل بين الأقسام */}
          <View style={styles.separator} />


          {/* قسم تسجيل الخروج */}
          <View
            style={[
              styles.logoutSection,
              { backgroundColor: theme.card },
            ]}
          >

            <SettingItem

              icon="log-out-outline"

              title="Log Out"

              iconColor={logoutColor}

              textColor={logoutColor}

              showArrow={false}

              onPress={handleLogout}

            />

          </View>


          {/* معلومات المشروع أسفل الشاشة */}
          <Text
            style={[
              styles.footerText,
              { color: theme.secondaryText },
            ]}
          >
            Telegram Clone • React Native Project
          </Text>

        </ScrollView>

      </SafeAreaView>

    </View>

  );

}


// إنشاء تنسيقات شاشة الإعدادات
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },


  // تنسيق الشريط العلوي
  header: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },


  // تنسيق زر الرجوع
  backButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },


  // تنسيق عنوان الشاشة
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 12,
  },


  // تنسيق المحتوى القابل للتمرير
  scrollView: {
    flex: 1,
  },


  // إضافة مساحة أسفل المحتوى
  scrollContent: {
    paddingBottom: 25,
  },


  // تنسيق قسم الصورة الشخصية
  profileSection: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 25,
  },


  // تصميم الصورة الشخصية الدائرية
  profileImage: {
    width: 105,
    height: 105,
    borderRadius: 52.5,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },


  // تنسيق الاسم الكامل
  profileName: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 15,
  },


  // تنسيق حالة الاتصال
  profileStatus: {
    fontSize: 15,
    color: '#FFFFFF',
    marginTop: 6,
  },


  // التنسيق المشترك بين أقسام الإعدادات
  section: {
    paddingTop: 15,
    paddingBottom: 5,
  },


  // تنسيق عنوان كل قسم
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 3,
  },


  // تصميم الخط الفاصل بين العناصر
  divider: {
    height: 0.5,
    marginLeft: 64,
  },


  // تصميم المسافة الفاصلة بين الأقسام
  separator: {
    height: 10,
  },


  // تنسيق قسم تسجيل الخروج
  logoutSection: {
    paddingVertical: 2,
  },


  // تنسيق النص أسفل الشاشة
  footerText: {
    textAlign: 'center',
    fontSize: 13,
    marginTop: 20,
    marginHorizontal: 15,
  },

});