// استيراد React و useState لإدارة البيانات المتغيرة
import React, { useState } from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد البيانات المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر وحجم الخط
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة إنشاء قناة جديدة
export default function NewChannelScreen({ navigation }) {

  // الحصول على إعدادات المظهر وحجم الخط
  const { theme, fontSize } = useTheme();

  // الحصول على دالة إنشاء القناة
  const { createChannel } = useChat();

  // تخزين اسم القناة
  const [channelName, setChannelName] = useState('');

  // تخزين وصف القناة
  const [description, setDescription] = useState('');

  // التحكم في حالة تنفيذ عملية الإنشاء
  const [isCreating, setIsCreating] = useState(false);


  // التحقق من إمكانية إنشاء القناة
  // يجب إدخال اسم وألا تكون عملية الإنشاء جارية
  const canCreate =
    channelName.trim() !== '' && !isCreating;


  // دالة إنشاء القناة
  const handleCreateChannel = () => {

    // منع التنفيذ عند عدم اكتمال البيانات
    if (!canCreate) {
      return;
    }

    // تعطيل الزر أثناء إنشاء القناة
    setIsCreating(true);


    // إنشاء القناة باستخدام الاسم والوصف
    const newChannelId = createChannel(
      channelName.trim(),
      description
    );


    // التحقق من نجاح إنشاء القناة
    if (!newChannelId) {

      // إعادة تفعيل الزر
      setIsCreating(false);

      // عرض رسالة خطأ
      Alert.alert(
        'Error',
        'Unable to create the channel.'
      );

      return;

    }


    // إعادة تنظيم سجل التنقل بعد إنشاء القناة
    navigation.reset({

      index: 1,

      routes: [

        // قائمة المحادثات الرئيسية
        {
          name: 'ChatList',
        },

        // القناة الجديدة
        {
          name: 'ChannelFeed',

          params: {
            chatId: newChannelId,
          },
        },

      ],

    });

  };


  // بداية تصميم واجهة إنشاء القناة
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


      {/* المنطقة العلوية باللون المختار */}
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

          {/* زر العودة إلى الشاشة السابقة */}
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

          {/* عنوان الشاشة */}
          <Text style={styles.headerTitle}>
            New Channel
          </Text>

        </View>

      </SafeAreaView>


      {/* حماية المحتوى من أزرار النظام */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={styles.container}
      >

        {/* التعامل مع ظهور لوحة المفاتيح */}
        <KeyboardAvoidingView

          style={[
            styles.body,
            {
              backgroundColor: theme.secondaryBackground,
            },
          ]}

          behavior={
            Platform.OS === 'ios' ? 'padding' : 'height'
          }

        >

          {/* السماح بتمرير المحتوى عند الحاجة */}
          <ScrollView

            contentContainerStyle={styles.scrollContent}

            keyboardShouldPersistTaps="handled"

            showsVerticalScrollIndicator={false}

          >


            {/* قسم صورة القناة واسمها */}
            <View
              style={[
                styles.channelSection,
                { backgroundColor: theme.card },
              ]}
            >

              {/* مكان مخصص للصورة الشخصية للقناة */}
              <View
                style={[
                  styles.photoPlaceholder,
                  { backgroundColor: theme.accent },
                ]}
              >

                <Ionicons
                  name="camera"
                  size={35}
                  color="#FFFFFF"
                />

              </View>


              {/* حاوية حقل إدخال اسم القناة */}
              <View style={styles.nameContainer}>

                {/* حقل إدخال اسم القناة */}
                <TextInput

                  style={[
                    styles.nameInput,
                    {
                      color: theme.text,
                      borderBottomColor: theme.accent,
                    },
                  ]}

                  placeholder="Channel name"

                  placeholderTextColor={theme.placeholder}

                  // ربط الحقل بمتغير اسم القناة
                  value={channelName}

                  // تحديث الاسم أثناء الكتابة
                  onChangeText={setChannelName}

                  autoFocus={true}

                  // تحديد الحد الأقصى لطول الاسم
                  maxLength={50}

                  autoCorrect={false}

                  cursorColor={theme.accent}

                />


                {/* عرض عدد الأحرف المكتوبة */}
                <Text
                  style={[
                    styles.characterCount,
                    { color: theme.secondaryText },
                  ]}
                >
                  {channelName.length}/50
                </Text>

              </View>

            </View>


            {/* قسم إدخال وصف القناة */}
            <View
              style={[
                styles.descriptionSection,
                { backgroundColor: theme.card },
              ]}
            >

              {/* عنوان حقل الوصف */}
              <Text
                style={[
                  styles.sectionTitle,
                  { color: theme.accent },
                ]}
              >
                Description
              </Text>


              {/* حقل إدخال وصف القناة */}
              <TextInput

                style={[
                  styles.descriptionInput,
                  {
                    // تطبيق لون النص حسب المظهر
                    color: theme.text,

                    // تطبيق حجم الخط المختار
                    fontSize: fontSize,

                    // تعديل المسافة بين الأسطر
                    lineHeight: fontSize + 7,

                    // تغيير لون الخط السفلي
                    borderBottomColor: theme.border,
                  },
                ]}

                placeholder="Enter channel description"

                placeholderTextColor={theme.placeholder}

                value={description}

                onChangeText={setDescription}

                // السماح بالكتابة في أكثر من سطر
                multiline={true}

                // الحد الأقصى لطول الوصف
                maxLength={255}

                textAlignVertical="top"

                cursorColor={theme.accent}

              />


              {/* عرض عدد أحرف الوصف */}
              <Text
                style={[
                  styles.characterCount,
                  { color: theme.secondaryText },
                ]}
              >
                {description.length}/255
              </Text>

            </View>


            {/* قسم النص التوضيحي */}
            <View style={styles.infoSection}>

              {/* أيقونة المعلومات */}
              <Ionicons
                name="information-circle-outline"
                size={23}
                color={theme.secondaryText}
              />

              {/* توضيح وظيفة القنوات */}
              <Text
                style={[
                  styles.infoText,
                  { color: theme.secondaryText },
                ]}
              >
                Channels allow you to broadcast messages to a
                large audience.
              </Text>

            </View>


            {/* حاوية زر إنشاء القناة */}
            <View style={styles.buttonContainer}>

              {/* زر إنشاء القناة */}
              <TouchableOpacity

                style={[
                  styles.createButton,
                  {
                    // تطبيق اللون الرئيسي المختار
                    backgroundColor: theme.accent,
                  },

                  // تخفيف ظهور الزر عند تعطيله
                  !canCreate && styles.disabledButton,
                ]}

                onPress={handleCreateChannel}

                disabled={!canCreate}

                activeOpacity={0.8}

              >

                {/* أيقونة إنشاء القناة */}
                <Ionicons
                  name="megaphone-outline"
                  size={23}
                  color="#FFFFFF"
                />

                {/* تغيير النص أثناء تنفيذ عملية الإنشاء */}
                <Text style={styles.createButtonText}>
                  {isCreating ? 'Creating...' : 'Create Channel'}
                </Text>

              </TouchableOpacity>

            </View>

          </ScrollView>

        </KeyboardAvoidingView>

      </SafeAreaView>

    </View>

  );

}


