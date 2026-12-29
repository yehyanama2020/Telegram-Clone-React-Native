// إنشاء كائن يحتوي على بيانات المستخدم الحالي
// جميع البيانات المستخدمة تجريبية لأغراض المشروع

const currentUser = {

  // معرف المستخدم الحالي
  id: 'me',

  // الاسم الذي يظهر داخل قائمة أعضاء المجموعة
  name: 'You',

  // الاسم الكامل الذي يظهر في الإعدادات
  fullName: 'Yahya Abu Neama',

  // الأحرف الأولى من اسم المستخدم
  avatar: 'YA',

  // اللون الافتراضي للصورة الرمزية
  color: '#2AABEE',

  // الصورة الشخصية التجريبية للمستخدم
  image: require('../../assets/media/photo9.jpg'),

  // رقم هاتف تجريبي
  phone: '+970 59X XXX 123',

  // اسم المستخدم التجريبي
  username: 'yahya_demo',

  // حالة الاتصال
  status: 'online',

  // النبذة الشخصية
  bio: 'Mobile Application Developer | React Native Student',

};


// تصدير بيانات المستخدم لاستخدامها في باقي الشاشات
export default currentUser;