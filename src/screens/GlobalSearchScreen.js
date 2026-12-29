// عرض صورة الشخص مع الاحتفاظ بالأحرف كخيار بديل
import ContactAvatar from '../components/ContactAvatar';
// استيراد React و useState لإدارة نص البحث
import React, { useState } from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SectionList,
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

// استيراد مكون المحادثة لإعادة استخدامه
import ChatItem from '../components/ChatItem';


// إنشاء المكون الرئيسي لشاشة البحث
export default function GlobalSearchScreen({ navigation }) {

  // الحصول على المحادثات والرسائل
  const { chats, messages } = useChat();

  // الحصول على إعدادات المظهر وحجم الخط
  const { theme, fontSize } = useTheme();

  // تخزين النص الذي يكتبه المستخدم
  const [searchText, setSearchText] = useState('');


  // إزالة المسافات الزائدة وتحويل النص إلى أحرف صغيرة
  const query = searchText.trim().toLowerCase();


  // البحث داخل أسماء المحادثات والمجموعات والقنوات
  const filteredChats = query
    ? chats.filter((chat) =>
        chat.name.toLowerCase().includes(query)
      )
    : [];


  // البحث داخل محتوى الرسائل وعناوين المنشورات
  const filteredMessages = query
    ? messages.filter((message) => {

        // استخراج محتوى الرسالة
        const text = (message.text || '').toLowerCase();

        // استخراج عنوان المنشور إذا كان موجوداً
        const title = (message.title || '').toLowerCase();

        // التحقق من وجود كلمة البحث داخل النص أو العنوان
        return text.includes(query) || title.includes(query);

      })
    : [];


  // إنشاء مصفوفة أقسام نتائج البحث
  const sections = [];


  // إضافة قسم المحادثات عند وجود نتائج
  if (filteredChats.length > 0) {

    sections.push({
      title: 'Chats',
      data: filteredChats,
    });

  }


  // إضافة قسم الرسائل عند وجود نتائج
  if (filteredMessages.length > 0) {

    sections.push({
      title: 'Messages',
      data: filteredMessages,
    });

  }


  // فتح المحادثة المناسبة عند الضغط على نتيجة البحث
  const openChat = (chat) => {

    // الانتقال إلى المحادثة الخاصة
    if (chat.type === 'private') {

      navigation.navigate('PrivateChat', {
        chatId: chat.id,
      });

    }

    // الانتقال إلى المحادثة الجماعية
    else if (chat.type === 'group') {

      navigation.navigate('GroupChat', {
        chatId: chat.id,
      });

    }

    // الانتقال إلى القناة
    else if (chat.type === 'channel') {

      navigation.navigate('ChannelFeed', {
        chatId: chat.id,
      });

    }

  };


  // دالة تصميم كل نتيجة من نتائج البحث
  const renderResult = ({ item, section }) => {

    // استخدام مكون المحادثة إذا كانت النتيجة محادثة
    if (section.title === 'Chats') {

      return (

        <ChatItem
          chat={item}
          onPress={() => openChat(item)}
        />

      );

    }


    // البحث عن المحادثة التي تنتمي إليها الرسالة
    const chat = chats.find(
      (chat) => chat.id === item.chatId
    );


    // تجاهل الرسالة عند عدم العثور على المحادثة
    if (!chat) {
      return null;
    }


    // التحقق من وجود كلمة البحث داخل عنوان المنشور
    const titleMatches =
      (item.title || '').toLowerCase().includes(query);


    // تصميم نتيجة البحث الخاصة بالرسائل
    return (

      <TouchableOpacity

        style={[
          styles.messageContainer,
          { backgroundColor: theme.background },
        ]}

        onPress={() => openChat(chat)}

        activeOpacity={0.7}

      >

        {/* عرض الصورة الرمزية للمحادثة */}
        <View
          style={[
            styles.avatar,
            { backgroundColor: chat.color },
          ]}
        >

          <ContactAvatar person={chat} fallback={<Text style={styles.avatarText}>
            {chat.avatar}
          </Text>} />

        </View>


        {/* حاوية معلومات الرسالة */}
        <View
          style={[
            styles.messageInfo,
            { borderBottomColor: theme.border },
          ]}
        >

          {/* الصف العلوي للاسم والتوقيت */}
          <View style={styles.messageHeader}>

            {/* عرض اسم المحادثة */}
            <Text
              style={[
                styles.chatName,
                { color: theme.text },
              ]}
              numberOfLines={1}
            >
              {chat.name}
            </Text>


            {/* عرض توقيت الرسالة */}
            <Text
              style={[
                styles.time,
                { color: theme.secondaryText },
              ]}
            >
              {item.time}
            </Text>

          </View>


          {/* عرض عنوان المنشور عند مطابقته للبحث */}
          {titleMatches && !!item.title && (

            <Text
              style={[
                styles.postTitle,
                {
                  color: theme.accent,
                  fontSize: fontSize,
                },
              ]}
              numberOfLines={2}
            >
              {item.title}
            </Text>

          )}


          {/* عرض محتوى الرسالة المطابقة للبحث */}
          {!!item.text && (

            <Text
              style={[
                styles.messageText,
                {
                  color: theme.secondaryText,
                  fontSize: fontSize,
                  lineHeight: fontSize + 6,
                },
              ]}
              numberOfLines={2}
            >
              {item.text}
            </Text>

          )}

        </View>

      </TouchableOpacity>

    );

  };


  // بداية تصميم واجهة شاشة البحث
  return (

    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >

      {/* جعل أيقونات شريط الحالة بيضاء */}
      <StatusBar style="light" />


      {/* تطبيق اللون الرئيسي على المنطقة العلوية */}
      <SafeAreaView
        edges={['top', 'left', 'right']}
        style={{ backgroundColor: theme.accent }}
      >

        {/* الشريط العلوي للبحث */}
        <View
          style={[
            styles.header,
            { backgroundColor: theme.accent },
          ]}
        >

          {/* زر الرجوع */}
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
          >

            <Ionicons
              name="arrow-back"
              size={26}
              color="#FFFFFF"
            />

          </TouchableOpacity>


          {/* حقل إدخال نص البحث */}
          <TextInput

            style={[
              styles.searchInput,
              {
                backgroundColor: theme.inputBackground,
                color: theme.text,
              },
            ]}

            placeholder="Search"

            placeholderTextColor={theme.placeholder}

            // ربط الحقل بمتغير البحث
            value={searchText}

            // تحديث النص عند كتابة أي حرف
            onChangeText={setSearchText}

            // فتح لوحة المفاتيح تلقائياً
            autoFocus={true}

            // منع تحويل أول حرف إلى حرف كبير
            autoCapitalize="none"

            // تعطيل التصحيح التلقائي
            autoCorrect={false}

            // تطبيق اللون المختار على مؤشر الكتابة
            cursorColor={theme.accent}

          />


          {/* إظهار زر مسح البحث عند وجود نص */}
          {searchText.length > 0 && (

            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => setSearchText('')}
            >

              <Ionicons
                name="close"
                size={26}
                color="#FFFFFF"
              />

            </TouchableOpacity>

          )}

        </View>

      </SafeAreaView>


      {/* الحاوية الرئيسية لنتائج البحث */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={[
          styles.body,
          { backgroundColor: theme.background },
        ]}
      >

        {/* عرض التعليمات عندما يكون البحث فارغاً */}
        {query === '' ? (

          <View style={styles.emptyContainer}>

            <Ionicons
              name="search-outline"
              size={85}
              color={theme.secondaryText}
            />

            <Text
              style={[
                styles.emptyText,
                { color: theme.secondaryText },
              ]}
            >
              Search for chats and messages
            </Text>

          </View>

        ) : (

          // عرض نتائج البحث عند كتابة نص
          <SectionList

            // تحديد أقسام نتائج البحث
            sections={sections}

            // تحديد معرف فريد لكل نتيجة
            keyExtractor={(item) => String(item.id)}

            // استدعاء دالة تصميم النتائج
            renderItem={renderResult}

            // تحديث المظهر عند تغيير الإعدادات
            extraData={theme}

            // إخفاء مؤشر التمرير
            showsVerticalScrollIndicator={false}

            // السماح بالضغط أثناء ظهور لوحة المفاتيح
            keyboardShouldPersistTaps="handled"

            // تعطيل تثبيت عناوين الأقسام
            stickySectionHeadersEnabled={false}

            contentContainerStyle={styles.listContent}

            // تصميم عنوان كل قسم
            renderSectionHeader={({ section }) => (

              <View
                style={[
                  styles.sectionHeader,
                  {
                    backgroundColor: theme.secondaryBackground,
                  },
                ]}
              >

                <Text
                  style={[
                    styles.sectionTitle,
                    { color: theme.accent },
                  ]}
                >
                  {section.title}
                </Text>

              </View>

            )}

            // عرض رسالة عند عدم وجود نتائج مطابقة
            ListEmptyComponent={

              <View style={styles.emptyContainer}>

                <Ionicons
                  name="search-outline"
                  size={85}
                  color={theme.secondaryText}
                />

                <Text
                  style={[
                    styles.emptyText,
                    { color: theme.secondaryText },
                  ]}
                >
                  No results found
                </Text>

              </View>

            }

          />

        )}

      </SafeAreaView>

    </View>

  );

}


