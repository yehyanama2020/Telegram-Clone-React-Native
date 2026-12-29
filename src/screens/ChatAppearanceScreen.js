// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد مكون شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد مكون فقاعة الرسالة
import MessageBubble from '../components/MessageBubble';

// استيراد إعدادات المظهر المشتركة
import { useTheme } from '../context/ThemeContext';


// إنشاء رسائل تجريبية لاستخدامها في المعاينة
const previewMessages = [

  // الرسالة الأولى واردة من شخص آخر
  {
    id: 'preview1',
    text: 'Hello! How are you?',
    sender: 'other',
    time: '10:30 AM',
    read: true,
  },

  // الرسالة الثانية صادرة من المستخدم الحالي
  {
    id: 'preview2',
    text: 'I am fine, thank you!',
    sender: 'me',
    time: '10:31 AM',
    read: true,
  },

  // الرسالة الثالثة واردة
  {
    id: 'preview3',
    text: 'Do you like the new chat theme?',
    sender: 'other',
    time: '10:32 AM',
    read: true,
  },

  // الرسالة الرابعة صادرة
  {
    id: 'preview4',
    text: 'Yes, it looks amazing!',
    sender: 'me',
    time: '10:33 AM',
    read: true,
  },

];


// إنشاء المكون الرئيسي لشاشة إعدادات المظهر
export default function ChatAppearanceScreen({
  navigation
}) {

  // الحصول على جميع البيانات والدوال الخاصة بالمظهر
  const {

    // الألوان المستخدمة حالياً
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

    // دالة التبديل بين الوضع النهاري والليلي
    toggleTheme,

    // دالة تغيير اللون الرئيسي
    changeAccentColor,

    // دالة زيادة حجم الخط
    increaseFontSize,

    // دالة تقليل حجم الخط
    decreaseFontSize,

    // دالة استعادة الإعدادات الافتراضية
    resetAppearance

  } = useTheme();


  // بداية تصميم الشاشة
  return (

    // حماية الشاشة من التداخل مع أشرطة النظام
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.accent }
      ]}
    >

      {/* جعل أيقونات شريط الحالة بيضاء */}
      <StatusBar style="light" />


      {/* الشريط العلوي للشاشة */}
      <View
        style={[
          styles.header,

          // تغيير لون الشريط حسب اللون المختار
          { backgroundColor: theme.accent }
        ]}
      >

        {/* زر العودة إلى شاشة الإعدادات */}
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


        {/* عنوان الشاشة */}
        <Text style={styles.headerTitle}>
          Chat Appearance
        </Text>

      </View>


      {/* السماح بتمرير محتويات الشاشة */}
      <ScrollView

        style={[
          styles.scrollView,
          { backgroundColor: theme.secondaryBackground }
        ]}

        contentContainerStyle={styles.scrollContent}

        showsVerticalScrollIndicator={false}

      >


        {/* ===================================== */}
        {/* القسم الأول: المعاينة الفورية للمحادثة */}
        {/* ===================================== */}

        <View
          style={[
            styles.previewSection,

            // تغيير خلفية المعاينة حسب المظهر
            { backgroundColor: theme.chatBackground }
          ]}
        >

          {/* عنوان المعاينة داخل المحادثة */}
          <View
            style={[
              styles.previewLabel,
              { backgroundColor: theme.dateBackground }
            ]}
          >

            <Text style={styles.previewLabelText}>
              Conversation Preview
            </Text>

          </View>


          {/* المرور على الرسائل التجريبية وعرضها */}
          {previewMessages.map((message) => (

            // استخدام نفس مكون الرسالة المستخدم بالمحادثات
            <MessageBubble

              key={message.id}

              message={message}

            />

          ))}

        </View>


        {/* ===================================== */}
        {/* القسم الثاني: الوضع النهاري والليلي */}
        {/* ===================================== */}

        <View
          style={[
            styles.section,
            { backgroundColor: theme.card }
          ]}
        >

          {/* عنوان القسم */}
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.accent }
            ]}
          >
            Theme
          </Text>


          {/* حاوية أيقونة الوضع ومفتاح التبديل */}
          <View style={styles.themeRow}>

            {/* تغيير الأيقونة حسب المظهر الحالي */}
            <Ionicons

              name={
                isDarkMode
                  ? 'moon'
                  : 'sunny'
              }

              size={28}

              color={
                isDarkMode
                  ? '#90CAF9'
                  : '#F9A825'
              }

            />


            {/* عنوان الوضع الحالي */}
            <View style={styles.themeInfo}>

              <Text
                style={[
                  styles.optionTitle,
                  { color: theme.text }
                ]}
              >
                Dark Mode
              </Text>


              {/* عرض اسم الوضع الحالي */}
              <Text
                style={[
                  styles.optionSubtitle,
                  { color: theme.secondaryText }
                ]}
              >

                {isDarkMode ? 'Dark Theme' : 'Light Theme'}

              </Text>

            </View>


            {/* مفتاح تشغيل وإيقاف الوضع الليلي */}
            <Switch

              // ربط المفتاح بحالة الوضع الليلي
              value={isDarkMode}

              // تغيير الوضع عند الضغط
              onValueChange={toggleTheme}

              // تحديد لون خلفية المفتاح
              trackColor={{
                false: '#CCCCCC',
                true: '#8EBBD4'
              }}

              // تحديد لون الدائرة المتحركة
              thumbColor={
                isDarkMode ? theme.accent : '#EEEEEE'
              }

            />

          </View>

        </View>


        {/* ===================================== */}
        {/* القسم الثالث: اختيار اللون الرئيسي */}
        {/* ===================================== */}

        <View
          style={[
            styles.section,
            { backgroundColor: theme.card }
          ]}
        >

          {/* عنوان قسم الألوان */}
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.accent }
            ]}
          >
            Accent Color
          </Text>


          {/* عرض اللون المختار حالياً */}
          <Text
            style={[
              styles.selectedColorText,
              { color: theme.secondaryText }
            ]}
          >

            Selected Color: {selectedColor.name}

          </Text>


          {/* حاوية الألوان المتاحة */}
          <View style={styles.colorsContainer}>

            {/* إنشاء دوائر الألوان باستخدام map */}
            {accentColors.map((item) => {

              // التحقق إذا كان هذا اللون هو المختار
              const isSelected =
                selectedColor.id === item.id;


              // عرض دائرة لكل لون
              return (

                <TouchableOpacity

                  // تحديد معرف فريد لكل لون
                  key={item.id}

                  // تحديد لون الدائرة وحدودها
                  style={[
                    styles.colorOuterCircle,

                    {
                      borderColor: isSelected
                        ? item.color
                        : 'transparent'
                    }
                  ]}

                  // تغيير اللون عند الضغط
                  onPress={() => changeAccentColor(item)}

                  activeOpacity={0.7}

                  // تحديد اسم اللون لقارئ الشاشة
                  accessibilityLabel={item.name}

                  accessibilityRole="button"

                  accessibilityState={{
                    selected: isSelected
                  }}

                >

                  {/* الدائرة الداخلية الملونة */}
                  <View
                    style={[
                      styles.colorCircle,

                      { backgroundColor: item.color }
                    ]}
                  >

                    {/* إظهار علامة صح على اللون المختار */}
                    {isSelected && (

                      <Ionicons
                        name="checkmark"
                        size={23}
                        color="#FFFFFF"
                      />

                    )}

                  </View>

                </TouchableOpacity>

              );

            })}

          </View>

        </View>


        {/* ===================================== */}
        {/* القسم الرابع: التحكم في حجم النص */}
        {/* ===================================== */}

        <View
          style={[
            styles.section,
            { backgroundColor: theme.card }
          ]}
        >

          {/* عنوان قسم حجم النص */}
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.accent }
            ]}
          >
            Message Text Size
          </Text>


          {/* حاوية التحكم بحجم الخط */}
          <View style={styles.fontControls}>


            {/* زر تقليل حجم النص */}
            <TouchableOpacity

              style={[
                styles.fontButton,

                { backgroundColor: theme.accent },

                // جعل الزر باهتاً عند الوصول للحد الأدنى
                fontSize <= minFontSize &&
                  styles.disabledButton
              ]}

              // تنفيذ دالة تقليل حجم الخط
              onPress={decreaseFontSize}

              // تعطيل الزر عند الوصول للحد الأدنى
              disabled={fontSize <= minFontSize}

              activeOpacity={0.7}

            >

              <Text style={styles.fontButtonText}>
                A−
              </Text>

            </TouchableOpacity>


            {/* عرض حجم الخط الحالي */}
            <View style={styles.fontValueContainer}>

              <Text
                style={[
                  styles.fontValue,
                  { color: theme.text }
                ]}
              >

                {fontSize}

              </Text>


              <Text
                style={[
                  styles.fontLabel,
                  { color: theme.secondaryText }
                ]}
              >

                Text Size

              </Text>

            </View>


            {/* زر زيادة حجم النص */}
            <TouchableOpacity

              style={[
                styles.fontButton,

                { backgroundColor: theme.accent },

                // جعل الزر باهتاً عند الوصول للحد الأعلى
                fontSize >= maxFontSize &&
                  styles.disabledButton
              ]}

              // تنفيذ دالة زيادة حجم الخط
              onPress={increaseFontSize}

              // تعطيل الزر عند الوصول للحد الأعلى
              disabled={fontSize >= maxFontSize}

              activeOpacity={0.7}

            >

              <Text style={styles.fontButtonText}>
                A+
              </Text>

            </TouchableOpacity>

          </View>


          {/* معاينة إضافية لحجم النص الحالي */}
          <Text
            style={[
              styles.fontPreview,

              {
                color: theme.text,
                fontSize: fontSize,
                lineHeight: fontSize + 6
              }

            ]}
          >

            This is a sample message.

          </Text>

        </View>


        {/* ===================================== */}
        {/* القسم الخامس: استعادة الإعدادات */}
        {/* ===================================== */}

        <TouchableOpacity

          style={[
            styles.resetButton,
            { backgroundColor: theme.card }
          ]}

          // إعادة جميع الخيارات إلى القيم الافتراضية
          onPress={resetAppearance}

          activeOpacity={0.7}

        >

          {/* أيقونة إعادة التعيين */}
          <Ionicons
            name="refresh-outline"
            size={24}
            color="#E53935"
          />


          {/* نص زر إعادة الإعدادات */}
          <Text style={styles.resetText}>
            Reset Appearance
          </Text>

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>

  );

}


