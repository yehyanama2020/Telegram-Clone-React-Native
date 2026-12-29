// استيراد React و useState لإدارة اسم المجموعة
import React, { useState } from 'react';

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
  Alert,
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد شريط الحالة
import { StatusBar } from 'expo-status-bar';

// استيراد مكتبة الأيقونات
import { Ionicons } from '@expo/vector-icons';

// استيراد مكون جهة الاتصال
import ContactItem from '../components/ContactItem';

// استيراد البيانات المشتركة
import { useChat } from '../context/ChatContext';

// استيراد إعدادات المظهر
import { useTheme } from '../context/ThemeContext';


// إنشاء شاشة تفاصيل المجموعة
export default function GroupDetailsScreen({ navigation, route }) {

  // استقبال الأعضاء المختارين من الشاشة السابقة
  const { selectedMembers = [] } = route.params || {};

  // الحصول على ألوان المظهر الحالي
  const { theme } = useTheme();

  // الحصول على دالة إنشاء المجموعة
  const { createGroup } = useChat();

  // تخزين اسم المجموعة
  const [groupName, setGroupName] = useState('');

  // منع تكرار الضغط أثناء إنشاء المجموعة
  const [isCreating, setIsCreating] = useState(false);

  // حساب عدد الأشخاص المختارين
  const selectedCount = selectedMembers.length;


  // التحقق من إمكانية إنشاء المجموعة
  const canCreate =
    groupName.trim() !== '' &&
    selectedCount > 0 &&
    !isCreating;


  // دالة إنشاء المجموعة
  const handleCreateGroup = () => {

    // منع الإنشاء عند عدم اكتمال البيانات
    if (!canCreate) {
      return;
    }

    // تعطيل زر الإنشاء مؤقتاً
    setIsCreating(true);

    // إنشاء المجموعة باستخدام الاسم والأعضاء
    const newGroupId = createGroup(
      groupName.trim(),
      selectedMembers
    );


    // التحقق من نجاح عملية الإنشاء
    if (!newGroupId) {

      setIsCreating(false);

      Alert.alert(
        'Error',
        'Unable to create the group.'
      );

      return;

    }


    // إعادة تنظيم سجل التنقل بعد إنشاء المجموعة
    navigation.reset({

      index: 1,

      routes: [

        // قائمة المحادثات الرئيسية
        {
          name: 'ChatList',
        },

        // المحادثة الجماعية الجديدة
        {
          name: 'GroupChat',
          params: {
            chatId: newGroupId,
          },
        },

      ],

    });

  };


  // تصميم كل عضو مختار
  const renderMember = ({ item }) => {

    return (

      <ContactItem contact={item} />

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

      {/* لون أيقونات شريط الحالة */}
      <StatusBar style="light" />


      {/* المنطقة العلوية باللون الرئيسي */}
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

          {/* العودة إلى شاشة اختيار الأعضاء */}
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
            New Group
          </Text>


          {/* زر إنشاء المجموعة */}
          <TouchableOpacity

            style={styles.createButton}

            onPress={handleCreateGroup}

            disabled={!canCreate}

            activeOpacity={0.7}

          >

            {/* تغيير مظهر النص حسب حالة الزر */}
            <Text
              style={[
                styles.createText,
                !canCreate && styles.disabledCreateText,
              ]}
            >
              {isCreating ? 'Creating...' : 'Create'}
            </Text>

          </TouchableOpacity>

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

          {/* قسم صورة المجموعة واسمها */}
          <View
            style={[
              styles.groupSection,
              { backgroundColor: theme.card },
            ]}
          >

            {/* المكان المخصص لصورة المجموعة */}
            <View
              style={[
                styles.photoPlaceholder,
                { backgroundColor: theme.accent },
              ]}
            >

              <Ionicons
                name="camera"
                size={34}
                color="#FFFFFF"
              />

            </View>


            {/* حاوية حقل اسم المجموعة */}
            <View style={styles.inputContainer}>

              {/* حقل إدخال اسم المجموعة */}
              <TextInput

                style={[
                  styles.groupInput,
                  {
                    color: theme.text,
                    borderBottomColor: theme.accent,
                  },
                ]}

                placeholder="Enter group name"

                placeholderTextColor={theme.placeholder}

                value={groupName}

                onChangeText={setGroupName}

                autoFocus={true}

                // الحد الأقصى لطول الاسم
                maxLength={50}

                autoCorrect={false}

                cursorColor={theme.accent}

                returnKeyType="done"

                // إمكانية الإنشاء من لوحة المفاتيح
                onSubmitEditing={handleCreateGroup}

              />


              {/* عرض عدد الأحرف المكتوبة */}
              <Text
                style={[
                  styles.characterCount,
                  { color: theme.secondaryText },
                ]}
              >
                {groupName.length}/50
              </Text>

            </View>

          </View>


          {/* النص التوضيحي لإنشاء المجموعة */}
          <View
            style={[
              styles.descriptionContainer,
              {
                backgroundColor: theme.secondaryBackground,
              },
            ]}
          >

            <Text
              style={[
                styles.description,
                { color: theme.secondaryText },
              ]}
            >
              Enter a name for your new group. You can review
              the selected members below.
            </Text>

          </View>


          {/* عنوان قسم الأعضاء المختارين */}
          <View
            style={[
              styles.membersHeader,
              { backgroundColor: theme.background },
            ]}
          >

            <Text
              style={[
                styles.membersTitle,
                { color: theme.accent },
              ]}
            >
              Selected Members ({selectedCount})
            </Text>

          </View>


          {/* عرض قائمة الأشخاص المختارين */}
          <FlatList

            data={selectedMembers}

            keyExtractor={(item) => String(item.id)}

            renderItem={renderMember}

            extraData={theme}

            showsVerticalScrollIndicator={false}

            keyboardShouldPersistTaps="handled"

            style={[
              styles.membersList,
              { backgroundColor: theme.background },
            ]}

            contentContainerStyle={styles.listContent}

            // التعامل مع عدم وجود أعضاء
            ListEmptyComponent={

              <View style={styles.emptyContainer}>

                <Text
                  style={[
                    styles.emptyText,
                    { color: theme.secondaryText },
                  ]}
                >
                  No members selected
                </Text>

              </View>

            }

          />

        </KeyboardAvoidingView>

      </SafeAreaView>

    </View>

  );

}


// تنسيقات شاشة تفاصيل المجموعة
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

  // زر إنشاء المجموعة
  createButton: {
    height: 45,
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // نص زر الإنشاء
  createText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // تخفيف ظهور الزر عند تعطيله
  disabledCreateText: {
    opacity: 0.4,
  },

  // حاوية المحتوى
  body: {
    flex: 1,
  },

  // قسم صورة المجموعة واسمها
  groupSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 25,
  },

  // مكان صورة المجموعة
  photoPlaceholder: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },

  // حاوية حقل الاسم
  inputContainer: {
    flex: 1,
  },

  // حقل إدخال اسم المجموعة
  groupInput: {
    fontSize: 18,
    borderBottomWidth: 2,
    paddingVertical: 9,
  },

  // عداد الأحرف
  characterCount: {
    fontSize: 12,
    textAlign: 'right',
    marginTop: 6,
  },

  // حاوية النص التوضيحي
  descriptionContainer: {
    paddingHorizontal: 18,
    paddingVertical: 15,
  },

  // النص التوضيحي
  description: {
    fontSize: 14,
    lineHeight: 21,
  },

  // حاوية عنوان الأعضاء
  membersHeader: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 12,
  },

  // عنوان الأعضاء المختارين
  membersTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  // قائمة الأعضاء
  membersList: {
    flex: 1,
  },

  // محتويات القائمة
  listContent: {
    paddingBottom: 20,
  },

  // حاوية عدم وجود أعضاء
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 35,
  },

  // رسالة عدم وجود أعضاء
  emptyText: {
    fontSize: 16,
  },

});