// استيراد React و useState للتحكم في ظهور القائمة
import React, { useState } from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  useWindowDimensions,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد مكون شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

// استيراد البيانات المشتركة للمحادثات
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر والألوان
import { useTheme } from '../context/ThemeContext';

// استيراد مكون المحادثة الواحدة
import ChatItem from '../components/ChatItem';

// استيراد مكون القائمة الجانبية
import SideMenu from '../components/SideMenu';


// إنشاء المكون الرئيسي لشاشة المحادثات
export default function ChatListScreen({ navigation }) {

  // الحصول على جميع المحادثات من Context
  const { chats } = useChat();

  // الحصول على ألوان المظهر الحالي للتطبيق
  const { theme } = useTheme();

  // التحكم في ظهور وإخفاء القائمة الجانبية
  const [menuVisible, setMenuVisible] = useState(false);

  // الحصول على عرض شاشة الهاتف
  const { width } = useWindowDimensions();

  // تحديد عرض القائمة الجانبية بنسبة 80% من الشاشة
  // مع تحديد الحد الأقصى للعرض بـ 340
  const menuWidth = Math.min(width * 0.8, 340);


  // دالة فتح القائمة الجانبية
  const openMenu = () => {

    setMenuVisible(true);

  };


  // دالة إغلاق القائمة الجانبية
  const closeMenu = () => {

    setMenuVisible(false);

  };


  // دالة فتح المحادثة حسب نوعها
  const openChat = (chat) => {

    // فتح المحادثة الخاصة
    if (chat.type === 'private') {

      navigation.navigate('PrivateChat', {
        chatId: chat.id,
      });

    }

    // فتح المحادثة الجماعية
    else if (chat.type === 'group') {

      navigation.navigate('GroupChat', {
        chatId: chat.id,
      });

    }

    // فتح القناة
    else if (chat.type === 'channel') {

      navigation.navigate('ChannelFeed', {
        chatId: chat.id,
      });

    }

  };


  // بداية تصميم الشاشة الرئيسية
  return (

    <View
      style={[
        styles.container,

        // تغيير خلفية الشاشة حسب الوضع الحالي
        { backgroundColor: theme.background },
      ]}
    >

      {/* تحديد لون أيقونات شريط الحالة */}
      <StatusBar style="light" />


      {/* تطبيق اللون المختار على المنطقة العلوية */}
      <SafeAreaView
        edges={['top', 'left', 'right']}
        style={{
          backgroundColor: theme.accent,
        }}
      >

        {/* الشريط العلوي */}
        <View
          style={[
            styles.header,

            // استخدام اللون الرئيسي المختار
            { backgroundColor: theme.accent },
          ]}
        >

          {/* زر فتح القائمة الجانبية */}
          <TouchableOpacity
            style={styles.headerButton}
            onPress={openMenu}
            accessibilityRole="button"
            accessibilityLabel="Open menu"
          >

            <Ionicons
              name="menu"
              size={28}
              color="#FFFFFF"
            />

          </TouchableOpacity>


          {/* عنوان التطبيق */}
          <Text style={styles.headerTitle}>
            Telegram
          </Text>


          {/* زر الانتقال إلى شاشة البحث */}
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() =>
              navigation.navigate('GlobalSearch')
            }
            accessibilityRole="button"
            accessibilityLabel="Search"
          >

            <Ionicons
              name="search"
              size={25}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>

      </SafeAreaView>


      {/* حماية المحتوى من أزرار النظام السفلية */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={[
          styles.body,
          { backgroundColor: theme.background },
        ]}
      >

        {/* الحاوية الرئيسية للمحادثات */}
        <View
          style={[
            styles.body,
            { backgroundColor: theme.background },
          ]}
        >

          {/* عرض قائمة المحادثات */}
          <FlatList

            // الحصول على بيانات المحادثات
            data={chats}

            // تحديد معرف فريد لكل محادثة
            keyExtractor={(item) => String(item.id)}

            // تحديث القائمة عند تغيير المظهر
            extraData={theme}

            // إخفاء مؤشر التمرير
            showsVerticalScrollIndicator={false}

            // إضافة مساحة أسفل القائمة
            contentContainerStyle={styles.listContent}

            // تصميم كل محادثة باستخدام المكون المشترك
            renderItem={({ item }) => (

              <ChatItem

                chat={item}

                onPress={() => openChat(item)}

              />

            )}

          />


          {/* زر إنشاء رسالة جديدة */}
          <TouchableOpacity

            style={[
              styles.floatingButton,

              // تغيير لون الزر حسب اللون المختار
              { backgroundColor: theme.accent },
            ]}

            activeOpacity={0.8}

            // الانتقال إلى شاشة إنشاء رسالة جديدة
            onPress={() =>
              navigation.navigate('NewMessage')
            }

            accessibilityRole="button"
            accessibilityLabel="New message"

          >

            {/* أيقونة القلم */}
            <MaterialIcons
              name="edit"
              size={26}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>

      </SafeAreaView>


      {/* إنشاء القائمة الجانبية باستخدام Modal */}
      <Modal

        // التحكم في ظهور القائمة
        visible={menuVisible}

        // السماح بظهور الشاشة الرئيسية خلف القائمة
        transparent={true}

        // استخدام تأثير التلاشي عند الفتح والإغلاق
        animationType="fade"

        // إغلاق القائمة عند الضغط على زر الرجوع
        onRequestClose={closeMenu}

      >

        {/* ترتيب القائمة والخلفية بجانب بعضهما */}
        <View style={styles.modalContainer}>

          {/* حاوية القائمة الجانبية */}
          <View
            style={[
              styles.menuContainer,
              {
                // تحديد عرض القائمة الجانبية
                width: menuWidth,

                // تغيير خلفية الحاوية حسب المظهر
                backgroundColor: theme.card,
              },
            ]}
          >

            {/* عرض مكون القائمة الجانبية */}
            <SideMenu
              navigation={navigation}
              closeMenu={closeMenu}
            />

          </View>


          {/* المنطقة الشفافة خارج القائمة */}
          {/* الضغط عليها يؤدي إلى إغلاق القائمة */}
          <Pressable
            style={styles.overlay}
            onPress={closeMenu}
            accessibilityRole="button"
            accessibilityLabel="Close menu"
          />

        </View>

      </Modal>

    </View>

  );

}


// تنسيقات الشاشة الرئيسية
const styles = StyleSheet.create({

  // الحاوية الرئيسية للشاشة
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


  // تنسيق أزرار الشريط العلوي
  headerButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },


  // تنسيق عنوان التطبيق
  headerTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginLeft: 15,
  },


  // الحاوية الخاصة بقائمة المحادثات
  body: {
    flex: 1,
  },


  // المساحة السفلية للقائمة
  // لمنع زر القلم من تغطية آخر محادثة
  listContent: {
    paddingBottom: 90,
  },


  // تصميم زر القلم العائم
  floatingButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },


  // الحاوية الرئيسية للقائمة المنبثقة
  modalContainer: {
    flex: 1,
    flexDirection: 'row',

    // إبقاء القائمة على الجانب الأيسر
    direction: 'ltr',
  },


  // تحديد ارتفاع القائمة الجانبية
  menuContainer: {
    height: '100%',
  },


  // الخلفية السوداء الشفافة خارج القائمة فقط
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

});