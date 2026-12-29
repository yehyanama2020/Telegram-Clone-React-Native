// استيراد مكتبة React
import React from 'react';

// استيراد مكون شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مزود المناطق الآمنة
import { SafeAreaProvider }
  from 'react-native-safe-area-context';

// استيراد نظام التنقل بين الشاشات
import AppNavigator from './src/navigation/AppNavigator';

// استيراد مزود بيانات المحادثات
import { ChatProvider } from './src/context/ChatContext';

// استيراد مزود إعدادات المظهر
import { ThemeProvider } from './src/context/ThemeContext';


// المكون الرئيسي للتطبيق
export default function App() {

  return (

    // توفير معلومات المناطق الآمنة لجميع الشاشات
    <SafeAreaProvider>

      {/* توفير إعدادات المظهر لجميع الشاشات */}
      <ThemeProvider>

        {/* توفير بيانات المحادثات والمجموعات والقنوات */}
        <ChatProvider>

          {/* تحديد اللون الافتراضي لشريط الحالة */}
          <StatusBar style="dark" />

          {/* تشغيل نظام التنقل بين الشاشات */}
          <AppNavigator />

        </ChatProvider>

      </ThemeProvider>

    </SafeAreaProvider>

  );

}