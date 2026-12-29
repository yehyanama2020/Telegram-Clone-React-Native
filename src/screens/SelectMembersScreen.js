// عرض صورة الشخص مع الاحتفاظ بالأحرف كخيار بديل
import ContactAvatar from '../components/ContactAvatar';
// استيراد React و useState لإدارة البيانات المتغيرة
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
import { Ionicons } from '@expo/vector-icons';

// استيراد بيانات جهات الاتصال
import contacts from '../data/contacts';

// إعادة استخدام مكون جهة الاتصال
import ContactItem from '../components/ContactItem';

// استيراد إعدادات المظهر والألوان
import { useTheme } from '../context/ThemeContext';


// إنشاء المكون الرئيسي لشاشة اختيار الأعضاء
export default function SelectMembersScreen({ navigation }) {

  // الحصول على ألوان المظهر الحالي
  const { theme } = useTheme();

  // تخزين نص البحث
  const [searchText, setSearchText] = useState('');

  // تخزين الأشخاص الذين تم اختيارهم
  const [selectedMembers, setSelectedMembers] = useState([]);

  // حساب عدد الأعضاء المختارين
  const selectedCount = selectedMembers.length;


  // تصفية جهات الاتصال حسب النص المكتوب
  const filteredContacts = contacts.filter((contact) =>

    contact.name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase())

  );


  // التحقق من اختيار الشخص مسبقاً
  const isSelected = (contactId) => {

    return selectedMembers.some(
      (member) => member.id === contactId
    );

  };


  // اختيار عضو أو إلغاء اختياره
  const toggleMember = (contact) => {

    // تحديث المصفوفة اعتماداً على قيمتها السابقة
    setSelectedMembers((previousMembers) => {

      // التحقق من وجود الشخص داخل المصفوفة
      const alreadySelected = previousMembers.some(
        (member) => member.id === contact.id
      );

      // إزالة الشخص إذا كان مختاراً مسبقاً
      if (alreadySelected) {

        return previousMembers.filter(
          (member) => member.id !== contact.id
        );

      }

      // إضافة العضو الجديد مع الاحتفاظ بالأعضاء السابقين
      return [...previousMembers, contact];

    });

  };


  // إزالة عضو من القائمة العلوية
  const removeMember = (contactId) => {

    setSelectedMembers((previousMembers) =>

      previousMembers.filter(
        (member) => member.id !== contactId
      )

    );

  };


  // الانتقال إلى شاشة تفاصيل المجموعة
  const handleNext = () => {

    // منع الانتقال دون اختيار عضو واحد على الأقل
    if (selectedCount === 0) {
      return;
    }

    // إرسال الأعضاء المختارين إلى الشاشة التالية
    navigation.navigate('GroupDetails', {
      selectedMembers: selectedMembers,
    });

  };


  // تصميم العضو المختار أعلى الشاشة
  const renderSelectedMember = ({ item }) => {

    return (

      // الضغط على العضو يؤدي إلى إلغاء اختياره
      <TouchableOpacity
        style={styles.selectedMember}
        onPress={() => removeMember(item.id)}
        activeOpacity={0.7}
      >

        {/* الصورة الرمزية للعضو المختار */}
        <View
          style={[
            styles.selectedAvatar,
            { backgroundColor: item.color },
          ]}
        >

          {/* الأحرف الأولى من اسم الشخص */}
          <ContactAvatar person={item} fallback={<Text style={styles.avatarText}>
            {item.avatar}
          </Text>} />


          {/* علامة إزالة العضو */}
          <View
            style={[
              styles.removeIcon,
              {
                backgroundColor: theme.accent,
                borderColor: theme.card,
              },
            ]}
          >

            <Ionicons
              name="close"
              size={13}
              color="#FFFFFF"
            />

          </View>

        </View>


        {/* عرض الاسم الأول للعضو المختار */}
        <Text
          style={[
            styles.selectedName,
            { color: theme.text },
          ]}
          numberOfLines={1}
        >
          {item.name.split(' ')[0]}
        </Text>

      </TouchableOpacity>

    );

  };


  // تصميم جهة الاتصال داخل القائمة الرئيسية
  const renderContact = ({ item }) => {

    return (

      <ContactItem

        // تمرير بيانات الشخص
        contact={item}

        // تحديد حالة اختيار الشخص
        selected={isSelected(item.id)}

        // اختيار الشخص أو إلغاء اختياره
        onPress={() => toggleMember(item)}

      />

    );

  };


  // بداية تصميم واجهة اختيار الأعضاء
  return (

    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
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


          {/* عنوان الشاشة وعدد الأعضاء */}
          <View style={styles.headerInfo}>

            <Text style={styles.headerTitle}>
              New Group
            </Text>

            {/* تحديث عدد الأعضاء تلقائياً */}
            <Text style={styles.headerSubtitle}>
              {selectedCount} selected
            </Text>

          </View>


          {/* زر الانتقال إلى الخطوة التالية */}
          <TouchableOpacity

            style={styles.nextButton}

            onPress={handleNext}

            // تعطيل الزر عند عدم اختيار أي عضو
            disabled={selectedCount === 0}

            activeOpacity={0.7}

          >

            <Text
              style={[
                styles.nextText,
                selectedCount === 0 && styles.disabledNextText,
              ]}
            >
              Next
            </Text>

          </TouchableOpacity>

        </View>

      </SafeAreaView>


      {/* الحاوية الرئيسية لمحتوى الشاشة */}
      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        style={[
          styles.body,
          { backgroundColor: theme.background },
        ]}
      >

        {/* عرض القائمة العلوية عند اختيار عضو واحد على الأقل */}
        {selectedCount > 0 && (

          <View
            style={[
              styles.selectedContainer,
              {
                backgroundColor: theme.card,
                borderBottomColor: theme.border,
              },
            ]}
          >

            {/* عرض الأشخاص المختارين بشكل أفقي */}
            <FlatList

              data={selectedMembers}

              keyExtractor={(item) => String(item.id)}

              horizontal={true}

              showsHorizontalScrollIndicator={false}

              renderItem={renderSelectedMember}

              contentContainerStyle={styles.selectedList}

              keyboardShouldPersistTaps="handled"

            />

          </View>

        )}


        {/* حاوية البحث عن الأشخاص */}
        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: theme.inputBackground,
              borderColor: theme.border,
            },
          ]}
        >

          {/* أيقونة البحث */}
          <Ionicons
            name="search-outline"
            size={23}
            color={theme.secondaryText}
          />


          {/* حقل إدخال اسم الشخص */}
          <TextInput

            style={[
              styles.searchInput,
              { color: theme.text },
            ]}

            placeholder="Search contacts"

            placeholderTextColor={theme.placeholder}

            // ربط الحقل بمتغير البحث
            value={searchText}

            // تحديث النتائج أثناء الكتابة
            onChangeText={setSearchText}

            autoCapitalize="none"

            autoCorrect={false}

            cursorColor={theme.accent}

          />


          {/* إظهار زر مسح البحث عند وجود نص */}
          {searchText.length > 0 && (

            <TouchableOpacity
              onPress={() => setSearchText('')}
              style={styles.clearButton}
            >

              <Ionicons
                name="close-circle"
                size={22}
                color={theme.secondaryText}
              />

            </TouchableOpacity>

          )}

        </View>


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
            Contacts
          </Text>

        </View>


        {/* عرض قائمة جهات الاتصال المتاحة للاختيار */}
        <FlatList

          // عرض جهات الاتصال بعد تصفية البحث
          data={filteredContacts}

          // تحديث القائمة عند تغير الأعضاء المختارين
          extraData={selectedMembers}

          keyExtractor={(item) => String(item.id)}

          renderItem={renderContact}

          showsVerticalScrollIndicator={false}

          keyboardShouldPersistTaps="handled"

          contentContainerStyle={styles.contactsList}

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


