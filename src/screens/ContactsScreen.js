// استيراد React و useState لإدارة حالة البحث
import React, { useState } from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد بيانات جهات الاتصال
import contacts from '../data/contacts';

// استيراد مكون جهة الاتصال
import ContactItem from '../components/ContactItem';

// استيراد إعدادات المظهر
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة جهات الاتصال
export default function ContactsScreen({ navigation }) {

  // الحصول على ألوان المظهر الحالي
  const { theme } = useTheme();

  // تخزين النص الذي يدخله المستخدم للبحث
  const [searchText, setSearchText] = useState('');

  // التحكم في إظهار وإخفاء حقل البحث
  const [isSearching, setIsSearching] = useState(false);


  // تصفية جهات الاتصال حسب الاسم المكتوب
  const filteredContacts = contacts.filter((contact) =>

    contact.name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase())

  );


  // فتح المحادثة الخاصة من قائمة جهات الاتصال
  const openContact = (contact) => {

    // إرسال معرف الشخص إلى شاشة المحادثة
    navigation.navigate('PrivateChat', {
      chatId: contact.id,
    });

  };


  // دالة إغلاق وضع البحث
  const closeSearch = () => {

    // تفريغ النص المكتوب
    setSearchText('');

    // إخفاء حقل البحث وإظهار العنوان
    setIsSearching(false);

  };


  // التحكم في وظيفة زر الرجوع
  const handleBack = () => {

    if (isSearching) {

      // إغلاق البحث إذا كان مفتوحاً
      closeSearch();

    } else {

      // الرجوع إلى الشاشة السابقة
      navigation.goBack();

    }

  };


  // بداية تصميم واجهة جهات الاتصال
  return (

    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >

      {/* تحديد لون أيقونات شريط الحالة */}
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

          {/* زر الرجوع */}
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleBack}
          >

            <Ionicons
              name="arrow-back"
              size={26}
              color="#FFFFFF"
            />

          </TouchableOpacity>


          {/* التبديل بين عنوان الشاشة وحقل البحث */}
          {isSearching ? (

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

              value={searchText}

              onChangeText={setSearchText}

              autoFocus={true}

              autoCapitalize="none"

              autoCorrect={false}

              cursorColor={theme.accent}

            />

          ) : (

            // إظهار عنوان الشاشة في الوضع العادي
            <Text style={styles.headerTitle}>
              Contacts
            </Text>

          )}


          {/* زر فتح وإغلاق البحث */}
          <TouchableOpacity

            style={styles.headerButton}

            onPress={() => {

              if (isSearching) {

                closeSearch();

              } else {

                setIsSearching(true);

              }

            }}

          >

            {/* تغيير الأيقونة حسب حالة البحث */}
            <Ionicons
              name={isSearching ? 'close' : 'search'}
              size={25}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>

      </SafeAreaView>


      {/* الحاوية الرئيسية لقائمة جهات الاتصال */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={[
          styles.body,
          { backgroundColor: theme.background },
        ]}
      >

        {/* عرض عدد جهات الاتصال */}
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
            Contacts ({filteredContacts.length})
          </Text>

        </View>


        {/* عرض قائمة جهات الاتصال */}
        <FlatList

          // استخدام البيانات بعد تطبيق البحث
          data={filteredContacts}

          // تحديد معرف فريد لكل شخص
          keyExtractor={(item) => String(item.id)}

          // تحديث القائمة عند تغيير المظهر
          extraData={theme}

          // إخفاء مؤشر التمرير الجانبي
          showsVerticalScrollIndicator={false}

          // السماح بالضغط أثناء ظهور لوحة المفاتيح
          keyboardShouldPersistTaps="handled"

          // جعل القائمة تستغل المساحة المتاحة
          contentContainerStyle={styles.listContent}

          // استخدام المكون المشترك لعرض كل شخص
          renderItem={({ item }) => (

            <ContactItem

              contact={item}

              onPress={() => openContact(item)}

            />

          )}

          // عرض رسالة عند عدم وجود نتائج
          ListEmptyComponent={

            <View style={styles.emptyContainer}>

              <Ionicons
                name="people-outline"
                size={80}
                color={theme.secondaryText}
              />

              <Text
                style={[
                  styles.emptyText,
                  { color: theme.secondaryText },
                ]}
              >
                No contacts found
              </Text>

            </View>

          }

        />

      </SafeAreaView>

    </View>

  );

}


// تنسيقات شاشة جهات الاتصال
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

  // مساحة الضغط على الأزرار
  headerButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // عنوان الشاشة
  headerTitle: {
    flex: 1,
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 15,
  },

  // حقل البحث
  searchInput: {
    flex: 1,
    fontSize: 17,
    marginHorizontal: 5,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 22,
  },

  // خلفية قائمة جهات الاتصال
  body: {
    flex: 1,
  },

  // خلفية قسم عدد جهات الاتصال
  sectionHeader: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  // نص عدد جهات الاتصال
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },

  // جعل القائمة تملأ المساحة المتاحة
  listContent: {
    flexGrow: 1,
  },

  // توسيط المحتوى عند عدم وجود نتائج
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // رسالة عدم وجود نتائج
  emptyText: {
    fontSize: 17,
    marginTop: 15,
  },

});