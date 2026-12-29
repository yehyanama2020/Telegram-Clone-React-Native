// مصفوفة تحتوي على بيانات المحادثات التجريبية
// سنستخدم هذه البيانات بدلاً من الاتصال بقاعدة بيانات

const chats = [

  // المحادثة الأولى - محادثة خاصة مثبتة
  {
    id: '1',
    name: 'Ahmad Ali',
    avatar: 'AA',
    color: '#42A5F5',
    lastMessage: 'Are you ready for the project?',
    time: '10:45 AM',
    unread: 3,
    pinned: true,
    muted: false,
    type: 'private',
  },

  // المحادثة الثانية - مجموعة طلابية
  {
    id: '2',
    name: 'React Native Students',
    avatar: 'RN',
    color: '#66BB6A',
    lastMessage: 'Omar: The exam is tomorrow.',
    time: '10:30 AM',
    unread: 12,
    pinned: false,
    muted: true,
    type: 'group',
  },

  // المحادثة الثالثة - محادثة خاصة
  {
    id: '3',
    name: 'Mohammed Saleh',
    avatar: 'MS',
    color: '#AB47BC',
    lastMessage: 'Thank you so much!',
    time: '10:15 AM',
    unread: 0,
    pinned: false,
    muted: false,
    type: 'private',
  },

  // المحادثة الرابعة - قناة تقنية
  {
    id: '4',
    name: 'Technology News',
    avatar: 'TN',
    color: '#FF7043',
    lastMessage: 'New updates are available.',
    time: '9:50 AM',
    unread: 25,
    pinned: false,
    muted: true,
    type: 'channel',
  },

  // المحادثة الخامسة - محادثة خاصة
  {
    id: '5',
    name: 'Omar Hassan',
    avatar: 'OH',
    color: '#26A69A',
    lastMessage: 'See you tomorrow.',
    time: '9:20 AM',
    unread: 1,
    pinned: false,
    muted: false,
    type: 'private',
  },

  // المحادثة السادسة - مجموعة برمجية
  {
    id: '6',
    name: 'Programming Team',
    avatar: 'PT',
    color: '#5C6BC0',
    lastMessage: 'Ali: I finished the design.',
    time: '8:45 AM',
    unread: 7,
    pinned: false,
    muted: false,
    type: 'group',
  },

  // المحادثة السابعة - محادثة خاصة
  {
    id: '7',
    name: 'Ali Khaled',
    avatar: 'AK',
    color: '#EC407A',
    lastMessage: 'Good morning!',
    time: '8:00 AM',
    unread: 0,
    pinned: false,
    muted: false,
    type: 'private',
  },

  // المحادثة الثامنة - قناة تعليمية
  {
    id: '8',
    name: 'Learn English',
    avatar: 'LE',
    color: '#FFA726',
    lastMessage: 'Today we will learn new words.',
    time: 'Yesterday',
    unread: 15,
    pinned: false,
    muted: true,
    type: 'channel',
  },

  // المحادثة التاسعة - محادثة خاصة
  {
    id: '9',
    name: 'Khaled Ahmed',
    avatar: 'KA',
    color: '#78909C',
    lastMessage: 'I will call you later.',
    time: 'Yesterday',
    unread: 0,
    pinned: false,
    muted: false,
    type: 'private',
  },

  // المحادثة العاشرة - محادثة خاصة
  {
    id: '10',
    name: 'Yousef Mahmoud',
    avatar: 'YM',
    color: '#EF5350',
    lastMessage: 'The file has been sent.',
    time: 'Sunday',
    unread: 0,
    pinned: false,
    muted: false,
    type: 'private',
  },

];

// تصدير مصفوفة المحادثات لاستخدامها في الشاشات الأخرى
export default chats;