// إنشاء تنسيقات شاشة البحث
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
    paddingVertical: 6,
    elevation: 4,
  },

  // أزرار الرجوع ومسح البحث
  headerButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // تصميم حقل البحث
  searchInput: {
    flex: 1,
    fontSize: 17,
    marginHorizontal: 5,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 22,
  },

  // حاوية نتائج البحث
  body: {
    flex: 1,
  },

  // السماح للقائمة بملء الشاشة
  listContent: {
    flexGrow: 1,
  },

  // خلفية عناوين الأقسام
  sectionHeader: {
    paddingHorizontal: 15,
    paddingVertical: 9,
  },

  // نص عناوين الأقسام
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },

  // حاوية نتيجة الرسالة
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
  },

  // تصميم الصورة الرمزية
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  // الأحرف داخل الصورة الرمزية
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // معلومات الرسالة
  messageInfo: {
    flex: 1,
    paddingVertical: 15,
    paddingRight: 12,
    borderBottomWidth: 0.5,
  },

  // ترتيب الاسم والتوقيت
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  // اسم المحادثة
  chatName: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    marginRight: 10,
  },

  // توقيت الرسالة
  time: {
    fontSize: 12,
  },

  // عنوان المنشور المطابق للبحث
  postTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },

  // محتوى الرسالة
  messageText: {
    fontWeight: '400',
  },

  // توسيط المحتوى عند عدم وجود نتائج
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  // النص الإرشادي
  emptyText: {
    fontSize: 17,
    marginTop: 15,
    textAlign: 'center',
  },

});