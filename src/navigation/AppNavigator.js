// استيراد مكتبة React
import React from 'react';

// استيراد الحاوية الرئيسية للتنقل
import { NavigationContainer }
  from '@react-navigation/native';

// استيراد نظام التنقل بين الشاشات
import { createNativeStackNavigator }
  from '@react-navigation/native-stack';

// استيراد شاشة الترحيب
import WelcomeScreen from '../screens/WelcomeScreen';

// استيراد شاشة إدخال رقم الهاتف
import PhoneNumberScreen from '../screens/PhoneNumberScreen';

// استيراد شاشة التحقق من رقم الهاتف
import VerificationScreen from '../screens/VerificationScreen';

// استيراد شاشة قائمة المحادثات
import ChatListScreen from '../screens/ChatListScreen';


// استيراد شاشة البحث الشامل
import GlobalSearchScreen from '../screens/GlobalSearchScreen';


// استيراد شاشة جهات الاتصال
import ContactsScreen from '../screens/ContactsScreen';

// استيراد شاشة إنشاء رسالة جديدة
import NewMessageScreen from '../screens/NewMessageScreen';

// استيراد شاشة المحادثة الخاصة
import PrivateChatScreen from '../screens/PrivateChatScreen';

// استيراد شاشة الملف الشخصي لجهة الاتصال
import ContactProfileScreen from '../screens/ContactProfileScreen';

// استيراد شاشة الوسائط المشتركة
import SharedMediaScreen from '../screens/SharedMediaScreen';

// استيراد شاشة عرض الصور بالحجم الكامل
import MediaViewerScreen from '../screens/MediaViewerScreen';

// استيراد شاشة المحادثة الجماعية
import GroupChatScreen from '../screens/GroupChatScreen';

// استيراد شاشة معلومات المجموعة
import GroupInfoScreen from '../screens/GroupInfoScreen';

// استيراد شاشة اختيار أعضاء المجموعة الجديدة
import SelectMembersScreen from '../screens/SelectMembersScreen';

// استيراد شاشة إدخال تفاصيل المجموعة الجديدة
import GroupDetailsScreen from '../screens/GroupDetailsScreen';


// استيراد شاشة منشورات القناة
import ChannelFeedScreen from '../screens/ChannelFeedScreen';

// استيراد شاشة معلومات القناة
import ChannelInfoScreen from '../screens/ChannelInfoScreen';


// استيراد شاشة إنشاء قناة جديدة
import NewChannelScreen from '../screens/NewChannelScreen';


// استيراد شاشة الإعدادات
import SettingsScreen from '../screens/SettingsScreen';


// استيراد شاشة التحكم في مظهر المحادثات
import ChatAppearanceScreen from '../screens/ChatAppearanceScreen';







// إنشاء نظام التنقل
const Stack = createNativeStackNavigator();


// المكون الرئيسي المسؤول عن التنقل
export default function AppNavigator() {

  return (

    <NavigationContainer>

      {/* تحديد الشاشة الأولى وإخفاء العنوان الافتراضي */}
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{ headerShown: false }}
      >

        {/* الشاشة الأولى */}
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
        />

        {/* الشاشة الثانية */}
        <Stack.Screen
          name="PhoneNumber"
          component={PhoneNumberScreen}
        />

        {/* الشاشة الثالثة */}
        <Stack.Screen
          name="Verification"
          component={VerificationScreen}
        />

        {/* تسجيل الشاشة الرابعة وهي قائمة المحادثات */}
        <Stack.Screen
          name="ChatList"
          component={ChatListScreen}
        />

        {/* تسجيل الشاشة الخامسة وهي شاشة البحث */}
        <Stack.Screen
          name="GlobalSearch"
          component={GlobalSearchScreen}
        />

        {/* تسجيل الشاشة السادسة وهي جهات الاتصال */}
        <Stack.Screen
          name="Contacts"
          component={ContactsScreen}
        />


        {/* تسجيل الشاشة السابعة وهي شاشة الرسالة الجديدة */}
        <Stack.Screen
          name="NewMessage"
          component={NewMessageScreen}
        />

        {/* تسجيل الشاشة الثامنة وهي المحادثة الخاصة */}
        <Stack.Screen
          name="PrivateChat"
          component={PrivateChatScreen}
        />

        {/* تسجيل الشاشة التاسعة وهي الملف الشخصي */}
        <Stack.Screen
          name="ContactProfile"
          component={ContactProfileScreen}
        />


        {/* تسجيل الشاشة العاشرة وهي الوسائط المشتركة */}
        <Stack.Screen
          name="SharedMedia"
          component={SharedMediaScreen}
        />


        {/* تسجيل الشاشة الحادية عشرة وهي عارض الصور */}
        <Stack.Screen
          name="MediaViewer"
          component={MediaViewerScreen}

          // استخدام تأثير التلاشي عند فتح الصورة
          options={{
            animation: 'fade'
          }}
        />


        {/* تسجيل الشاشة الثانية عشرة وهي المحادثة الجماعية */}
        <Stack.Screen
          name="GroupChat"
          component={GroupChatScreen}
        />


        {/* تسجيل الشاشة الثالثة عشرة وهي معلومات المجموعة */}
        <Stack.Screen
          name="GroupInfo"
          component={GroupInfoScreen}
        />

        {/* تسجيل الشاشة الرابعة عشرة وهي اختيار أعضاء المجموعة */}
        <Stack.Screen
          name="SelectMembers"
          component={SelectMembersScreen}
        />

        {/* تسجيل الشاشة الخامسة عشرة وهي تفاصيل المجموعة */}
        <Stack.Screen
          name="GroupDetails"
          component={GroupDetailsScreen}
        />


        {/* تسجيل الشاشة السادسة عشرة وهي منشورات القناة */}
        <Stack.Screen
          name="ChannelFeed"
          component={ChannelFeedScreen}
        />


        {/* تسجيل الشاشة السابعة عشرة وهي معلومات القناة */}
        <Stack.Screen
          name="ChannelInfo"
          component={ChannelInfoScreen}
        />




        {/* تسجيل الشاشة الثامنة عشرة وهي إنشاء قناة جديدة */}
        <Stack.Screen
          name="NewChannel"
          component={NewChannelScreen}
        />



        {/* تسجيل الشاشة التاسعة عشرة وهي الإعدادات */}
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
        />


        {/* تسجيل الشاشة العشرين وهي إعدادات المظهر */}
        <Stack.Screen
          name="ChatAppearance"
          component={ChatAppearanceScreen}
        />





      </Stack.Navigator>

    </NavigationContainer>

  );
}