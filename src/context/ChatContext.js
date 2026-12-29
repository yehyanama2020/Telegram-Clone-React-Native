// استيراد React والأدوات الخاصة بإدارة البيانات المشتركة
import React, {
  createContext,
  useContext,
  useState
} from 'react';

// استيراد بيانات المحادثات الافتراضية
import initialChats from '../data/chats';

// استيراد بيانات الرسائل الافتراضية
import initialMessages from '../data/messages';


// استيراد بيانات المجموعات الافتراضية والمستخدم الحالي
import initialGroups, { currentUser } from '../data/groups';

// استيراد بيانات القنوات الافتراضية
import initialChannels from '../data/channels';


// إنشاء Context لمشاركة بيانات المحادثات بين الشاشات
const ChatContext = createContext(null);


// إنشاء المكون المسؤول عن توفير البيانات للشاشات
// children تمثل جميع المكونات الموجودة داخل ChatProvider
export function ChatProvider({ children }) {

  // تخزين قائمة المحادثات داخل State
  const [chats, setChats] = useState(initialChats);

  // تخزين قائمة الرسائل داخل State
  const [messages, setMessages] = useState(initialMessages);

  
  // تخزين بيانات المجموعات داخل State
// للسماح بإضافة مجموعات جديدة أثناء تشغيل التطبيق
const [groups, setGroups] = useState(initialGroups);


// تخزين بيانات القنوات داخل State
// للسماح بإضافة قنوات جديدة أثناء تشغيل التطبيق
const [channels, setChannels] = useState(initialChannels);



  // دالة استخراج الرسائل الخاصة بمحادثة معينة
  const getChatMessages = (chatId) => {

    // إرجاع الرسائل التي يتطابق معرف محادثتها مع المعرف المطلوب
    return messages.filter(

      (message) => message.chatId === chatId

    );

  };


  // دالة إرسال رسالة جديدة
  const sendMessage = (chatId, text) => {

    // إزالة المسافات الزائدة من بداية ونهاية الرسالة
    const trimmedText = text.trim();

    // منع إرسال رسالة فارغة أو تحتوي على مسافات فقط
    if (trimmedText === '') {
      return;
    }


    // الحصول على التاريخ والوقت الحالي
    const now = new Date();


    // الحصول على تاريخ اليوم بصيغة الشهر واليوم والسنة
const currentDate = now.toLocaleDateString('en-US', {

  // عرض اسم الشهر بشكل مختصر
  month: 'short',

  // عرض رقم اليوم
  day: 'numeric',

  // عرض السنة كاملة
  year: 'numeric',

});



    // تحويل الوقت إلى صيغة الساعات والدقائق
    const currentTime = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });


    // إنشاء كائن يحتوي على بيانات الرسالة الجديدة
    const newMessage = {

      // إنشاء معرف للرسالة باستخدام الوقت الحالي ورقم عشوائي
      id: `${Date.now()}-${Math.random()}`,

      // تحديد المحادثة التي تنتمي إليها الرسالة
      chatId: chatId,

      // تخزين محتوى الرسالة
      text: trimmedText,

      // تحديد أن المرسل هو المستخدم الحالي
      sender: 'me',

      // تخزين وقت إرسال الرسالة
      time: currentTime,

      // تخزين تاريخ إرسال الرسالة
date: currentDate,

      // الرسالة الجديدة غير مقروءة بشكل افتراضي
      read: false,

    };


    // إضافة الرسالة الجديدة إلى نهاية مصفوفة الرسائل
    // مع الاحتفاظ بجميع الرسائل السابقة
    setMessages((previousMessages) => [

      ...previousMessages,

      newMessage

    ]);


    // تحديث بيانات المحادثة في القائمة الرئيسية
    setChats((previousChats) =>

      previousChats.map((chat) => {

        // البحث عن المحادثة التي أرسلنا الرسالة إليها
        if (chat.id === chatId) {

          // إرجاع نسخة محدثة من بيانات المحادثة
          return {

            // الاحتفاظ بالبيانات السابقة
            ...chat,

            // تحديث معاينة آخر رسالة
            lastMessage: trimmedText,

            // تحديث توقيت آخر رسالة
            time: currentTime,

            // تصفير عدد الرسائل الواردة غير المقروءة
            unread: 0,

          };

        }

        // إعادة المحادثات الأخرى دون تغيير
        return chat;

      })

    );

  };


  // دالة تحديد رسائل المحادثة كمقروءة عند فتحها
  const markAsRead = (chatId) => {

    // تحديث عداد الرسائل غير المقروءة في قائمة المحادثات
    setChats((previousChats) =>

      previousChats.map((chat) => {

        // التأكد من أننا نتعامل مع المحادثة المطلوبة
        if (chat.id === chatId) {

          return {
            ...chat,
            unread: 0,
          };

        }

        // الاحتفاظ بباقي المحادثات دون تغيير
        return chat;

      })

    );


    // تحديث حالة قراءة الرسائل الواردة في المحادثة
    setMessages((previousMessages) =>

      previousMessages.map((message) => {

        // تعديل الرسائل الواردة فقط داخل المحادثة المحددة
        if (
          message.chatId === chatId &&
          message.sender === 'other'
        ) {

          return {
            ...message,
            read: true,
          };

        }

        // الحفاظ على باقي الرسائل كما هي
        return message;

      })

    );

  };


  // دالة التبديل بين كتم الإشعارات وإلغاء الكتم
