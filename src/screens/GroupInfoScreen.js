// استيراد مكتبة React
import React from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Switch,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد مكون جهة الاتصال
import ContactItem from '../components/ContactItem';

// استيراد البيانات والدوال المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر وحجم الخط
import { useTheme } from '../context/ThemeContext';


// إنشاء شاشة معلومات المجموعة
export default function GroupInfoScreen({ navigation, route }) {

  // استقبال معرف المجموعة
  const { chatId } = route.params;

  // الحصول على الألوان وحجم الخط والوضع الحالي
  const { theme, fontSize, isDarkMode } = useTheme();

  // الحصول على بيانات المحادثات والمجموعات
  const {
    chats,
    groups,
    toggleMute,
  } = useChat();


  // البحث عن بيانات المجموعة المطلوبة
  const group = groups.find(
    (item) => item.id === chatId
  );

  // استخراج المحادثة لمعرفة حالة الإشعارات
  const chat = chats.find(
    (item) => item.id === chatId
  );


  // التعامل مع عدم العثور على المجموعة
  if (!group || !chat) {

    return (

      <SafeAreaView
        style={[
          styles.errorContainer,
          { backgroundColor: theme.background },
        ]}
      >

        <StatusBar style={isDarkMode ? 'light' : 'dark'} />

        <Text style={{ color: theme.text, fontSize }}>
          Group not found
        </Text>

        {/* العودة إلى الشاشة السابقة */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >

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


  // حساب العدد الإجمالي لأعضاء المجموعة
  const membersCount = group.members.length;

  // حساب عدد الأعضاء المتصلين حالياً
  const onlineCount = group.members.filter(
    (member) => member.status === 'online'
  ).length;


  // فتح الوسائط المشتركة للمجموعة
  const openSharedMedia = () => {

    navigation.navigate('SharedMedia', {
      chatId: chatId,
    });

  };


  // تغيير حالة إشعارات المجموعة
  const handleNotifications = () => {

    toggleMute(chatId);

  };


  // فتح الملف الشخصي لعضو المجموعة
  const openMemberProfile = (member) => {

    // منع فتح ملف المستخدم الحالي
    if (member.id === 'me') {
      return;
    }

    // الانتقال إلى الملف الشخصي للعضو
    navigation.navigate('ContactProfile', {

      chatId: member.id,

      // توضيح أن المستخدم وصل من المجموعة
      fromGroup: true,

    });

  };


  // تصميم الجزء العلوي من معلومات المجموعة
  const renderGroupHeader = () => {

    return (

      <View>

        {/* قسم اسم المجموعة وصورتها */}
        <View
          style={[
            styles.profileSection,
            { backgroundColor: theme.accent },
          ]}
        >

          {/* التحقق من وجود صورة للمجموعة */}
          {group.image ? (

            <Image
              source={group.image}
              style={styles.groupImage}
              resizeMode="cover"
            />

          ) : (

            // عرض الأحرف الأولى عند عدم وجود صورة
            <View
              style={[
                styles.groupImage,
                styles.defaultAvatar,
                { backgroundColor: group.color },
              ]}
            >

              <Text style={styles.avatarText}>
                {group.avatar}
              </Text>

            </View>

          )}


          {/* اسم المجموعة وعدد أعضائها */}
          <View style={styles.groupInfo}>

            <Text style={styles.groupName}>
              {group.name}
            </Text>

            <Text style={styles.membersCount}>
              {membersCount} members, {onlineCount} online
            </Text>

          </View>

        </View>


        {/* قسم وصف المجموعة */}
        <View
          style={[
            styles.infoSection,
            { backgroundColor: theme.card },
          ]}
        >

          {/* زر العودة إلى المحادثة الجماعية */}
          <TouchableOpacity

            style={[
              styles.messageButton,
              { backgroundColor: theme.accent },
            ]}

            onPress={() => navigation.goBack()}

            activeOpacity={0.8}

          >

            <Ionicons
              name="chatbubble"
              size={25}
              color="#FFFFFF"
            />

          </TouchableOpacity>


          {/* عنوان قسم المعلومات */}
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.accent },
            ]}
          >
            Info
          </Text>


          {/* عرض وصف المجموعة بحجم الخط المختار */}
          <Text
            style={[
              styles.description,
              {
                color: theme.text,
                fontSize: fontSize,
                lineHeight: fontSize + 8,
              },
            ]}
          >
            {group.description}
          </Text>


          {/* توضيح نوع المعلومة */}
          <Text
            style={[
              styles.descriptionLabel,
              { color: theme.secondaryText },
            ]}
          >
            Description
          </Text>

        </View>


        {/* فاصل بين الأقسام */}
        <View style={styles.separator} />


        {/* قسم التحكم بالإشعارات */}
        <View
          style={[
            styles.notificationSection,
            { backgroundColor: theme.card },
          ]}
        >

          {/* تغيير أيقونة الإشعارات حسب حالة الكتم */}
          <Ionicons
            name={
              chat.muted
                ? 'notifications-off-outline'
                : 'notifications-outline'
            }
            size={25}
            color={theme.secondaryText}
          />


          {/* عنوان الإشعارات وحالتها */}
          <View style={styles.notificationInfo}>

            <Text
              style={[
                styles.infoTitle,
                { color: theme.text },
              ]}
            >
              Notifications
            </Text>

            <Text
              style={[
                styles.infoSubtitle,
                { color: theme.secondaryText },
              ]}
            >
              {chat.muted ? 'Off' : 'On'}
            </Text>

          </View>


          {/* مفتاح تشغيل وإيقاف الإشعارات */}
          <Switch

            // تحديد حالة المفتاح
            value={!chat.muted}

            onValueChange={handleNotifications}

            // تغيير لون مسار المفتاح حسب المظهر
            trackColor={{
              false: isDarkMode ? '#52616F' : '#CCCCCC',
              true: theme.accent + '80',
            }}

            // تحديد لون الدائرة المتحركة
            thumbColor={
              chat.muted
                ? (isDarkMode ? '#B0BEC5' : '#EEEEEE')
                : theme.accent
            }

          />

        </View>


        {/* فاصل بين الأقسام */}
        <View style={styles.separator} />


        {/* زر الانتقال إلى الوسائط المشتركة */}
        <TouchableOpacity

          style={[
            styles.mediaSection,
            { backgroundColor: theme.card },
          ]}

          onPress={openSharedMedia}

          activeOpacity={0.7}

        >

          {/* أيقونة الوسائط */}
          <Ionicons
            name="images-outline"
            size={25}
            color={theme.secondaryText}
          />

          {/* عنوان الوسائط المشتركة */}
          <Text
            style={[
              styles.mediaText,
              { color: theme.text },
            ]}
          >
            Shared Media
          </Text>

          {/* سهم الانتقال */}
          <Ionicons
            name="chevron-forward"
            size={21}
            color={theme.secondaryText}
          />

        </TouchableOpacity>


        {/* فاصل بين الأقسام */}
        <View style={styles.separator} />


        {/* عنوان قسم أعضاء المجموعة */}
        <View
          style={[
            styles.membersHeader,
            { backgroundColor: theme.background },
          ]}
        >

          <Text
            style={[
              styles.sectionTitle,
              { color: theme.accent },
            ]}
          >
            Members ({membersCount})
          </Text>

        </View>

      </View>

    );

  };


  // تصميم كل عضو داخل قائمة الأعضاء
  const renderMember = ({ item }) => {

    // التحقق مما إذا كان العضو مشرف المجموعة
    const isAdmin = item.id === group.adminId;

    return (

      <ContactItem

        contact={item}

        isAdmin={isAdmin}

        // السماح بفتح ملفات الأعضاء الآخرين فقط
        onPress={
          item.id === 'me'
            ? undefined
            : () => openMemberProfile(item)
        }

      />

    );

  };


  // بداية تصميم الشاشة الرئيسية
  return (

    <View
      style={[
        styles.container,
        { backgroundColor: theme.secondaryBackground },
      ]}
    >

      {/* جعل أيقونات شريط الحالة بيضاء */}
      <StatusBar style="light" />


      {/* المنطقة العلوية باللون المختار */}
      <SafeAreaView
        edges={['top', 'left', 'right']}
        style={{ backgroundColor: theme.accent }}
      >

        {/* الشريط العلوي */}
        <View
          style={[
            styles.header,
            { backgroundColor: theme.accent },
          ]}
        >

          {/* زر الرجوع إلى المحادثة الجماعية */}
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

          <Text style={styles.headerTitle}>
            Group Info
          </Text>

        </View>

      </SafeAreaView>


      {/* حماية المحتوى من أزرار النظام */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={styles.container}
      >

        {/* عرض معلومات المجموعة وقائمة الأعضاء */}
        <FlatList

          data={group.members}

          keyExtractor={(item) => String(item.id)}

          renderItem={renderMember}

          // عرض معلومات المجموعة أعلى قائمة الأعضاء
          ListHeaderComponent={renderGroupHeader()}

          extraData={theme}

          showsVerticalScrollIndicator={false}

          style={[
            styles.list,
            {
              backgroundColor: theme.secondaryBackground,
            },
          ]}

          contentContainerStyle={styles.listContent}

        />

      </SafeAreaView>

    </View>

  );

}


// تنسيقات شاشة معلومات المجموعة
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // الشريط العلوي
  header: {
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  // زر الرجوع
  backButton: {
    width: 45,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // عنوان الشاشة
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 12,
  },

  // قائمة الأعضاء
  list: {
    flex: 1,
  },

  // مساحة أسفل القائمة
  listContent: {
    paddingBottom: 20,
  },

  // قسم صورة المجموعة واسمها
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 35,
  },

  // الصورة الشخصية للمجموعة
  groupImage: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    marginRight: 18,
  },

  // توسيط الأحرف عند عدم وجود صورة
  defaultAvatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // الأحرف الأولى للمجموعة
  avatarText: {
    fontSize: 30,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  // حاوية معلومات المجموعة
  groupInfo: {
    flex: 1,
  },

  // اسم المجموعة
  groupName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 7,
  },

  // عدد الأعضاء
  membersCount: {
    fontSize: 14,
    color: '#FFFFFF',
  },

  // قسم المعلومات
  infoSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 20,
    position: 'relative',
  },

  // الزر العائم للعودة إلى المحادثة
  messageButton: {
    position: 'absolute',
    top: -28,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    zIndex: 1,
  },

  // عناوين الأقسام
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  // وصف المجموعة
  description: {
    marginTop: 14,
  },

  // النص أسفل الوصف
  descriptionLabel: {
    fontSize: 14,
    marginTop: 5,
  },

  // المسافة الفاصلة بين الأقسام
  separator: {
    height: 10,
  },

  // قسم الإشعارات
  notificationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },

  // معلومات الإشعارات
  notificationInfo: {
    flex: 1,
    marginLeft: 22,
  },

  // عنوان الإشعارات
  infoTitle: {
    fontSize: 17,
  },

  // حالة الإشعارات
  infoSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },

  // قسم الوسائط المشتركة
  mediaSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  // نص الوسائط المشتركة
  mediaText: {
    flex: 1,
    fontSize: 17,
    marginLeft: 22,
  },

  // عنوان قسم الأعضاء
  membersHeader: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 10,
  },

  // شاشة عدم العثور على المجموعة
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