// تنسيقات شاشة اختيار الأعضاء
const styles = StyleSheet.create({

  // الحاوية الرئيسية
  container: {
    flex: 1,
  },

  // الشريط العلوي
  header: {
    minHeight: 62,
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

  // حاوية عنوان الشاشة
  headerInfo: {
    flex: 1,
    marginLeft: 10,
  },

  // عنوان الشاشة
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // عدد الأعضاء المختارين
  headerSubtitle: {
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: 3,
  },

  // زر المتابعة
  nextButton: {
    paddingHorizontal: 15,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // نص زر المتابعة
  nextText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // تخفيف ظهور الزر عند تعطيله
  disabledNextText: {
    opacity: 0.4,
  },

  // حاوية المحتوى
  body: {
    flex: 1,
  },

  // حاوية الأشخاص المختارين
  selectedContainer: {
    paddingVertical: 12,
    borderBottomWidth: 0.5,
  },

  // القائمة الأفقية
  selectedList: {
    paddingHorizontal: 10,
  },

  // العضو المختار
  selectedMember: {
    width: 75,
    alignItems: 'center',
    marginRight: 5,
  },

  // الصورة الرمزية للعضو المختار
  selectedAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  // الأحرف الأولى للمستخدم
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // علامة إزالة العضو
  removeIcon: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 21,
    height: 21,
    borderRadius: 10.5,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // الاسم الأول للعضو
  selectedName: {
    fontSize: 13,
    marginTop: 6,
  },

  // حاوية البحث
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    minHeight: 48,
    marginHorizontal: 12,
    marginVertical: 10,
    borderRadius: 24,
    borderWidth: 0.5,
  },

  // حقل البحث
  searchInput: {
    flex: 1,
    fontSize: 17,
    marginLeft: 12,
    paddingVertical: 8,
  },

  // زر مسح البحث
  clearButton: {
    padding: 5,
  },

  // خلفية عنوان القسم
  sectionHeader: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  // عنوان قسم جهات الاتصال
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },

  // قائمة جهات الاتصال
  contactsList: {
    flexGrow: 1,
    paddingBottom: 20,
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