const toggleMute = (chatId) => {

  // تحديث قائمة المحادثات
  setChats((previousChats) =>

    // المرور على جميع المحادثات
    previousChats.map((chat) => {

      // البحث عن المحادثة المطلوب تعديلها
      if (chat.id === chatId) {

        // إرجاع نسخة محدثة من المحادثة
        return {

          // الاحتفاظ بجميع البيانات السابقة
          ...chat,

          // عكس حالة كتم الإشعارات
          muted: !chat.muted,

        };

      }

      // إعادة المحادثات الأخرى دون تعديل
      return chat;

    })

  );

};


// دالة إنشاء مجموعة جديدة
// groupName يمثل اسم المجموعة
// selectedMembers يمثل الأعضاء الذين اختارهم المستخدم
const createGroup = (groupName, selectedMembers) => {

  // إزالة المسافات الزائدة من بداية ونهاية اسم المجموعة
  const trimmedName = groupName.trim();


  // منع إنشاء مجموعة دون اسم أو دون أعضاء
  if (trimmedName === '' || selectedMembers.length === 0) {

    return null;

  }


  // إنشاء معرف خاص بالمجموعة الجديدة
  const groupId =
    `group_${Date.now()}_${Math.random().toString(36).slice(2)}`;


  // استخراج الأحرف الأولى من اسم المجموعة
  const groupAvatar = trimmedName

    // تقسيم الاسم إلى كلمات
    .split(/\s+/)

    // أخذ أول كلمتين فقط
    .slice(0, 2)

    // استخراج الحرف الأول من كل كلمة
    .map((word) => word.charAt(0))

    // دمج الأحرف معاً
    .join('')

    // تحويل الأحرف الإنجليزية إلى أحرف كبيرة
    .toUpperCase();


  // تحديد لون افتراضي للصورة الرمزية للمجموعة
  const groupColor = '#26A69A';


  // إنشاء مصفوفة الأعضاء
  // إضافة المستخدم الحالي مع الأشخاص المختارين
  const members = [

    currentUser,

    ...selectedMembers

  ];


  // الحصول على التاريخ والوقت الحالي
  const now = new Date();


  // استخراج الوقت الحالي بصيغة الساعات والدقائق
  const currentTime = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });


  // إنشاء كائن يحتوي على معلومات المجموعة الجديدة
  const newGroup = {

    // معرف المجموعة
    id: groupId,

    // اسم المجموعة الذي أدخله المستخدم
    name: trimmedName,

    // الأحرف الأولى من اسم المجموعة
    avatar: groupAvatar,

    // لون الصورة الرمزية
    color: groupColor,

    // لا توجد صورة فعلية للمجموعة الجديدة حالياً
    image: null,

    // وصف افتراضي للمجموعة الجديدة
    description: 'A new group created by you.',

    // تعيين المستخدم الحالي مشرفاً للمجموعة
    adminId: currentUser.id,

    // تخزين أعضاء المجموعة
    members: members,

  };


  // إنشاء محادثة مرتبطة بالمجموعة الجديدة
  const newChat = {

    // استخدام نفس معرف المجموعة لربط البيانات
    id: groupId,

    // اسم المجموعة
    name: trimmedName,

    // الأحرف الأولى للمجموعة
    avatar: groupAvatar,

    // لون الصورة الرمزية
    color: groupColor,

    // النص الذي يظهر في معاينة المحادثة
    lastMessage: 'Group created',

    // وقت إنشاء المجموعة
    time: currentTime,

    // لا توجد رسائل غير مقروءة
    unread: 0,

    // المجموعة غير مثبتة بشكل افتراضي
    pinned: false,

    // الإشعارات مفعلة بشكل افتراضي
    muted: false,

    // تحديد نوع المحادثة كمجموعة
    type: 'group',

  };


  // إضافة المجموعة الجديدة إلى قائمة المجموعات
  setGroups((previousGroups) => [

    newGroup,

    ...previousGroups

  ]);


  // إضافة المحادثة الجديدة بعد المحادثات المثبتة
  setChats((previousChats) => [

    // الاحتفاظ بالمحادثات المثبتة في الأعلى
    ...previousChats.filter((chat) => chat.pinned),

    // إضافة المجموعة الجديدة
    newChat,

    // إضافة باقي المحادثات غير المثبتة
    ...previousChats.filter((chat) => !chat.pinned)

  ]);


  // إعادة معرف المجموعة لاستخدامه في عملية التنقل
  return groupId;

};


