// استيراد React والأدوات اللازمة لإدارة الشاشة
import React, { useEffect, useRef } from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد مكون المنشور
import ChannelPost from '../components/ChannelPost';

// استيراد البيانات والدوال المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر وحجم الخط
import { useTheme } from '../context/ThemeContext';


// إنشاء الشاشة الرئيسية للقناة
export default function ChannelFeedScreen({ navigation, route }) {

  // استقبال معرف القناة
  const { chatId } = route.params;

  // الحصول على إعدادات المظهر الحالية
  const { theme, fontSize, isDarkMode } = useTheme();

  // الحصول على البيانات والدوال المشتركة
  const {
    chats,
    channels,
    getChatMessages,
    markAsRead,
    toggleMute,
  } = useChat();


  // البحث عن القناة الحالية
  const channel = channels.find(
    (item) => item.id === chatId
  );

  // استخراج المحادثة لمعرفة حالة الإشعارات
  const chat = chats.find(
    (item) => item.id === chatId
  );

  // استخراج منشورات القناة الحالية
  const channelPosts = getChatMessages(chatId);


  // إنشاء مرجع للتحكم في قائمة المنشورات
  const flatListRef = useRef(null);

  // حفظ معرف آخر قناة تمت قراءتها
  const lastReadChannel = useRef(null);

  // منع التمرير المتكرر بعد كل تفاعل
  const hasScrolled = useRef(false);


  // تحديد منشورات القناة كمقروءة عند فتحها
  useEffect(() => {

    if (chat && channel && lastReadChannel.current !== chatId) {

      lastReadChannel.current = chatId;

      // تصفير عدد المنشورات غير المقروءة
      markAsRead(chatId);

    }

  }, [chatId, markAsRead, chat, channel]);


  // إعادة السماح بالتمرير عند تغيير القناة
  useEffect(() => {

    hasScrolled.current = false;

  }, [chatId]);


  // الانتقال إلى آخر منشور عند فتح القناة
  const scrollToLatestPost = () => {

    if (
      flatListRef.current &&
      channelPosts.length > 0 &&
      !hasScrolled.current
    ) {

      hasScrolled.current = true;

      flatListRef.current.scrollToEnd({
        animated: false,
      });

    }

  };


  // الانتقال إلى شاشة معلومات القناة
  const openChannelInfo = () => {

    navigation.navigate('ChannelInfo', {
      chatId: chatId,
    });

  };


  // التحكم في كتم إشعارات القناة
  const handleMute = () => {

    toggleMute(chatId);

  };


  // تصميم كل منشور داخل القائمة
  const renderPost = ({ item, index }) => {

    // عرض التاريخ عند أول منشور أو تغير التاريخ
    const showDate =
      index === 0 ||
      item.date !== channelPosts[index - 1].date;

    return (

      <View>

        {/* فاصل التاريخ حسب المظهر الحالي */}
        {showDate && !!item.date && (

          <View
            style={[
              styles.dateContainer,
              {
                backgroundColor: theme.dateBackground,
              },
            ]}
          >

            <Text
              style={[
                styles.dateText,
                { color: theme.dateText },
              ]}
            >
              {item.date}
            </Text>

          </View>

        )}


        {/* عرض المنشور باستخدام المكون المشترك */}
        <ChannelPost
          post={item}
          channelName={channel.name}
        />

      </View>

    );

  };


  // التعامل مع عدم العثور على القناة
  if (!channel || !chat) {

    return (

      <SafeAreaView
        style={[
          styles.errorContainer,
          { backgroundColor: theme.background },
        ]}
      >

        <StatusBar style={isDarkMode ? 'light' : 'dark'} />

        <Text style={{ color: theme.text, fontSize }}>
          Channel not found
        </Text>

        {/* زر الرجوع إلى الشاشة السابقة */}
        <TouchableOpacity onPress={() => navigation.goBack()}>

          <Text
            style={[
              styles.backLink,
              { color: theme.accent },
            ]}
          >
            Go Back
          </Text>

        </TouchableOpacity>

      </SafeAreaView>

    );

  }


  // بداية تصميم واجهة القناة
  return (

    <View
      style={[
        styles.container,
        { backgroundColor: theme.card },
      ]}
    >

      {/* تحديد لون أيقونات شريط الحالة */}
      <StatusBar style="light" />


      {/* المنطقة العلوية باللون الذي اختاره المستخدم */}
      <SafeAreaView
        edges={['top', 'left', 'right']}
        style={{ backgroundColor: theme.accent }}
      >

        {/* الشريط العلوي للقناة */}
        <View
          style={[
            styles.header,
            { backgroundColor: theme.accent },
          ]}
        >

          {/* زر الرجوع */}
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


          {/* فتح معلومات القناة عند الضغط على اسمها */}
          <TouchableOpacity
            style={styles.channelContainer}
            onPress={openChannelInfo}
            activeOpacity={0.8}
          >

            {/* عرض صورة القناة أو الأحرف الأولى */}
            {channel.image ? (

              <Image
                source={channel.image}
                style={styles.avatar}
                resizeMode="cover"
              />

            ) : (

              <View
                style={[
                  styles.avatar,
                  styles.defaultAvatar,
                  { backgroundColor: channel.color },
                ]}
              >

                <Text style={styles.avatarText}>
                  {channel.avatar}
                </Text>

              </View>

            )}


            {/* اسم القناة وعدد المشتركين */}
            <View style={styles.channelInfo}>

              <Text
                style={styles.channelName}
                numberOfLines={1}
              >
                {channel.name}
              </Text>

              <Text style={styles.subscribers}>
                {channel.subscribers.toLocaleString('en-US')}
                {' '}subscribers
              </Text>

            </View>


            {/* إظهار أيقونة الكتم عند تعطيل الإشعارات */}
            {chat.muted && (

              <Ionicons
                name="notifications-off"
                size={20}
                color="#FFFFFF"
              />

            )}

          </TouchableOpacity>

        </View>

      </SafeAreaView>


      {/* حماية المحتوى من أزرار النظام السفلية */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={[
          styles.body,
          { backgroundColor: theme.card },
        ]}
      >

        {/* خلفية منشورات القناة حسب الوضع الحالي */}
        <View
          style={[
            styles.body,
            { backgroundColor: theme.chatBackground },
          ]}
        >

          {/* عرض قائمة المنشورات */}
          <FlatList

            // ربط القائمة بالمرجع الخاص بالتمرير
            ref={flatListRef}

            // بيانات المنشورات
            data={channelPosts}

            // تحديد معرف فريد لكل منشور
            keyExtractor={(item) => String(item.id)}

            // تصميم المنشورات
            renderItem={renderPost}

            // تحديث القائمة عند تغيير المظهر
            extraData={theme}

            // إخفاء مؤشر التمرير
            showsVerticalScrollIndicator={false}

            // الانتقال لآخر منشور عند فتح القناة
            onContentSizeChange={scrollToLatestPost}

            // تنسيق القائمة الداخلية
            contentContainerStyle={styles.postsList}

            // عرض رسالة عند عدم وجود منشورات
            ListEmptyComponent={

              <View style={styles.emptyContainer}>

                <Ionicons
                  name="megaphone-outline"
                  size={75}
                  color={theme.secondaryText}
                />

                <Text
                  style={[
                    styles.emptyText,
                    {
                      color: theme.secondaryText,
                      fontSize: fontSize,
                    },
                  ]}
                >
                  No posts yet
                </Text>

              </View>

            }

          />


          {/* الشريط السفلي للتحكم بإشعارات القناة */}
          <TouchableOpacity
            style={[
              styles.muteButton,
              {
                backgroundColor: theme.card,
                borderTopColor: theme.border,
              },
            ]}
            onPress={handleMute}
            activeOpacity={0.7}
          >

            {/* تغيير الأيقونة حسب حالة الإشعارات */}
            <Ionicons
              name={
                chat.muted
                  ? 'notifications-outline'
                  : 'notifications-off-outline'
              }
              size={22}
              color={theme.accent}
            />

            {/* تغيير النص حسب حالة الإشعارات */}
            <Text
              style={[
                styles.muteText,
                { color: theme.accent },
              ]}
            >
              {chat.muted ? 'UNMUTE' : 'MUTE'}
            </Text>

          </TouchableOpacity>

        </View>

      </SafeAreaView>

    </View>

  );

}


// تنسيقات شاشة القناة
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // الشريط العلوي
  header: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    elevation: 4,
  },

  // زر الرجوع
  backButton: {
    width: 42,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ترتيب صورة القناة ومعلوماتها أفقياً
  channelContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 12,
  },

  // الصورة الدائرية للقناة
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 21.5,
    marginRight: 12,
  },

  // توسيط الأحرف عند عدم وجود صورة
  defaultAvatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // الأحرف الأولى من اسم القناة
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // حاوية معلومات القناة
  channelInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  // اسم القناة
  channelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // عدد المشتركين
  subscribers: {
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: 3,
  },

  // حاوية المنشورات
  body: {
    flex: 1,
  },

  // قائمة المنشورات
  postsList: {
    flexGrow: 1,
    paddingVertical: 10,
  },

  // فاصل التاريخ
  dateContainer: {
    alignSelf: 'center',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
    marginVertical: 10,
  },

  // نص التاريخ
  dateText: {
    fontSize: 13,
    fontWeight: '500',
  },

  // زر كتم الإشعارات
  muteButton: {
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 0.5,
  },

  // نص زر كتم الإشعارات
  muteText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },

  // حاوية القناة الفارغة
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // رسالة عدم وجود منشورات
  emptyText: {
    marginTop: 15,
  },

  // شاشة الخطأ
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // رابط الرجوع
  backLink: {
    fontSize: 16,
    marginTop: 15,
  },

});