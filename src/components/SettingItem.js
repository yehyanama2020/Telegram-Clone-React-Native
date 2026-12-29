// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد إعدادات المظهر والألوان
import { useTheme } from '../context/ThemeContext';


// إنشاء مكون قابل لإعادة الاستخدام لعرض عنصر إعدادات
export default function SettingItem({

  // اسم الأيقونة المطلوب عرضها
  icon,

  // عنوان عنصر الإعدادات
  title,

  // نص إضافي اختياري
  subtitle,

  // قيمة اختيارية تظهر على الجانب الآخر
  value,

  // الدالة التي يتم تنفيذها عند الضغط
  onPress,

  // لون اختياري للأيقونة
  iconColor,

  // لون اختياري للعنوان
  textColor,

  // التحكم في ظهور سهم الانتقال
  showArrow = true,

}) {

  // الحصول على إعدادات المظهر الحالي
  const { theme } = useTheme();


  // تحديد لون الأيقونة
  // استخدام اللون المرسل إذا كان موجوداً
  // وإلا استخدام اللون الثانوي للمظهر
  const finalIconColor = iconColor ?? theme.secondaryText;


  // تحديد لون عنوان العنصر
  // استخدام اللون المرسل أو لون النص الرئيسي
  const finalTextColor = textColor ?? theme.text;


  // بداية تصميم عنصر الإعدادات
  return (

    // جعل العنصر قابلاً للضغط عند وجود دالة
    <TouchableOpacity

      style={[
        styles.container,
        {
          // تغيير خلفية العنصر حسب المظهر
          backgroundColor: theme.card,
        },
      ]}

      onPress={onPress}

      // تعطيل الضغط إذا لم يتم تمرير دالة
      disabled={!onPress}

      activeOpacity={0.7}

      // تعريف العناصر القابلة للضغط كأزرار
      accessibilityRole={onPress ? 'button' : undefined}

    >

      {/* حاوية الأيقونة */}
      <View style={styles.iconContainer}>

        {/* عرض الأيقونة باللون المناسب */}
        <Ionicons

          name={icon}

          size={25}

          color={finalIconColor}

        />

      </View>


      {/* حاوية العنوان والنص الإضافي */}
      <View style={styles.textContainer}>

        {/* عرض عنوان الإعداد */}
        <Text
          style={[
            styles.title,
            { color: finalTextColor },
          ]}
        >
          {title}
        </Text>


        {/* عرض النص الإضافي إذا كان موجوداً */}
        {!!subtitle && (

          <Text
            style={[
              styles.subtitle,
              {
                // تغيير لون النص الثانوي حسب المظهر
                color: theme.secondaryText,
              },
            ]}
          >
            {subtitle}
          </Text>

        )}

      </View>


      {/* عرض القيمة الإضافية إذا تم تمريرها */}
      {/* يسمح هذا الشرط بعرض القيمة صفر أيضاً */}
      {value !== undefined && value !== null && (

        <Text
          style={[
            styles.value,
            {
              // استخدام اللون الرئيسي المختار
              color: theme.accent,
            },
          ]}
        >
          {value}
        </Text>

      )}


      {/* إظهار السهم للعناصر القابلة للضغط */}
      {showArrow && !!onPress && (

        <Ionicons
          name="chevron-forward"
          size={20}
          color={theme.secondaryText}
        />

      )}

    </TouchableOpacity>

  );

}


// إنشاء تنسيقات عنصر الإعدادات
const styles = StyleSheet.create({

  // تنسيق الحاوية الرئيسية
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 15,
    minHeight: 58,
  },


  // تخصيص مساحة ثابتة للأيقونة
  iconContainer: {
    width: 38,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginRight: 8,
  },


  // تنسيق حاوية النصوص
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },


  // تنسيق العنوان الرئيسي
  title: {
    fontSize: 16,
    fontWeight: '500',
  },


  // تنسيق النص التوضيحي
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },


  // تنسيق القيمة الإضافية
  value: {
    fontSize: 15,
    fontWeight: '500',
    marginRight: 8,
  },

});