// دالة إضافة التفاعلات على منشورات القنوات
// postId يمثل معرف المنشور
// reactionType يمثل نوع التفاعل الذي اختاره المستخدم
const toggleReaction = (postId, reactionType) => {

  // تحديد أنواع التفاعلات المتاحة داخل التطبيق
  const allowedReactions = ['like', 'love', 'fire'];


  // التأكد من أن نوع التفاعل المطلوب مسموح به
  if (!allowedReactions.includes(reactionType)) {

    return;

  }


  // تحديث مصفوفة الرسائل والمنشورات
  setMessages((previousMessages) =>

    // المرور على جميع الرسائل للبحث عن المنشور المطلوب
    previousMessages.map((message) => {

      // تجاهل الرسائل والمنشورات الأخرى
      // وتجاهل الرسائل التي لا تحتوي على تفاعلات
      if (message.id !== postId || !message.reactions) {

        return message;

      }


      // إنشاء نسخة جديدة من أعداد التفاعلات
      // حتى لا نعدل الكائن الأصلي مباشرة
      const updatedReactions = {

        ...message.reactions

      };


      // الحصول على التفاعل السابق للمستخدم
      const previousReaction = message.userReaction;


      // =========================================
      // الحالة الأولى: إلغاء التفاعل الحالي
      // =========================================

      // إذا ضغط المستخدم على نفس التفاعل مرة أخرى
      if (previousReaction === reactionType) {

        // إنقاص عدد التفاعل بمقدار واحد
        // ومنع نزول العدد إلى قيمة سالبة
        updatedReactions[reactionType] = Math.max(

          0,

          updatedReactions[reactionType] - 1

        );


        // إرجاع نسخة محدثة من المنشور
        return {

          // الاحتفاظ بجميع بيانات المنشور السابقة
          ...message,

          // تحديث أعداد التفاعلات
          reactions: updatedReactions,

          // إزالة التفاعل الخاص بالمستخدم
          userReaction: null,

        };

      }


      // =========================================
      // الحالة الثانية: تغيير التفاعل السابق
      // =========================================

      // التحقق إذا كان المستخدم يمتلك تفاعلاً سابقاً
      if (previousReaction) {

        // إزالة التفاعل السابق قبل إضافة التفاعل الجديد
        updatedReactions[previousReaction] = Math.max(

          0,

          updatedReactions[previousReaction] - 1

        );

      }


      // =========================================
      // الحالة الثالثة: إضافة التفاعل الجديد
      // =========================================

      // زيادة عدد التفاعل الجديد بمقدار واحد
      updatedReactions[reactionType] += 1;


      // إرجاع المنشور بعد تحديث التفاعلات
      return {

        // الاحتفاظ بباقي بيانات المنشور
        ...message,

        // تخزين أعداد التفاعلات الجديدة
        reactions: updatedReactions,

        // تخزين نوع التفاعل الذي اختاره المستخدم
        userReaction: reactionType,

      };

    })

  );

};


