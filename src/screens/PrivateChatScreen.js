// عرض صورة الشخص مع الاحتفاظ بالأحرف كخيار بديل
import ContactAvatar from '../components/ContactAvatar';
// استيراد React والأدوات اللازمة لإدارة الشاشة
import React, {
  useState,
  useEffect,
  useRef
} from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد مكون شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد مكون فقاعة الرسالة
import MessageBubble from '../components/MessageBubble';

// استيراد بيانات جهات الاتصال
import contacts from '../data/contacts';

// استيراد الدالة المسؤولة عن البيانات المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر والألوان وحجم الخط
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة المحادثة الخاصة
export default function PrivateChatScreen({
  navigation,
  route
}) {

  // استقبال معرف المحادثة من الشاشة السابقة
  const { chatId } = route.params;

  // الحصول على ألوان المظهر الحالي وحجم الخط المختار
const { theme, fontSize } = useTheme();

  // الحصول على الدوال والبيانات من Context
  const {
    chats,
    getChatMessages,
    sendMessage,
    markAsRead
  } = useChat();


  // البحث عن المحادثة الحالية باستخدام معرفها
  const chat = chats.find(

    (item) => item.id === chatId

  );


  // البحث عن بيانات الشخص للحصول على حالة الاتصال
  const contact = contacts.find(

    (item) => item.id === chatId

  );


  // استخراج الرسائل الخاصة بالمحادثة الحالية فقط
  const chatMessages = getChatMessages(chatId);


  // تخزين النص الذي يكتبه المستخدم
  const [messageText, setMessageText] = useState('');


  // إنشاء مرجع للتحكم في قائمة الرسائل
  const flatListRef = useRef(null);


  // حفظ معرف آخر محادثة تم تحديد رسائلها كمقروءة
  const lastReadChat = useRef(null);


  // تنفيذ الكود عند فتح المحادثة أو تغيير معرفها
  useEffect(() => {

    // منع تكرار تحديث حالة القراءة للمحادثة نفسها
    if (lastReadChat.current !== chatId) {

      // حفظ معرف المحادثة الحالية
      lastReadChat.current = chatId;

      // تحديد الرسائل الواردة كمقروءة
      markAsRead(chatId);

    }

  }, [chatId, markAsRead]);


  // دالة الانتقال إلى آخر رسالة
  const scrollToBottom = () => {

    // التأكد من وجود قائمة رسائل قبل التمرير
    if (flatListRef.current && chatMessages.length > 0) {

      // الانتقال إلى نهاية القائمة
      flatListRef.current.scrollToEnd({
        animated: true
      });

    }

  };


  // دالة إرسال الرسالة
  const handleSend = () => {

    // منع إرسال رسالة فارغة أو تحتوي على مسافات فقط
    if (messageText.trim() === '') {
      return;
    }

    // إرسال الرسالة باستخدام الدالة الموجودة في Context
    sendMessage(chatId, messageText);

    // تفريغ حقل الكتابة بعد إرسال الرسالة
    setMessageText('');

  };


  // دالة الانتقال إلى الملف الشخصي للمستخدم
const openProfile = () => {

  // إرسال معرف المحادثة إلى شاشة الملف الشخصي
  navigation.navigate('ContactProfile', {

    chatId: chatId

  });

};


  // التعامل مع عدم العثور على المحادثة
  if (!chat) {

    return (

      <SafeAreaView style={styles.errorContainer}>

        <Text>Chat not found</Text>

        {/* السماح للمستخدم بالرجوع */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >

          <Text style={styles.backLink}>
            Go Back
          </Text>

        </TouchableOpacity>

      </SafeAreaView>

    );

  }


  // بداية تصميم واجهة المحادثة
  return (

    <SafeAreaView
  // تطبيق اللون الرئيسي المختار على الحاوية
  style={[
    styles.container,
    { backgroundColor: theme.accent },
  ]}
>

      {/* جعل أيقونات شريط الحالة بيضاء */}
      <StatusBar style="light" />


      {/* الشريط العلوي بلون المستخدم المختار */}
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
            size={26}
            color="#FFFFFF"
          />

        </TouchableOpacity>


        {/* الضغط على بيانات الشخص لفتح ملفه الشخصي */}
        <TouchableOpacity
          style={styles.profileContainer}
          onPress={openProfile}
          activeOpacity={0.8}
        >

          {/* عرض الصورة الرمزية للشخص */}
          <View
            style={[
              styles.avatar,
              { backgroundColor: chat.color }
            ]}
          >

            {/* عرض الأحرف الأولى من اسم الشخص */}
            <ContactAvatar person={chat} fallback={<Text style={styles.avatarText}>
              {chat.avatar}
            </Text>} />

          </View>


          {/* عرض اسم الشخص وحالة الاتصال */}
          <View style={styles.profileInfo}>

            {/* اسم الشخص */}
            <Text
              style={styles.name}
              numberOfLines={1}
            >

              {chat.name}

            </Text>


            {/* حالة الاتصال */}
            <Text
              style={styles.status}
              numberOfLines={1}
            >

              {contact?.status || 'last seen recently'}

            </Text>

          </View>

        </TouchableOpacity>

      </View>


      {/* التحكم في الواجهة عند ظهور لوحة المفاتيح */}
      <KeyboardAvoidingView
        // تغيير خلفية المحادثة حسب الوضع الفاتح أو الداكن
style={[
  styles.chatBody,
  { backgroundColor: theme.chatBackground },
]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >

        {/* عرض قائمة الرسائل الخاصة بالمحادثة */}
        <FlatList

          // ربط القائمة بالمرجع للتحكم في التمرير
          ref={flatListRef}

          // تحديد مصدر بيانات الرسائل
          data={chatMessages}

          // تحديد معرف فريد لكل رسالة
          keyExtractor={(item) => item.id}

          // إخفاء مؤشر التمرير الجانبي
          showsVerticalScrollIndicator={false}

          // السماح بالضغط أثناء ظهور لوحة المفاتيح
          keyboardShouldPersistTaps="handled"

          // تنسيق الحاوية الداخلية للرسائل
          contentContainerStyle={styles.messagesList}

          // الانتقال لآخر رسالة عند تغير حجم المحتوى
          onContentSizeChange={scrollToBottom}

          // الانتقال لآخر رسالة عند تغير مساحة القائمة
          onLayout={scrollToBottom}

          // استخدام مكون فقاعة الرسالة
          renderItem={({ item }) => (

            <MessageBubble

              // تمرير بيانات الرسالة إلى المكون
              message={item}

            />

          )}

          // عرض نص عند عدم وجود رسائل
          ListEmptyComponent={

            <View style={styles.emptyContainer}>

              <Text style={styles.emptyText}>
                No messages yet
              </Text>

            </View>

          }

        />


        {/* الشريط السفلي الخاص بكتابة الرسائل */}
        <View style={styles.inputContainer}>

          {/* تغيير خلفية صندوق الكتابة حسب المظهر الحالي */}
<View
  style={[
    styles.inputBox,
    { backgroundColor: theme.inputBackground },
  ]}
>

            {/* حقل إدخال الرسائل */}
<TextInput
  // تطبيق لون النص وحجم الخط المختار
  style={[
    styles.input,
    {
      color: theme.text,
      fontSize: fontSize,
    },
  ]}

  // النص الإرشادي عند عدم كتابة رسالة
  placeholder="Message"

  // تغيير لون النص الإرشادي حسب المظهر
  placeholderTextColor={theme.placeholder}

  // تخزين النص الذي يكتبه المستخدم
  value={messageText}
  onChangeText={setMessageText}

  // السماح بكتابة رسالة متعددة الأسطر
  multiline={true}

  // تطبيق اللون المختار على مؤشر الكتابة
  cursorColor={theme.accent}
/>

          </View>


          {/* زر إرسال الرسائل */}
<TouchableOpacity
  style={[
    styles.sendButton,
    {
      // تطبيق اللون الرئيسي الذي اختاره المستخدم
      backgroundColor: theme.accent,

      // تخفيف ظهور الزر عندما يكون الحقل فارغاً
      opacity: messageText.trim() === '' ? 0.45 : 1,
    },
  ]}

  // تنفيذ عملية إرسال الرسالة
  onPress={handleSend}

  // منع إرسال الرسائل الفارغة
  disabled={messageText.trim() === ''}

  // تأثير الضغط على الزر
  activeOpacity={0.7}
>
  {/* أيقونة إرسال الرسالة */}
  <Ionicons
    name="send"
    size={23}
    color="#FFFFFF"
  />
</TouchableOpacity>

        </View>

      </KeyboardAvoidingView>

    </SafeAreaView>

  );

}


// إنشاء تنسيقات شاشة المحادثة الخاصة
const styles = StyleSheet.create({

  // الحاوية الرئيسية للشاشة
  container: {
    flex: 1,
    backgroundColor: '#517DA2',
  },

  // تصميم الشريط العلوي
  header: {
    height: 62,
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    elevation: 4,
  },

  // تنسيق زر الرجوع
  backButton: {
    width: 42,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ترتيب الصورة الرمزية ومعلومات الشخص
  profileContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  // تصميم الصورة الرمزية الدائرية
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 21.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  // تنسيق الأحرف داخل الصورة الرمزية
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // تنسيق حاوية معلومات المستخدم
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  // تنسيق اسم المستخدم
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // تنسيق حالة الاتصال
  status: {
    fontSize: 13,
    color: '#D5E8F5',
    marginTop: 3,
  },

  // خلفية منطقة المحادثة
  chatBody: {
    flex: 1,
    backgroundColor: '#DCE8D5',
  },

  // تنسيق قائمة الرسائل
  messagesList: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingVertical: 10,
  },

  // تنسيق الحاوية السفلية لكتابة الرسائل
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 7,
    paddingVertical: 7,
  },

  // تنسيق الخلفية البيضاء لحقل الإدخال
  inputBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    marginRight: 7,
    paddingHorizontal: 15,
    minHeight: 48,
    justifyContent: 'center',
    elevation: 2,
  },

  // تنسيق حقل كتابة الرسالة
  input: {
    fontSize: 17,
    color: '#222222',
    paddingVertical: 10,
    maxHeight: 120,
  },

  // تصميم زر الإرسال الدائري
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2AABEE',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },

  // تغيير لون الزر عندما يكون الحقل فارغاً
  disabledButton: {
    backgroundColor: '#90BFD7',
  },

  // تنسيق الحاوية عند عدم وجود رسائل
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // تنسيق النص عند عدم وجود رسائل
  emptyText: {
    fontSize: 15,
    color: '#647A64',
  },

  // تنسيق شاشة عدم العثور على المحادثة
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  // تنسيق رابط الرجوع
  backLink: {
    color: '#2AABEE',
    fontSize: 16,
    marginTop: 15,
  },

});