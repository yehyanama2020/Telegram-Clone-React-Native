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
  Alert,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد بيانات المستخدم الحالي
import currentUser from '../data/user';

// استيراد مكون عناصر الإعدادات لإعادة استخدامه
import SettingItem from './SettingItem';

// استيراد إعدادات المظهر والألوان
import { useTheme } from '../context/ThemeContext';


// إنشاء مكون القائمة الجانبية
export default function SideMenu({ navigation, closeMenu }) {

  // الحصول على ألوان المظهر والوضع الحالي
  const { theme, isDarkMode } = useTheme();

  // تحديد لون تسجيل الخروج حسب الوضع الحالي
  const logoutColor = isDarkMode
    ? '#FF7676'
    : '#D32F2F';


  // دالة الانتقال إلى الشاشة المطلوبة
  const goToScreen = (screenName) => {

    // إغلاق القائمة الجانبية
    closeMenu();

    // الانتقال إلى الشاشة المحددة
    navigation.navigate(screenName);

  };


  // دالة تسجيل الخروج
  const handleLogout = () => {

    // إظهار رسالة تأكيد للمستخدم
    Alert.alert(

      'Log Out',

      'Are you sure you want to log out?',

      [

        // إلغاء عملية تسجيل الخروج
        {
          text: 'Cancel',
          style: 'cancel',
        },

        // تأكيد تسجيل الخروج
        {
          text: 'Log Out',

          style: 'destructive',

          onPress: () => {

            // إغلاق القائمة الجانبية
            closeMenu();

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


  // بداية تصميم القائمة الجانبية
  return (

    // تطبيق لون الخلفية حسب المظهر الحالي
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.card },
      ]}
    >

      {/* السماح بتمرير محتويات القائمة */}
      <ScrollView

        showsVerticalScrollIndicator={false}

        contentContainerStyle={styles.scrollContent}

      >


        {/* الجزء العلوي الخاص ببيانات المستخدم */}
        <View
          style={[
            styles.profileHeader,
            {
              // تطبيق اللون الرئيسي المختار
              backgroundColor: theme.accent,
            },
          ]}
        >

          {/* الضغط على الصورة والاسم يفتح الإعدادات */}
          <TouchableOpacity

            onPress={() => goToScreen('Settings')}

            activeOpacity={0.8}

          >

            {/* عرض الصورة الشخصية */}
            <Image

              source={currentUser.image}

              style={styles.profileImage}

              resizeMode="cover"

            />


            {/* عرض الاسم الكامل للمستخدم */}
            <Text style={styles.userName}>
              {currentUser.fullName}
            </Text>


            {/* عرض رقم الهاتف التجريبي */}
            <Text style={styles.phoneNumber}>
              {currentUser.phone}
            </Text>

          </TouchableOpacity>


          {/* زر إغلاق القائمة الجانبية */}
          <TouchableOpacity

            style={styles.closeButton}

            onPress={closeMenu}

            accessibilityRole="button"

            accessibilityLabel="Close menu"

          >

            <Ionicons
              name="close"
              size={27}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>


        {/* القسم الأول من خيارات القائمة */}
        <View
          style={[
            styles.menuSection,
            { backgroundColor: theme.card },
          ]}
        >

          {/* الانتقال إلى شاشة إنشاء مجموعة جديدة */}
          <SettingItem

            icon="people-outline"

            title="New Group"

            showArrow={false}

            onPress={() => goToScreen('SelectMembers')}

          />


          {/* الانتقال إلى شاشة إنشاء قناة جديدة */}
          <SettingItem

            icon="megaphone-outline"

            title="New Channel"

            showArrow={false}

            onPress={() => goToScreen('NewChannel')}

          />


          {/* الانتقال إلى شاشة جهات الاتصال */}
          <SettingItem

            icon="person-outline"

            title="Contacts"

            showArrow={false}

            onPress={() => goToScreen('Contacts')}

          />


          {/* الانتقال إلى شاشة إنشاء رسالة جديدة */}
          <SettingItem

            icon="create-outline"

            title="New Message"

            showArrow={false}

            onPress={() => goToScreen('NewMessage')}

          />

        </View>


        {/* خط فاصل يتغير لونه حسب المظهر */}
        <View
          style={[
            styles.divider,
            { backgroundColor: theme.border },
          ]}
        />


        {/* القسم الثاني من خيارات القائمة */}
        <View
          style={[
            styles.menuSection,
            { backgroundColor: theme.card },
          ]}
        >

          {/* الانتقال إلى شاشة البحث الشامل */}
          <SettingItem

            icon="search-outline"

            title="Search"

            showArrow={false}

            onPress={() => goToScreen('GlobalSearch')}

          />


          {/* الانتقال إلى شاشة الإعدادات */}
          <SettingItem

            icon="settings-outline"

            title="Settings"

            showArrow={false}

            onPress={() => goToScreen('Settings')}

          />

        </View>


        {/* خط فاصل بين الخيارات وتسجيل الخروج */}
        <View
          style={[
            styles.divider,
            { backgroundColor: theme.border },
          ]}
        />


        {/* زر تسجيل الخروج */}
        <SettingItem

          icon="log-out-outline"

          title="Log Out"

          iconColor={logoutColor}

          textColor={logoutColor}

          showArrow={false}

          onPress={handleLogout}

        />


        {/* الجزء السفلي من القائمة الجانبية */}
        <View style={styles.footer}>

          {/* اسم التطبيق */}
          <Text
            style={[
              styles.footerText,
              { color: theme.secondaryText },
            ]}
          >
            Telegram Clone
          </Text>


          {/* معلومات المشروع */}
          <Text
            style={[
              styles.versionText,
              { color: theme.secondaryText },
            ]}
          >
            React Native Project
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>

  );

}


// إنشاء تنسيقات القائمة الجانبية
const styles = StyleSheet.create({

  // الحاوية الرئيسية للقائمة
  container: {
    flex: 1,
  },


  // تنسيق المحتوى القابل للتمرير
  scrollContent: {
    flexGrow: 1,
  },


  // الجزء العلوي الخاص ببيانات المستخدم
  profileHeader: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 20,
    position: 'relative',
  },


  // تصميم الصورة الشخصية بشكل دائري
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginBottom: 15,
  },


  // تنسيق الاسم الكامل للمستخدم
  userName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },


  // تنسيق رقم الهاتف
  phoneNumber: {
    fontSize: 14,
    color: '#FFFFFF',
  },


  // تثبيت زر الإغلاق في الزاوية العلوية
  closeButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },


  // تنسيق أقسام القائمة الجانبية
  menuSection: {
    paddingVertical: 5,
  },


  // الخط الفاصل بين الأقسام
  divider: {
    height: 1,
    marginVertical: 5,
  },


  // تنسيق الجزء السفلي من القائمة
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingVertical: 25,
  },


  // تنسيق اسم التطبيق
  footerText: {
    fontSize: 15,
    fontWeight: 'bold',
  },


  // تنسيق النص الإضافي أسفل القائمة
  versionText: {
    fontSize: 12,
    marginTop: 5,
  },

});