// دالة إنشاء قناة جديدة
// channelName يمثل اسم القناة
// description يمثل وصف القناة
const createChannel = (channelName, description) => {

  // إزالة المسافات الزائدة من اسم القناة
  const trimmedName = channelName.trim();

  // إزالة المسافات الزائدة من وصف القناة
  const trimmedDescription = description.trim();


  // منع إنشاء قناة دون اسم
  if (trimmedName === '') {

    return null;

  }


  // الحصول على الوقت الحالي لإنشاء معرف القناة
  const timestamp = Date.now();


  // إنشاء معرف خاص بالقناة الجديدة
  const channelId =
    `channel_${timestamp}_${Math.random().toString(36).slice(2)}`;


  // استخراج الأحرف الأولى من اسم القناة
  const channelAvatar = trimmedName

    // تقسيم الاسم إلى كلمات
    .split(/\s+/)

    // الحصول على أول كلمتين
    .slice(0, 2)

    // استخراج أول حرف من كل كلمة
    .map((word) => word.charAt(0))

    // دمج الأحرف معاً
    .join('')

    // تحويل الأحرف الإنجليزية إلى أحرف كبيرة
    .toUpperCase();


  // تحديد اللون الافتراضي للصورة الرمزية
  const channelColor = '#8E24AA';


  // إنشاء اسم مستخدم تجريبي للقناة
  const channelUsername = `demo_channel_${timestamp}`;


  // إنشاء رابط عام تجريبي للقناة
  const channelLink =
    `https://t.me/${channelUsername}`;


  // الحصول على التاريخ والوقت الحالي
  const now = new Date();


  // تنسيق الوقت الحالي
  const currentTime = now.toLocaleTimeString('en-US', {

    hour: 'numeric',

    minute: '2-digit',

    hour12: true,

  });


  // إنشاء كائن يحتوي على معلومات القناة الجديدة
  const newChannel = {

    // معرف القناة
    id: channelId,

    // اسم القناة الذي أدخله المستخدم
    name: trimmedName,

    // الأحرف الأولى من اسم القناة
    avatar: channelAvatar,

    // لون الصورة الرمزية
    color: channelColor,

    // لا توجد صورة فعلية للقناة الجديدة
    image: null,

    // تخزين وصف القناة الذي أدخله المستخدم
    description: trimmedDescription,

    // المستخدم الحالي هو أول مشترك في القناة
    subscribers: 1,

    // اسم المستخدم التجريبي
    username: channelUsername,

    // الرابط التجريبي للقناة
    link: channelLink,

    // تحديد القناة كقناة عامة بشكل افتراضي
    isPublic: true,

    // تحديد أن المستخدم الحالي هو منشئ القناة
    isOwner: true,

  };


  // إنشاء محادثة مرتبطة بالقناة الجديدة
  const newChat = {

    // استخدام نفس معرف القناة
    id: channelId,

    // اسم القناة
    name: trimmedName,

    // الأحرف الأولى من الاسم
    avatar: channelAvatar,

    // لون الصورة الرمزية
    color: channelColor,

    // النص الذي يظهر في قائمة المحادثات
    lastMessage: 'Channel created',

    // وقت إنشاء القناة
    time: currentTime,

    // لا توجد منشورات غير مقروءة
    unread: 0,

    // القناة غير مثبتة افتراضياً
    pinned: false,

    // الإشعارات مفعلة افتراضياً
    muted: false,

    // تحديد نوع المحادثة كقناة
    type: 'channel',

  };


  // إضافة القناة الجديدة إلى بيانات القنوات
  setChannels((previousChannels) => [

    // وضع القناة الجديدة في البداية
    newChannel,

    // الاحتفاظ بالقنوات السابقة
    ...previousChannels

  ]);


  // إضافة القناة إلى قائمة المحادثات الرئيسية
  setChats((previousChats) => [

    // الاحتفاظ بالمحادثات المثبتة في الأعلى
    ...previousChats.filter((chat) => chat.pinned),

    // إضافة القناة الجديدة
    newChat,

    // الاحتفاظ بباقي المحادثات
    ...previousChats.filter((chat) => !chat.pinned)

  ]);


  // إعادة معرف القناة لاستخدامه في التنقل
  return channelId;

};



  // توفير البيانات والدوال لجميع المكونات الموجودة داخل المزود
  return (

    <ChatContext.Provider

// توفير البيانات والدوال لجميع شاشات التطبيق
value={{

  // قائمة المحادثات
  chats,

  // الرسائل والمنشورات
  messages,

  // بيانات المجموعات
  groups,

  // بيانات القنوات
  channels,

  // استخراج الرسائل والمنشورات
  getChatMessages,

  // إرسال الرسائل
  sendMessage,

  // تحديد الرسائل كمقروءة
  markAsRead,

  // التحكم بالإشعارات
  toggleMute,

  // إنشاء مجموعة جديدة
  createGroup,

  // التحكم بالتفاعلات
  toggleReaction,

  // إنشاء قناة جديدة
  createChannel

}}
    >

      {/* عرض جميع المكونات والشاشات الموجودة داخل المزود */}
      {children}

    </ChatContext.Provider>

  );

}


// إنشاء Custom Hook لتسهيل استخدام البيانات المشتركة
export function useChat() {

  // الوصول إلى البيانات الموجودة داخل ChatContext
  const context = useContext(ChatContext);

  // التأكد من استخدام الدالة داخل ChatProvider
  if (context === null) {

    throw new Error(
      'useChat must be used inside ChatProvider'
    );

  }

  // إرجاع البيانات والدوال للشاشة التي طلبتها
  return context;

}