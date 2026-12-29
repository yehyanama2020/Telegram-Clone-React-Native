// إنشاء مصفوفة تحتوي على بيانات القنوات التجريبية
// سيتم استخدام هذه البيانات في شاشة القناة ومعلوماتها

const channels = [

  // =====================================
  // القناة الأولى Technology News
  // =====================================

  {
    // معرف القناة المطابق لمعرفها داخل chats.js
    id: '4',

    // اسم القناة
    name: 'Technology News',

    // الأحرف الأولى من اسم القناة
    avatar: 'TN',

    // لون الصورة الرمزية
    color: '#FF7043',

    // الصورة الشخصية للقناة
    image: require('../../assets/media/photo3.jpg'),

    // وصف القناة
    description:
      'Stay updated with the latest technology news, programming tips and software updates.',

    // عدد المشتركين التجريبي
    subscribers: 12500,

    // اسم المستخدم الخاص بالقناة
    username: 'technology_news_demo',

    // رابط عام تجريبي للقناة
    link: 'https://t.me/technology_news_demo',

    // تحديد أن القناة عامة
    isPublic: true,

  },


  // =====================================
  // القناة الثانية Learn English
  // =====================================

  {
    // معرف القناة المطابق لمعرفها داخل chats.js
    id: '8',

    // اسم القناة
    name: 'Learn English',

    // الأحرف الأولى من اسم القناة
    avatar: 'LE',

    // لون الصورة الرمزية
    color: '#FFA726',

    // الصورة الشخصية للقناة
    image: require('../../assets/media/photo5.jpg'),

    // وصف القناة
    description:
      'Improve your English skills with daily vocabulary, grammar lessons and useful expressions.',

    // عدد المشتركين التجريبي
    subscribers: 8750,

    // اسم المستخدم الخاص بالقناة
    username: 'learn_english_demo',

    // رابط عام تجريبي للقناة
    link: 'https://t.me/learn_english_demo',

    // تحديد أن القناة عامة
    isPublic: true,

  },

];


// تصدير بيانات القنوات لاستخدامها في الشاشات الأخرى
export default channels;