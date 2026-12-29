// استيراد React و useState لإدارة البيانات المتغيرة
import React, { useState } from 'react';

// استيراد مكونات الواجهة من React Native
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  ScrollView
} from 'react-native';

// استيراد المكون المسؤول عن المناطق الآمنة للشاشة
import { SafeAreaView } from 'react-native-safe-area-context';

// استيراد مصفوفة الدول التي أنشأناها مسبقاً
import countries from '../data/countries';


// إنشاء المكون الرئيسي لشاشة إدخال رقم الهاتف
export default function PhoneNumberScreen({ navigation }) {

  // تخزين الدولة المختارة
  // القيمة الافتراضية هي أول دولة في المصفوفة وهي فلسطين
  const [selectedCountry, setSelectedCountry] =
    useState(countries[0]);

  // تخزين رقم الهاتف الذي يدخله المستخدم
  const [phoneNumber, setPhoneNumber] = useState('');

  // التحكم في إظهار وإخفاء نافذة اختيار الدولة
  const [modalVisible, setModalVisible] = useState(false);


  // دالة يتم تنفيذها عند اختيار دولة من القائمة
  const selectCountry = (country) => {

    // تحديث الدولة المختارة ومقدمة الاتصال الخاصة بها
    setSelectedCountry(country);

    // إغلاق نافذة اختيار الدولة
    setModalVisible(false);

  };


  // دالة يتم تنفيذها عند الضغط على زر المتابعة
  const handleContinue = () => {

    // التحقق من أن المستخدم لم يترك الحقل فارغاً
    if (phoneNumber.trim() === '') {

      // إظهار رسالة تنبيه للمستخدم
      Alert.alert(
        'Error',
        'Please enter your phone number'
      );

      // إيقاف تنفيذ الدالة
      return;
    }

    // التحقق بشكل مبسط من الرقم التجريبي
    if (!/^[0-9]{7,12}$/.test(phoneNumber)) {

      Alert.alert(
        'Error',
        'Please enter a valid phone number'
      );

      return;
    }

    // دمج مقدمة الدولة مع رقم الهاتف
    const fullNumber =
      selectedCountry.code + phoneNumber;

    // الانتقال إلى شاشة التحقق وتمرير رقم الهاتف إليها
    navigation.navigate('Verification', {
      phoneNumber: fullNumber
    });

  };


  // بداية تصميم واجهة المستخدم
  return (

    // حماية المحتوى من التداخل مع أشرطة النظام
    <SafeAreaView style={styles.container}>

      {/* السماح للواجهة بالتكيف مع ظهور لوحة المفاتيح */}
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior="height"
      >

        {/* السماح بتمرير المحتوى عند صغر مساحة الشاشة */}
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >

          {/* زر الرجوع إلى الشاشة السابقة */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >

            <Text style={styles.backText}>←</Text>

          </TouchableOpacity>


          {/* عنوان الشاشة */}
          <Text style={styles.title}>
            Your phone number
          </Text>


          {/* نص يوضح للمستخدم المطلوب منه */}
          <Text style={styles.description}>
            Please confirm your country code
            {'\n'}
            and enter your phone number.
          </Text>


          {/* زر فتح قائمة اختيار الدولة */}
          <TouchableOpacity
            style={styles.countryBox}
            onPress={() => setModalVisible(true)}
          >

            {/* عرض علم الدولة واسمها */}
            <Text style={styles.countryText}>
              {selectedCountry.flag} {selectedCountry.name}
            </Text>

            {/* سهم يشير إلى وجود قائمة اختيار */}
            <Text style={styles.arrow}>
              ▼
            </Text>

          </TouchableOpacity>


          {/* حاوية مقدمة الدولة ورقم الهاتف */}
          <View style={styles.phoneContainer}>

            {/* عرض مقدمة الاتصال حسب الدولة المختارة */}
            <Text style={styles.countryCode}>
              {selectedCountry.code}
            </Text>


            {/* حقل إدخال رقم الهاتف */}
            <TextInput
              style={styles.input}
              placeholder="Phone number"
              placeholderTextColor="#999999"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              maxLength={12}
            />

          </View>


          {/* زر الانتقال إلى شاشة التحقق */}
          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
          >

            <Text style={styles.buttonText}>
              Continue
            </Text>

          </TouchableOpacity>

        </ScrollView>

      </KeyboardAvoidingView>


      {/* نافذة منبثقة لاختيار الدولة */}
      <Modal

        // التحكم في ظهور النافذة
        visible={modalVisible}

        // ظهور النافذة بحركة انزلاقية
        animationType="slide"

        // إغلاق النافذة عند الضغط على زر الرجوع في الهاتف
        onRequestClose={() => setModalVisible(false)}
      >

        {/* حماية محتوى نافذة الدول */}
        <SafeAreaView style={styles.modalContainer}>

          {/* الشريط العلوي لنافذة اختيار الدولة */}
          <View style={styles.modalHeader}>

            {/* زر إغلاق النافذة */}
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
            >

              <Text style={styles.closeButton}>
                ←
              </Text>

            </TouchableOpacity>

            {/* عنوان النافذة */}
            <Text style={styles.modalTitle}>
              Choose a country
            </Text>

          </View>


          {/* عرض الدول الموجودة في المصفوفة */}
          <FlatList

            // تحديد مصدر البيانات
            data={countries}

            // تحديد مفتاح فريد لكل دولة
            keyExtractor={(item) => item.id.toString()}

            // تحديد تصميم كل عنصر داخل القائمة
            renderItem={({ item }) => (

              // جعل كل دولة قابلة للضغط والاختيار
              <TouchableOpacity
                style={styles.countryItem}
                onPress={() => selectCountry(item)}
              >

                {/* عرض علم الدولة واسمها */}
                <Text style={styles.countryName}>
                  {item.flag} {item.name}
                </Text>

                {/* عرض مقدمة الاتصال الخاصة بالدولة */}
                <Text style={styles.itemCode}>
                  {item.code}
                </Text>

              </TouchableOpacity>

            )}

          />

        </SafeAreaView>

      </Modal>

    </SafeAreaView>

  );
}


// إنشاء التنسيقات الخاصة بالشاشة
const styles = StyleSheet.create({

  // تنسيق الحاوية الرئيسية
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // جعل حاوية لوحة المفاتيح تستغل المساحة المتاحة
  keyboard: {
    flex: 1,
  },

  // تنسيق محتوى الشاشة الداخلي
  content: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingBottom: 30,
  },

  // تحديد مكان زر الرجوع ومساحة الضغط عليه
  backButton: {
    marginTop: 10,
    marginBottom: 45,
    width: 45,
    height: 45,
    justifyContent: 'center',
  },

  // تنسيق سهم الرجوع
  backText: {
    fontSize: 30,
    color: '#555555',
  },

  // تنسيق العنوان الرئيسي
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
    marginBottom: 15,
  },

  // تنسيق النص التوضيحي
  description: {
    fontSize: 16,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },

  // تنسيق صندوق اختيار الدولة
  countryBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 60,
    marginBottom: 20,
  },

  // تنسيق اسم الدولة المختارة
  countryText: {
    fontSize: 17,
    color: '#222222',
    flexShrink: 1,
  },

  // تنسيق سهم القائمة المنسدلة
  arrow: {
    fontSize: 14,
    color: '#777777',
  },

  // ترتيب مقدمة الدولة ورقم الهاتف أفقياً
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#2AABEE',
    borderRadius: 10,
    height: 60,
    paddingHorizontal: 15,
  },

  // تنسيق مقدمة الاتصال
  countryCode: {
    fontSize: 18,
    color: '#222222',
    marginRight: 15,
  },

  // تنسيق حقل إدخال رقم الهاتف
  input: {
    flex: 1,
    fontSize: 18,
    color: '#222222',
  },

  // تنسيق زر المتابعة
  continueButton: {
    backgroundColor: '#2AABEE',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 35,
  },

  // تنسيق النص الموجود داخل الزر
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // تنسيق الحاوية الرئيسية لنافذة الدول
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // تنسيق الشريط العلوي لنافذة الدول
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#517DA2',
    padding: 18,
  },

  // تنسيق سهم إغلاق النافذة
  closeButton: {
    fontSize: 28,
    color: '#FFFFFF',
    marginRight: 25,
  },

  // تنسيق عنوان نافذة الدول
  modalTitle: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  // تنسيق كل دولة داخل القائمة
  countryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  // تنسيق اسم الدولة داخل القائمة
  countryName: {
    fontSize: 17,
    color: '#222222',
    flexShrink: 1,
  },

  // تنسيق مقدمة الاتصال داخل القائمة
  itemCode: {
    fontSize: 16,
    color: '#2AABEE',
  },

});