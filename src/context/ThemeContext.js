// استيراد React والأدوات الخاصة بإدارة الحالة المشتركة
import React, {
  createContext,
  useContext,
  useState
} from 'react';

// استيراد ألوان الوضع النهاري والليلي والألوان الرئيسية
import {
  lightTheme,
  darkTheme,
  accentColors
} from '../styles/themes';


// إنشاء Context لإدارة إعدادات المظهر
const ThemeContext = createContext(null);


// إنشاء المكون المسؤول عن توفير إعدادات المظهر
export function ThemeProvider({ children }) {

  // تخزين حالة الوضع الليلي
  // false تعني أن التطبيق يبدأ بالوضع النهاري
  const [isDarkMode, setIsDarkMode] = useState(false);


  // تخزين اللون الرئيسي المختار
  // اللون الأزرق هو اللون الافتراضي
  const [selectedColor, setSelectedColor] =
    useState(accentColors[0]);


  // تخزين حجم نص الرسائل
  // الحجم الافتراضي هو 16
  const [fontSize, setFontSize] = useState(16);


  // تحديد الحد الأدنى لحجم الخط
  const minFontSize = 12;


  // تحديد الحد الأعلى لحجم الخط
  const maxFontSize = 24;


  // اختيار مجموعة الألوان حسب الوضع الحالي
  const baseTheme = isDarkMode
    ? darkTheme
    : lightTheme;


  // إنشاء المظهر النهائي للمحادثات
  const theme = {

    // نسخ جميع ألوان الوضع الحالي
    ...baseTheme,

    // إضافة اللون الرئيسي الذي اختاره المستخدم
    accent: selectedColor.color,

    // تحديد لون الرسالة الصادرة حسب الوضع واللون المختار
    outgoingBubble: isDarkMode
      ? selectedColor.darkBubble
      : selectedColor.lightBubble,

    // تحديد لون توقيت الرسالة بما يناسب الوضع
    outgoingTime: isDarkMode
      ? '#D5E5F2'
      : '#54645A',

    // تحديد لون علامات القراءة
    readIcon: isDarkMode
      ? '#C5EBFF'
      : '#356B58',

  };


  // دالة التبديل بين الوضع النهاري والليلي
  const toggleTheme = () => {

    // عكس القيمة السابقة
    setIsDarkMode((previousValue) => !previousValue);

  };


  // دالة تغيير اللون الرئيسي
  const changeAccentColor = (color) => {

    // تخزين كائن اللون الذي اختاره المستخدم
    setSelectedColor(color);

  };


  // دالة زيادة حجم نص الرسائل
  const increaseFontSize = () => {

    // زيادة حجم الخط بمقدار واحد
    // ومنع تجاوز الحد الأعلى
    setFontSize((previousSize) =>

      Math.min(previousSize + 1, maxFontSize)

    );

  };


  // دالة تقليل حجم نص الرسائل
  const decreaseFontSize = () => {

    // تقليل حجم الخط بمقدار واحد
    // ومنع النزول عن الحد الأدنى
    setFontSize((previousSize) =>

      Math.max(previousSize - 1, minFontSize)

    );

  };


  // دالة إعادة إعدادات المظهر إلى القيم الافتراضية
  const resetAppearance = () => {

    // إعادة الوضع النهاري
    setIsDarkMode(false);

    // إعادة اللون الأزرق
    setSelectedColor(accentColors[0]);

    // إعادة حجم الخط الافتراضي
    setFontSize(16);

  };


  // توفير جميع إعدادات المظهر والدوال للشاشات
  return (

    <ThemeContext.Provider

      value={{

        // كائن الألوان النهائية
        theme,

        // حالة الوضع الليلي
        isDarkMode,

        // اللون الرئيسي المختار
        selectedColor,

        // حجم الخط الحالي
        fontSize,

        // الحد الأدنى لحجم الخط
        minFontSize,

        // الحد الأعلى لحجم الخط
        maxFontSize,

        // قائمة الألوان المتاحة
        accentColors,

        // دالة تغيير الوضع
        toggleTheme,

        // دالة تغيير اللون الرئيسي
        changeAccentColor,

        // دالة زيادة حجم الخط
        increaseFontSize,

        // دالة تقليل حجم الخط
        decreaseFontSize,

        // دالة إعادة الإعدادات الافتراضية
        resetAppearance

      }}

    >

      {/* عرض جميع مكونات التطبيق */}
      {children}

    </ThemeContext.Provider>

  );

}


// إنشاء Custom Hook لتسهيل الوصول إلى إعدادات المظهر
export function useTheme() {

  // الحصول على البيانات الموجودة داخل ThemeContext
  const context = useContext(ThemeContext);


  // التأكد من استخدام الدالة داخل ThemeProvider
  if (context === null) {

    throw new Error(
      'useTheme must be used inside ThemeProvider'
    );

  }


  // إرجاع إعدادات المظهر والدوال
  return context;

}