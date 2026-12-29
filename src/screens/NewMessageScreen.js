// استيراد React و useState لإدارة عملية البحث
import React, { useState } from 'react';

// استيراد مكونات واجهة المستخدم
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

// استيراد بيانات جهات الاتصال
import contacts from '../data/contacts';

// استيراد مكون جهة الاتصال
import ContactItem from '../components/ContactItem';

// استيراد إعدادات المظهر
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة الرسالة الجديدة
export default function NewMessageScreen({ navigation }) {

  // الحصول على إعدادات المظهر الحالي
  const { theme } = useTheme();

  // تخزين النص الذي يكتبه المستخدم
  const [searchText, setSearchText] = useState('');

  // التحكم في إظهار وإخفاء حقل البحث
  const [isSearching, setIsSearching] = useState(false);


  // تصفية جهات الاتصال حسب الاسم
  const filteredContacts = contacts.filter((contact) =>

    contact.name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase())

  );


  // الانتقال إلى شاشة اختيار أعضاء المجموعة
  const createGroup = () => {

    navigation.navigate('SelectMembers');

  };


  // الانتقال إلى شاشة إنشاء قناة جديدة
  const createChannel = () => {

    navigation.navigate('NewChannel');

  };


  // فتح محادثة خاصة مع الشخص المختار
  const openPrivateChat = (contact) => {

    navigation.navigate('PrivateChat', {
      chatId: contact.id,
    });

  };


  // إغلاق وضع البحث
  const closeSearch = () => {

    // مسح النص المكتوب
    setSearchText('');

    // إخفاء حقل البحث
    setIsSearching(false);

  };


  // التحكم في زر الرجوع
  const handleBack = () => {

    if (isSearching) {

      closeSearch();

    } else {

      navigation.goBack();

    }

  };


  // تصميم الجزء العلوي من قائمة جهات الاتصال
  const renderHeader = () => {

    return (

      <View>

        {/* إخفاء خيارات الإنشاء أثناء البحث */}
        {!isSearching && (

          <View>

            {/* خيار إنشاء مجموعة جديدة */}
            <TouchableOpacity

              style={[
                styles.optionContainer,
                { backgroundColor: theme.background },
              ]}

              onPress={createGroup}

              activeOpacity={0.7}

            >

              {/* أيقونة المجموعة */}
              <View style={styles.iconContainer}>

                <Ionicons
                  name="people-outline"
                  size={27}
                  color={theme.accent}
                />

              </View>

              {/* عنوان خيار إنشاء المجموعة */}
              <Text
                style={[
                  styles.optionText,
                  { color: theme.text },
                ]}
              >
                New Group
              </Text>

            </TouchableOpacity>


            {/* خيار إنشاء قناة جديدة */}
            <TouchableOpacity

              style={[
                styles.optionContainer,
                { backgroundColor: theme.background },
              ]}

              onPress={createChannel}

              activeOpacity={0.7}

            >

              {/* أيقونة إنشاء القناة */}
              <View style={styles.iconContainer}>

                <MaterialIcons
                  name="campaign"
                  size={29}
                  color={theme.accent}
                />

              </View>

              {/* عنوان خيار إنشاء القناة */}
              <Text
                style={[
                  styles.optionText,
                  { color: theme.text },
                ]}
              >
                New Channel
              </Text>

            </TouchableOpacity>

          </View>

        )}


        {/* عنوان قسم جهات الاتصال */}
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
            {isSearching ? 'Search Results' : 'Contacts'}
          </Text>

        </View>

      </View>

    );

  };


  // بداية تصميم واجهة الشاشة
  return (

    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >

      {/* جعل أيقونات شريط الحالة بيضاء */}
      <StatusBar style="light" />


      {/* المنطقة العلوية حسب اللون المختار */}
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


          {/* التبديل بين العنوان وحقل البحث */}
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

            // عرض عنوان الشاشة في الوضع العادي
            <Text style={styles.headerTitle}>
              New Message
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

            <Ionicons
              name={isSearching ? 'close' : 'search'}
              size={25}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>

      </SafeAreaView>


      {/* الحاوية الرئيسية لمحتويات الشاشة */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={[
          styles.body,
          { backgroundColor: theme.background },
        ]}
      >

        {/* عرض قائمة جهات الاتصال */}
        <FlatList

          // البيانات بعد تطبيق البحث
          data={filteredContacts}

          // تحديد معرف فريد لكل شخص
          keyExtractor={(item) => String(item.id)}

          // تحديث القائمة عند تغير المظهر
          extraData={theme}

          // عرض خيارات إنشاء المجموعة والقناة
          ListHeaderComponent={renderHeader()}

          // إخفاء مؤشر التمرير
          showsVerticalScrollIndicator={false}

          // السماح بالضغط أثناء ظهور لوحة المفاتيح
          keyboardShouldPersistTaps="handled"

          // السماح للقائمة باستغلال المساحة المتاحة
          contentContainerStyle={styles.listContent}

          // استخدام مكون جهة الاتصال المشترك
          renderItem={({ item }) => (

            <ContactItem

              contact={item}

              onPress={() => openPrivateChat(item)}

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


// تنسيقات شاشة الرسالة الجديدة
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // تصميم الشريط العلوي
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

  // تصميم حقل البحث
  searchInput: {
    flex: 1,
    fontSize: 17,
    marginHorizontal: 5,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 22,
  },

  // حاوية محتويات الشاشة
  body: {
    flex: 1,
  },

  // صف إنشاء المجموعة أو القناة
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
    paddingHorizontal: 15,
  },

  // تخصيص مساحة ثابتة للأيقونات
  iconContainer: {
    width: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  // نص خيارات الإنشاء
  optionText: {
    fontSize: 17,
    fontWeight: '500',
  },

  // خلفية عنوان قسم جهات الاتصال
  sectionHeader: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 5,
  },

  // عنوان قسم جهات الاتصال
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