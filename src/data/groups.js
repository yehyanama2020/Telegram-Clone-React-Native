// استيراد بيانات جهات الاتصال
import contacts from './contacts';


// استيراد بيانات المستخدم الحالي من الملف المستقل
import currentUser from './user';

// إعادة تصدير المستخدم للحفاظ على الاستيرادات السابقة
export { currentUser };




// دالة استخراج بيانات عضو باستخدام معرفه
const getMember = (id) => {

  // البحث عن الشخص المطلوب داخل مصفوفة جهات الاتصال
  return contacts.find(

    (contact) => contact.id === id

  );

};





// إنشاء مصفوفة تحتوي على بيانات المجموعات
const groups = [

  // =====================================
  // المجموعة الأولى React Native Students
  // =====================================

  {
    // معرف المجموعة المطابق لمعرفها في chats.js
    id: '2',

    // اسم المجموعة
    name: 'React Native Students',

    // الصورة الشخصية للمجموعة الأولى
image: require('../../assets/media/photo7.jpg'),

    // الأحرف المستخدمة في الصورة الرمزية
    avatar: 'RN',

    // لون خلفية الصورة الرمزية
    color: '#66BB6A',

    // وصف المجموعة
    description:
      'A group for React Native students to share lessons, assignments and programming ideas.',

    // معرف المشرف على المجموعة
    adminId: '1',

    // قائمة أعضاء المجموعة
    members: [

      // المستخدم الحالي
      currentUser,

      // Ahmad Ali
      getMember('1'),

      // Mohammed Saleh
      getMember('3'),

      // Omar Hassan
      getMember('5'),

      // Ali Khaled
      getMember('7'),

      // Khaled Ahmed
      getMember('9'),

    ],

  },


  // =====================================
  // المجموعة الثانية Programming Team
  // =====================================

  {
    // معرف المجموعة
    id: '6',

    // اسم المجموعة
    name: 'Programming Team',

    // الصورة الشخصية للمجموعة الثانية
image: require('../../assets/media/photo8.jpg'),

    // الأحرف الأولى لاسم المجموعة
    avatar: 'PT',

    // لون الصورة الرمزية
    color: '#5C6BC0',

    // وصف المجموعة
    description:
      'A programming team working together on software development projects.',

    // معرف المشرف على المجموعة
    adminId: '5',

    // قائمة أعضاء المجموعة
    members: [

      // المستخدم الحالي
      currentUser,

      // Omar Hassan
      getMember('5'),

      // Ali Khaled
      getMember('7'),

      // Yousef Mahmoud
      getMember('10'),

    ],

  },

];


// تصدير بيانات المجموعات
export default groups;