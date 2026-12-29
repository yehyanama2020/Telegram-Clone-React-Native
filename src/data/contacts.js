// استيراد بيانات المحادثات الموجودة مسبقاً
import chats from './chats';


// إنشاء كائن يحتوي على المعلومات الإضافية لجهات الاتصال
// كل مفتاح يمثل معرف المحادثة الخاصة بالشخص

const contactDetails = {

  // بيانات المستخدم Ahmad Ali
  '1': {
    username: 'ahmad_ali',
    phone: '+970 59X XXX 101',
    status: 'online',
    bio: 'Computer Science Student',
  },

  // بيانات المستخدم Mohammed Saleh
  '3': {
    username: 'mohammed_saleh',
    phone: '+970 59X XXX 102',
    status: 'last seen recently',
    bio: 'Mobile Application Developer',
  },

  // بيانات المستخدم Omar Hassan
  '5': {
    username: 'omar_hassan',
    phone: '+970 59X XXX 103',
    status: 'online',
    bio: 'Learning React Native',
  },

  // بيانات المستخدم Ali Khaled
  '7': {
    username: 'ali_khaled',
    phone: '+970 59X XXX 104',
    status: 'last seen 5 minutes ago',
    bio: 'Software Engineering Student',
  },

  // بيانات المستخدم Khaled Ahmed
  '9': {
    username: 'khaled_ahmed',
    phone: '+970 59X XXX 105',
    status: 'last seen yesterday',
    bio: 'UI/UX Designer',
  },

  // بيانات المستخدم Yousef Mahmoud
  '10': {
    username: 'yousef_mahmoud',
    phone: '+970 59X XXX 106',
    status: 'last seen recently',
    bio: 'Interested in Technology',
  },

};


// استخراج المحادثات الخاصة فقط واستبعاد المجموعات والقنوات
const privateChats = chats.filter(

  (chat) => chat.type === 'private'

);


// إنشاء مصفوفة جهات الاتصال
// دمج بيانات المحادثة مع المعلومات الإضافية لكل شخص
const contacts = privateChats.map((chat) => {

  return {

    // نسخ البيانات الأساسية مثل الاسم والمعرف واللون
    ...chat,

    // إضافة بيانات الشخص مثل رقم الهاتف والحالة
    ...contactDetails[chat.id],

  };

});


// ترتيب جهات الاتصال أبجدياً حسب الاسم
contacts.sort((a, b) =>

  a.name.localeCompare(b.name)

);


// تصدير قائمة جهات الاتصال لاستخدامها في الشاشات الأخرى
export default contacts;