// مصفوفة تحتوي على الرسائل التجريبية لجميع المحادثات
// يتم ربط كل رسالة بالمحادثة الخاصة بها باستخدام chatId

const messages = [

  // ==============================
  // رسائل المحادثة الأولى Ahmad Ali
  // ==============================

  {
    id: '101',
    chatId: '1',
    text: 'Hello, how are you?',
    sender: 'other',
    time: '10:30 AM',
    read: true,
  },

  {
    id: '102',
    chatId: '1',
    text: 'I am fine, thank you.',
    sender: 'me',
    time: '10:32 AM',
    read: true,
  },

  {
    id: '103',
    chatId: '1',
    text: 'Did you finish the assignment?',
    sender: 'other',
    time: '10:35 AM',
    read: true,
  },

  {
    id: '104',
    chatId: '1',
    text: 'Yes, I finished it yesterday.',
    sender: 'me',
    time: '10:40 AM',
    read: true,
  },

  {
    id: '105',
    chatId: '1',
    text: 'Are you ready for the project?',
    sender: 'other',
    time: '10:45 AM',
    read: false,
  },






  // ========================================
// رسائل مجموعة React Native Students
// ========================================

// الرسالة الأولى من أحمد
{
  id: '201',
  chatId: '2',
  senderName: 'Ahmad Ali',
  senderColor: '#1976D2',
  text: 'Good morning everyone!',
  sender: 'other',
  time: '9:00 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// الرسالة الثانية من محمد
{
  id: '202',
  chatId: '2',
  senderName: 'Mohammed Saleh',
  senderColor: '#8E24AA',
  text: 'Good morning Ahmad.',
  sender: 'other',
  time: '9:05 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// رسالة من المستخدم الحالي
{
  id: '203',
  chatId: '2',
  text: 'Hello everyone!',
  sender: 'me',
  time: '9:10 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// رسالة من عمر
{
  id: '204',
  chatId: '2',
  senderName: 'Omar Hassan',
  senderColor: '#00897B',
  text: 'Did you finish the React Native project?',
  sender: 'other',
  time: '9:15 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// رسالة من علي
{
  id: '205',
  chatId: '2',
  senderName: 'Ali Khaled',
  senderColor: '#D81B60',
  text: 'I am still working on the navigation.',
  sender: 'other',
  time: '9:20 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// رسالة من المستخدم الحالي
{
  id: '206',
  chatId: '2',
  text: 'I completed the private chat screen.',
  sender: 'me',
  time: '9:25 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// بداية رسائل اليوم التالي
{
  id: '207',
  chatId: '2',
  senderName: 'Ahmad Ali',
  senderColor: '#1976D2',
  text: 'Good morning students!',
  sender: 'other',
  time: '10:00 AM',
  date: 'Dec 27, 2026',
  read: true,
},

// رسالة من خالد
{
  id: '208',
  chatId: '2',
  senderName: 'Khaled Ahmed',
  senderColor: '#EF6C00',
  text: 'Can anyone share the lecture notes?',
  sender: 'other',
  time: '10:05 AM',
  date: 'Dec 27, 2026',
  read: true,
},

// رسالة من المستخدم الحالي
{
  id: '209',
  chatId: '2',
  text: 'Yes, I will send them later.',
  sender: 'me',
  time: '10:10 AM',
  date: 'Dec 27, 2026',
  read: true,
},

// رسالة من محمد
{
  id: '210',
  chatId: '2',
  senderName: 'Mohammed Saleh',
  senderColor: '#8E24AA',
  text: 'When is the React Native exam?',
  sender: 'other',
  time: '10:20 AM',
  date: 'Dec 27, 2026',
  read: false,
},

// رسالة من عمر
{
  id: '211',
  chatId: '2',
  senderName: 'Omar Hassan',
  senderColor: '#00897B',
  text: 'The exam is tomorrow.',
  sender: 'other',
  time: '10:30 AM',
  date: 'Dec 27, 2026',
  read: false,
},




  // ==============================
  // رسائل المحادثة الثالثة Mohammed Saleh
  // ==============================

  {
    id: '301',
    chatId: '3',
    text: 'Can you send me the file?',
    sender: 'other',
    time: '10:00 AM',
    read: true,
  },

  {
    id: '302',
    chatId: '3',
    text: 'Yes, of course.',
    sender: 'me',
    time: '10:10 AM',
    read: true,
  },

  {
    id: '303',
    chatId: '3',
    text: 'Thank you so much!',
    sender: 'other',
    time: '10:15 AM',
    read: true,
  },


  // ========================================
// منشورات قناة Technology News
// ========================================


// المنشور الأول - منشور نصي
{
  // المعرف الخاص بالمنشور
  id: '401',

  // معرف القناة التي ينتمي إليها المنشور
  chatId: '4',

  // تحديد نوع المنشور بأنه نصي
  postType: 'text',

  // عنوان المنشور
  title: 'Welcome to Technology News',

  // محتوى المنشور
  text: 'Discover the latest technology news, programming tips and software development updates. Stay connected with us for more useful content.',

  // تحديد أن المنشور صادر من القناة
  sender: 'other',

  // تاريخ النشر
  date: 'Dec 25, 2026',

  // وقت النشر
  time: '9:00 AM',

  // عدد المشاهدات التجريبي
  views: 1250,

  // حالة قراءة المنشور
  read: true,

  // تخزين أنواع التفاعلات وأعدادها
  reactions: {
    like: 125,
    love: 54,
    fire: 32,
  },

  // تخزين التفاعل الذي اختاره المستخدم الحالي
  userReaction: null,

},


// المنشور الثاني - منشور يحتوي على صورة
{
  id: '402',

  chatId: '4',

  // تحديد أن المنشور يحتوي على صورة
  postType: 'image',

  // استدعاء الصورة المحلية من مجلد assets
  image: require('../../assets/media/photo1.jpg'),

  // عنوان المنشور
  title: 'Technology and Photography',

  // النص المرفق بالصورة
  text: 'Modern smartphone cameras allow us to capture beautiful moments with incredible detail.',

  sender: 'other',

  date: 'Dec 26, 2026',

  time: '11:30 AM',

  // عدد المشاهدات
  views: 2540,

  read: true,

  // أعداد التفاعلات
  reactions: {
    like: 210,
    love: 98,
    fire: 65,
  },

  // لم يتفاعل المستخدم مع المنشور بعد
  userReaction: null,

},


// المنشور الثالث - منشور نصي
{
  id: '403',

  chatId: '4',

  postType: 'text',

  title: 'React Native Development',

  // استخدام \n للانتقال إلى سطر جديد
  text: 'Why learn React Native?\n\n• Build Android and iOS apps.\n• Use JavaScript.\n• Create reusable components.\n• Develop applications faster.',

  sender: 'other',

  date: 'Dec 27, 2026',

  time: '2:15 PM',

  views: 1850,

  read: true,

  reactions: {
    like: 175,
    love: 73,
    fire: 91,
  },

  userReaction: null,

},


// المنشور الرابع - منشور يحتوي على صورة
{
  id: '404',

  chatId: '4',

  postType: 'image',

  // استدعاء صورة محلية أخرى
  image: require('../../assets/media/photo2.jpg'),

  title: 'Weekly Technology Update',

  text: 'New updates are available.',

  sender: 'other',

  date: 'Dec 28, 2026',

  time: '9:50 AM',

  views: 3200,

  read: false,

  reactions: {
    like: 320,
    love: 150,
    fire: 110,
  },

  userReaction: null,

},


  // ==============================
  // رسائل المحادثة الخامسة Omar Hassan
  // ==============================

  {
    id: '501',
    chatId: '5',
    text: 'Do you have a meeting today?',
    sender: 'me',
    time: '9:00 AM',
    read: true,
  },

  {
    id: '502',
    chatId: '5',
    text: 'See you tomorrow.',
    sender: 'other',
    time: '9:20 AM',
    read: false,
  },


  // ========================================
// رسائل مجموعة Programming Team
// ========================================

// رسالة من عمر
{
  id: '601',
  chatId: '6',
  senderName: 'Omar Hassan',
  senderColor: '#00897B',
  text: 'Good morning team!',
  sender: 'other',
  time: '8:00 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// رسالة من يوسف
{
  id: '602',
  chatId: '6',
  senderName: 'Yousef Mahmoud',
  senderColor: '#E53935',
  text: 'Good morning Omar.',
  sender: 'other',
  time: '8:05 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// رسالة من المستخدم الحالي
{
  id: '603',
  chatId: '6',
  text: 'What should we do today?',
  sender: 'me',
  time: '8:10 AM',
  date: 'Dec 26, 2026',
  read: true,
},

// رسالة من عمر
{
  id: '604',
  chatId: '6',
  senderName: 'Omar Hassan',
  senderColor: '#00897B',
  text: 'We should start our project.',
  sender: 'other',
  time: '8:30 AM',
  date: 'Dec 27, 2026',
  read: true,
},

// رسالة من علي
{
  id: '605',
  chatId: '6',
  senderName: 'Ali Khaled',
  senderColor: '#D81B60',
  text: 'I finished the design.',
  sender: 'other',
  time: '8:45 AM',
  date: 'Dec 27, 2026',
  read: false,
},


  // ==============================
  // رسائل المحادثة السابعة Ali Khaled
  // ==============================

  {
    id: '701',
    chatId: '7',
    text: 'Good morning!',
    sender: 'other',
    time: '8:00 AM',
    read: true,
  },


  // ========================================
// منشورات قناة Learn English
// ========================================


// المنشور الأول - منشور تعليمي نصي
{
  id: '801',

  // معرف قناة تعلم اللغة الإنجليزية
  chatId: '8',

  // تحديد نوع المنشور
  postType: 'text',

  // عنوان الدرس
  title: 'Daily English Vocabulary',

  // الكلمات التعليمية
  text: 'Learn these useful words today:\n\n• Improve = Make better\n• Achieve = Reach a goal\n• Practice = Repeat to learn\n• Knowledge = Information and understanding',

  sender: 'other',

  date: 'Dec 25, 2026',

  time: '8:00 AM',

  // عدد المشاهدات
  views: 980,

  read: true,

  // بيانات التفاعلات
  reactions: {
    like: 85,
    love: 42,
    fire: 15,
  },

  // التفاعل الخاص بالمستخدم الحالي
  userReaction: null,

},


// المنشور الثاني - منشور تعليمي يحتوي على صورة
{
  id: '802',

  chatId: '8',

  postType: 'image',

  // الصورة المرفقة بالمنشور
  image: require('../../assets/media/photo4.jpg'),

  title: 'Describe a Picture',

  text: 'Look at this picture and try to describe it using three English sentences.',

  sender: 'other',

  date: 'Dec 26, 2026',

  time: '10:30 AM',

  views: 1420,

  read: true,

  reactions: {
    like: 115,
    love: 63,
    fire: 26,
  },

  userReaction: null,

},


// المنشور الثالث - منشور نصي
{
  id: '803',

  chatId: '8',

  postType: 'text',

  title: 'Common English Expressions',

  text: 'Useful expressions:\n\n• How are you doing?\n• Nice to meet you.\n• Have a great day.\n• See you tomorrow.',

  sender: 'other',

  date: 'Dec 27, 2026',

  time: '4:00 PM',

  views: 2100,

  read: true,

  reactions: {
    like: 165,
    love: 88,
    fire: 45,
  },

  userReaction: null,

},


// المنشور الرابع - منشور يحتوي على صورة
{
  id: '804',

  chatId: '8',

  postType: 'image',

  // استدعاء الصورة المحلية
  image: require('../../assets/media/photo6.jpg'),

  title: 'English Lesson',

  text: 'Today we will learn new words.',

  sender: 'other',

  date: 'Dec 27, 2026',

  time: '6:30 PM',

  views: 2750,

  read: false,

  reactions: {
    like: 230,
    love: 120,
    fire: 79,
  },

  userReaction: null,

},


  // ==============================
  // رسائل المحادثة التاسعة Khaled Ahmed
  // ==============================

  {
    id: '901',
    chatId: '9',
    text: 'I will call you later.',
    sender: 'other',
    time: 'Yesterday',
    read: true,
  },


  // ==============================
  // رسائل المحادثة العاشرة Yousef Mahmoud
  // ==============================

  {
    id: '1001',
    chatId: '10',
    text: 'The file has been sent.',
    sender: 'other',
    time: 'Sunday',
    read: true,
  },

];


// تصدير مصفوفة الرسائل لاستخدامها في الشاشات الأخرى
export default messages;