// إنشاء التنسيقات الثابتة لشاشة إعدادات المظهر
const styles = StyleSheet.create({

  // تنسيق الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // تنسيق الشريط العلوي
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    elevation: 4,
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
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 12,
  },

  // تنسيق المحتوى القابل للتمرير
  scrollView: {
    flex: 1,
  },

  // إضافة مساحة أسفل الشاشة
  scrollContent: {
    paddingBottom: 25,
  },

  // تنسيق منطقة معاينة المحادثة
  previewSection: {
    paddingVertical: 15,
  },

  // تنسيق حاوية عنوان المعاينة
  previewLabel: {
    alignSelf: 'center',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 12,
  },

  // تنسيق نص عنوان المعاينة
  previewLabelText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
  },

  // التنسيقات المشتركة بين أقسام الإعدادات
  section: {
    marginTop: 10,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },

  // تنسيق عناوين الأقسام
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  // ترتيب عناصر الوضع الليلي أفقياً
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // تنسيق حاوية معلومات الوضع
  themeInfo: {
    flex: 1,
    marginLeft: 15,
  },

  // تنسيق عنوان الخيار
  optionTitle: {
    fontSize: 17,
    fontWeight: '500',
  },

  // تنسيق النص الفرعي للخيار
  optionSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },

  // تنسيق اسم اللون المختار
  selectedColorText: {
    fontSize: 14,
    marginBottom: 16,
  },

  // ترتيب دوائر الألوان بشكل أفقي
  colorsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  // الدائرة الخارجية للون المختار
  colorOuterCircle: {
    width: 47,
    height: 47,
    borderRadius: 23.5,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },

  // الدائرة الداخلية الملونة
  colorCircle: {
    width: 37,
    height: 37,
    borderRadius: 18.5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ترتيب أزرار التحكم بحجم الخط
  fontControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // تنسيق أزرار زيادة وتقليل حجم الخط
  fontButton: {
    width: 65,
    height: 45,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // تنسيق النص داخل أزرار حجم الخط
  fontButtonText: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // جعل الزر باهتاً عند تعطيله
  disabledButton: {
    opacity: 0.4,
  },

  // توسيط قيمة حجم الخط
  fontValueContainer: {
    alignItems: 'center',
    flex: 1,
  },

  // تنسيق الرقم الذي يعرض حجم الخط
  fontValue: {
    fontSize: 25,
    fontWeight: 'bold',
  },

  // تنسيق النص أسفل حجم الخط
  fontLabel: {
    fontSize: 13,
    marginTop: 3,
  },

  // تنسيق النص التجريبي
  fontPreview: {
    textAlign: 'center',
    marginTop: 20,
  },

  // تنسيق زر استعادة الإعدادات الافتراضية
  resetButton: {
    height: 60,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // تنسيق نص زر استعادة الإعدادات
  resetText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E53935',
    marginLeft: 10,
  },

});