// تنسيقات شاشة إنشاء القناة
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // الشريط العلوي
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    elevation: 4,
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
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 10,
  },

  // حاوية محتوى الشاشة
  body: {
    flex: 1,
  },

  // المحتوى القابل للتمرير
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 25,
  },

  // قسم اسم القناة والصورة
  channelSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 25,
  },

  // مكان الصورة الدائرية
  photoPlaceholder: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },

  // حاوية اسم القناة
  nameContainer: {
    flex: 1,
  },

  // حقل إدخال اسم القناة
  nameInput: {
    fontSize: 18,
    paddingVertical: 10,
    borderBottomWidth: 2,
  },

  // عداد الأحرف
  characterCount: {
    fontSize: 12,
    textAlign: 'right',
    marginTop: 6,
  },

  // قسم وصف القناة
  descriptionSection: {
    marginTop: 10,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  // عنوان قسم الوصف
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  // حقل كتابة الوصف
  descriptionInput: {
    minHeight: 110,
    maxHeight: 180,
    borderBottomWidth: 1,
    paddingVertical: 10,
  },

  // حاوية النص التوضيحي
  infoSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  // النص التوضيحي
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    marginLeft: 10,
  },

  // حاوية زر الإنشاء
  buttonContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },

  // تصميم زر إنشاء القناة
  createButton: {
    minHeight: 55,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // تخفيف ظهور الزر عند تعطيله
  disabledButton: {
    opacity: 0.45,
  },

  // النص الموجود داخل زر الإنشاء
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginLeft: 10,
  },

});