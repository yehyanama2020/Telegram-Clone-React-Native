// استيراد React و useState لإدارة رمز التحقق
import React, { useState } from 'react';

// استيراد مكونات الواجهة
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

// استيراد مكون المناطق الآمنة
import { SafeAreaView } from 'react-native-safe-area-context';


// تحديد رمز التحقق التجريبي الثابت
const DEMO_CODE = '12345';


// إنشاء شاشة التحقق واستقبال بيانات الشاشة السابقة
export default function VerificationScreen({
  navigation,
  route
}) {

  // استقبال رقم الهاتف المرسل من الشاشة السابقة
  const { phoneNumber } = route.params;

  // تخزين رمز التحقق الذي يكتبه المستخدم
  const [code, setCode] = useState('');


  // دالة التحقق من الرمز المدخل
  const handleVerification = (value) => {

    // إزالة أي محارف غير رقمية
    const numbers = value.replace(/[^0-9]/g, '');

    // تحديث رمز التحقق
    setCode(numbers);

    // التأكد من إدخال خمسة أرقام
    if (numbers.length === 5) {

      // مقارنة الرمز المدخل بالرمز التجريبي
      if (numbers === DEMO_CODE) {

        // فتح قائمة المحادثات وإزالة شاشات تسجيل الدخول
        navigation.reset({
          index: 0,
          routes: [{ name: 'ChatList' }]
        });

      } else {

        // إظهار رسالة عند إدخال رمز خاطئ
        Alert.alert(
          'Incorrect Code',
          'Please enter the correct verification code.'
        );

        // تفريغ الرمز للسماح بالمحاولة مرة أخرى
        setCode('');

      }
    }
  };


  // بداية تصميم واجهة المستخدم
  return (

    <SafeAreaView style={styles.container}>

      {/* زر الرجوع لتعديل رقم الهاتف */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >

        <Text style={styles.backText}>←</Text>

      </TouchableOpacity>


      {/* عرض رقم الهاتف المستلم من الشاشة السابقة */}
      <Text style={styles.phoneNumber}>
        {phoneNumber}
      </Text>


      {/* نص توضيحي للمستخدم */}
      <Text style={styles.description}>
        Enter the 5-digit verification code
        {'\n'}
        for your phone number.
      </Text>


      {/* حاوية مربعات رمز التحقق */}
      <View style={styles.codeContainer}>

        {/* إنشاء خمسة مربعات باستخدام الدالة map */}
        {[0, 1, 2, 3, 4].map((index) => (

          <View
            key={index}

            // تمييز المربع الحالي باللون الأزرق
            style={[
              styles.codeBox,
              code.length === index && styles.activeBox
            ]}
          >

            {/* عرض الرقم المقابل لكل مربع */}
            <Text style={styles.codeText}>
              {code[index] || ''}
            </Text>

          </View>

        ))}


        {/* حقل واحد شفاف يستقبل الأرقام فوق المربعات */}
        <TextInput
          style={styles.hiddenInput}
          value={code}
          onChangeText={handleVerification}
          keyboardType="number-pad"
          maxLength={5}
          autoFocus={true}
          caretHidden={true}
          accessibilityLabel="Verification code"
        />

      </View>


      {/* زر تعديل رقم الهاتف */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
      >

        <Text style={styles.editText}>
          Edit phone number
        </Text>

      </TouchableOpacity>

    </SafeAreaView>

  );
}


// تنسيقات شاشة التحقق
const styles = StyleSheet.create({

  // تنسيق الحاوية الرئيسية
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 25,
  },

  // تنسيق مساحة زر الرجوع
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

  // تنسيق رقم الهاتف
  phoneNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222222',
    marginBottom: 15,
  },

  // تنسيق النص التوضيحي
  description: {
    fontSize: 16,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 24,
  },

  // ترتيب مربعات التحقق بشكل أفقي
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
    marginBottom: 30,
    position: 'relative',
  },

  // تنسيق كل مربع من مربعات التحقق
  codeBox: {
    width: '17%',
    height: 65,
    borderWidth: 1.5,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // تمييز المربع الذي سيستقبل الرقم التالي
  activeBox: {
    borderColor: '#2AABEE',
    borderWidth: 2,
  },

  // تنسيق الأرقام داخل المربعات
  codeText: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#222222',
  },

  // جعل حقل الإدخال يغطي المربعات بشكل شفاف
  hiddenInput: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0,
  },

  // تنسيق زر تعديل رقم الهاتف
  editText: {
    fontSize: 16,
    color: '#2AABEE',
    textAlign: 'center',
    fontWeight: '500',
  },

});