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
  Image,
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


// استيراد البيانات والدوال المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر والألوان وحجم الخط
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة المحادثة الجماعية
export default function GroupChatScreen({
  navigation,
  route
}) {

  // استقبال معرف المجموعة من الشاشة السابقة
  const { chatId } = route.params;

  // الحصول على ألوان المظهر الحالي وحجم الخط المختار
const { theme, fontSize } = useTheme();



  // الحصول على الدوال الخاصة بإدارة المحادثات
  // الحصول على بيانات المجموعات والدوال المشتركة
const {

  // قائمة المجموعات القديمة والجديدة
  groups,

  // استخراج رسائل المجموعة
  getChatMessages,

  // إرسال رسالة جديدة
  sendMessage,

  // تحديد الرسائل كمقروءة
  markAsRead

} = useChat();


  // البحث عن المجموعة المطلوبة باستخدام معرفها
  const group = groups.find(

    (item) => item.id === chatId

  );


  // استخراج الرسائل الخاصة بالمجموعة الحالية
  const chatMessages = getChatMessages(chatId);


  // تخزين النص الذي يكتبه المستخدم
  const [messageText, setMessageText] = useState('');


  // إنشاء مرجع للتحكم في قائمة الرسائل
  const flatListRef = useRef(null);


  // تخزين معرف آخر مجموعة تم فتحها
  const lastReadChat = useRef(null);


  // تحديد رسائل المجموعة كمقروءة عند فتحها
  useEffect(() => {

    // منع تكرار تحديث حالة القراءة للمجموعة نفسها
    if (lastReadChat.current !== chatId) {

      // حفظ معرف المجموعة الحالية
      lastReadChat.current = chatId;

      // تصفير عداد الرسائل غير المقروءة
      markAsRead(chatId);

    }

  }, [chatId, markAsRead]);


  // دالة التمرير إلى آخر رسالة
  const scrollToBottom = () => {

    // التأكد من وجود القائمة واحتوائها على رسائل
    if (flatListRef.current && chatMessages.length > 0) {

      // الانتقال إلى نهاية المحادثة
      flatListRef.current.scrollToEnd({
        animated: true
      });

    }

  };


  // دالة إرسال رسالة جديدة داخل المجموعة
  const handleSend = () => {

    // منع إرسال الرسائل الفارغة
    if (messageText.trim() === '') {
      return;
    }

    // إرسال الرسالة إلى المجموعة الحالية
    sendMessage(chatId, messageText);

    // تفريغ حقل الكتابة بعد الإرسال
    setMessageText('');

  };


// دالة الانتقال إلى شاشة معلومات المجموعة
const openGroupInfo = () => {

  // إرسال معرف المجموعة إلى شاشة المعلومات
  navigation.navigate('GroupInfo', {

    chatId: chatId

  });

};


  // دالة تصميم الرسالة داخل المجموعة
  const renderMessage = ({ item, index }) => {

    // إظهار التاريخ عند أول رسالة
    // أو عندما يختلف التاريخ عن الرسالة السابقة
    const showDate =
      index === 0 ||
      item.date !== chatMessages[index - 1].date;


    // استخدام مكون فقاعة الرسالة مع خصائص المجموعة
    return (

      <MessageBubble

        // تمرير بيانات الرسالة
        message={item}

        // تحديد أن المحادثة جماعية
        isGroup={true}

        // تحديد إمكانية إظهار فاصل التاريخ
        showDate={showDate}

      />

    );

  };


  // التعامل مع حالة عدم العثور على المجموعة
  if (!group) {

    return (

      <SafeAreaView style={styles.errorContainer}>

        {/* عرض رسالة تنبيه */}
        <Text>Group not found</Text>

        {/* السماح بالرجوع إلى الشاشة السابقة */}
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


  // حساب عدد أعضاء المجموعة
  const membersCount = group.members.length;


  // حساب عدد الأعضاء المتصلين حالياً
  const onlineCount = group.members.filter(

    (member) => member.status === 'online'

  ).length;


  // بداية تصميم واجهة المحادثة الجماعية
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


        {/* الضغط على بيانات المجموعة لفتح معلوماتها */}
        <TouchableOpacity
          style={styles.groupContainer}
          onPress={openGroupInfo}
          activeOpacity={0.8}
        >

          {/* التحقق من وجود صورة للمجموعة */}
{group.image ? (

  // عرض صورة المجموعة إذا كانت موجودة
  <Image
    source={group.image}
    style={styles.avatar}
    resizeMode="cover"
  />

) : (

  // عرض الأحرف الأولى في حالة عدم وجود صورة
  <View
    style={[
      styles.avatar,
      { backgroundColor: group.color }
    ]}
  >

    <Text style={styles.avatarText}>
      {group.avatar}
    </Text>

  </View>

)}


          {/* حاوية اسم المجموعة وعدد الأعضاء */}
          <View style={styles.groupInfo}>

            {/* عرض اسم المجموعة */}
            <Text
              style={styles.groupName}
              numberOfLines={1}
            >

              {group.name}

            </Text>


            {/* عرض عدد الأعضاء وعدد المتصلين */}
            <Text
              style={styles.membersText}
              numberOfLines={1}
            >

              {membersCount} members, {onlineCount} online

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

        // تحديد طريقة التعامل مع لوحة المفاتيح حسب النظام
        behavior={
          Platform.OS === 'ios' ? 'padding' : 'height'
        }
      >


        {/* عرض جميع رسائل المجموعة */}
        <FlatList

          // ربط القائمة بمرجع التحكم في التمرير
          ref={flatListRef}

          // تحديد مصدر بيانات الرسائل
          data={chatMessages}

          // إعطاء كل رسالة معرفاً فريداً
          keyExtractor={(item) => item.id}

          // استدعاء دالة تصميم الرسالة
          renderItem={renderMessage}

          // إخفاء مؤشر التمرير الجانبي
          showsVerticalScrollIndicator={false}

          // السماح بالضغط أثناء ظهور لوحة المفاتيح
          keyboardShouldPersistTaps="handled"

          // تنسيق منطقة الرسائل
          contentContainerStyle={styles.messagesList}

          // الانتقال إلى آخر رسالة عند إضافة رسالة جديدة
          onContentSizeChange={scrollToBottom}

          // الانتقال إلى آخر رسالة عند تغير مساحة القائمة
          onLayout={scrollToBottom}

          // عرض محتوى خاص عند عدم وجود رسائل
          ListEmptyComponent={

            <View style={styles.emptyContainer}>

              <Ionicons
                name="chatbubbles-outline"
                size={60}
                color="#789477"
              />

              <Text style={styles.emptyText}>
                No messages yet
              </Text>

            </View>

          }

        />


        {/* الشريط السفلي لإرسال الرسائل */}
        <View style={styles.inputContainer}>

          {/* تغيير خلفية صندوق الكتابة حسب المظهر الحالي */}
<View
  style={[
    styles.inputBox,
    { backgroundColor: theme.inputBackground },
  ]}
>

            {/* حقل إدخال الرسالة */}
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


// إنشاء تنسيقات شاشة المحادثة الجماعية
const styles = StyleSheet.create({

  // تنسيق الحاوية الرئيسية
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

  // ترتيب صورة المجموعة ومعلوماتها أفقياً
  groupContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  // تصميم الصورة الرمزية للمجموعة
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

  // تنسيق حاوية معلومات المجموعة
  groupInfo: {
    flex: 1,
    paddingRight: 10,
  },

  // تنسيق اسم المجموعة
  groupName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // تنسيق عدد الأعضاء والمتصلين
  membersText: {
    fontSize: 13,
    color: '#D5E8F5',
    marginTop: 3,
  },

  // تنسيق خلفية المحادثة
  chatBody: {
    flex: 1,
    backgroundColor: '#DCE8D5',
  },

  // تنسيق حاوية الرسائل
  messagesList: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingVertical: 10,
  },

  // تنسيق الحاوية السفلية للكتابة
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 7,
    paddingVertical: 7,
  },

  // تصميم الخلفية البيضاء لحقل الكتابة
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

  // تصميم زر الإرسال
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2AABEE',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },

  // تغيير لون الزر في حالة عدم وجود نص
  disabledButton: {
    backgroundColor: '#90BFD7',
  },

  // تنسيق الحاوية عند عدم وجود رسائل
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // تنسيق رسالة عدم وجود محادثات
  emptyText: {
    fontSize: 16,
    color: '#647A64',
    marginTop: 10,
  },

  // تنسيق شاشة عدم العثور على المجموعة
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  // تنسيق رابط العودة
  backLink: {
    color: '#2AABEE',
    fontSize: 16,
    marginTop: 15,
  },

});