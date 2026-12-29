# AI Usage Documentation

## 1. Project Information

- **Project Name:** Telegram Clone
- **Framework:** React Native
- **Development Environment:** Expo and Visual Studio Code
- **Target Platform:** Android
- **AI Tool:** ChatGPT by OpenAI

---

## 2. Purpose of Using AI

ChatGPT was used as a development assistant during the
implementation of the Telegram Clone project.

It helped with designing reusable components, implementing
navigation, managing local application data, improving the
user interface, supporting dark mode, and resolving errors.

---

## 3. Example of an Actual AI Prompt

### Development Task

Updating the Chat List screen and the reusable ChatItem
component to support light mode, dark mode, and custom
accent colors.

### Original User Prompt

The following request was sent to ChatGPT after sharing
the existing source code of ChatListScreen.js and ChatItem.js.

> أعطيني الملفين كاملين بعد التعديلات هنا في المحادثة
>
> عشان أنسخهم وألصقهم

### English Translation

> Give me both complete files after applying the modifications
> here in the conversation so I can copy and paste them.

### Conversation Context

The requested modifications included:

- Supporting light and dark themes.
- Applying the selected accent color.
- Updating text and background colors.
- Preserving existing navigation functionality.
- Supporting adjustable message preview text size.
- Adding Arabic explanatory comments.

---

## 4. AI-Generated Output

ChatGPT generated updated versions of the following files:

- src/screens/ChatListScreen.js
- src/components/ChatItem.js

The following excerpts are taken from the generated response.

### Example 1: Accessing Theme Settings

```javascript
// الحصول على ألوان المظهر الحالي وحجم الخط
const { theme, fontSize, isDarkMode } = useTheme();
```

This code allows the component to access the current theme,
selected text size, and dark mode state through React Context.

### Example 2: Dynamic Background Color

```javascript
style={[
  styles.container,

  // تغيير خلفية المحادثة حسب المظهر الحالي
  { backgroundColor: theme.background },
]}
```

The background color changes automatically according to
the selected application theme.

### Example 3: Dynamic Unread Message Badge

```javascript
// تحديد لون عداد الرسائل غير المقروءة
// المحادثات المكتومة تحصل على عداد رمادي
// المحادثات العادية تحصل على اللون المختار
const badgeColor = chat.muted
  ? (isDarkMode ? '#52677A' : '#858F99')
  : theme.accent;
```

This code determines the unread message badge color
according to the notification state and selected theme.

### Example 4: Reusable Chat Component

```javascript
<ChatItem

  chat={item}

  onPress={() => openChat(item)}

/>
```

The ChatItem component receives conversation data through
props and executes the navigation function when pressed.

This component is reused in the main chat list and global
search results.

---

## 5. How the AI Output Was Used

The generated code was integrated into the React Native
project and tested using Expo Go on an Android emulator.

The implementation was reviewed to ensure that it worked
with the existing project structure, navigation routes,
and shared application data.

The following features were tested:

- Switching between light and dark modes.
- Changing the application accent color.
- Changing the message text size.
- Opening private conversations.
- Opening group conversations.
- Opening channels.
- Displaying unread message badges.
- Opening and closing the side menu.

---

## 6. Further Modifications and Improvements

After integrating the AI-generated output, additional
AI-assisted improvements were implemented and tested.

### Contact Profile Images

The original implementation displayed the initials of
each contact inside a colored circle.

A reusable ContactAvatar component was later added to
display locally stored fictional profile images.

The original initials were preserved as a fallback when
a profile image is unavailable.

### Theme Consistency

Theme support was extended to additional screens,
including:

- Private Chat
- Group Chat
- Channel Feed
- Channel Information
- Contact Profile
- Shared Media
- Settings
- Contacts
- Global Search

### User Interface Improvements

Additional improvements included:

- Replacing emoji-based interface indicators with icons.
- Improving search result previews.
- Updating notification switches.
- Improving text and background consistency.
- Applying custom accent colors to interactive elements.

---

## 7. Reusable Components

The application uses reusable components to reduce
code duplication and maintain visual consistency.

| Component | Purpose |
|-----------|---------|
| ChatItem | Displays a conversation in a list |
| ContactItem | Displays contact information |
| ContactAvatar | Displays fictional profile images |
| MessageBubble | Displays incoming and outgoing messages |
| ChannelPost | Displays channel posts and reactions |
| SettingItem | Displays reusable settings rows |
| SideMenu | Displays the navigation menu |

---

## 8. Testing and Validation

The application was tested using an Android emulator
and Expo Go.

Technical validation was performed using the following
commands:

```bash
npx expo-doctor
```

Result:

```text
20/20 checks passed. No issues detected!
```

```bash
npx expo install --check
```

Result:

```text
Dependencies are up to date
```

These checks confirmed that the Expo project passed
the reported configuration and dependency checks.

---

## 9. AI Usage Declaration

ChatGPT was used throughout the development process
for code generation, debugging, interface design,
refactoring, and generating fictional profile images.

The generated solutions were integrated into the project,
tested on an Android emulator, and refined through
successive development iterations.

The application uses fictional data and local state
management without connecting to Telegram servers.

---

## 10. Conclusion

Using AI during the development of this project helped
demonstrate practical applications of React Native
concepts, including:

- Functional Components
- Props
- State Management
- React Hooks
- Context API
- React Navigation
- Conditional Rendering
- Reusable Components
- Dynamic Styling
- FlatList and SectionList

The project demonstrates how AI-assisted development
can be combined with implementation, testing, and
continuous improvement.





---

## 11. AI Conversation Evidence

The following screenshots provide evidence of the actual
interaction with ChatGPT during the development process.

### 11.1 Original AI Prompt

The following screenshot shows the original request
submitted to ChatGPT.

![Original AI Prompt](./screenshots/AI_Prompt.png)

### 11.2 AI-Generated Response

The following screenshot shows part of the AI-generated
code used to improve the reusable ChatItem component
and implement dynamic theme support.

![AI Generated Response](./screenshots/AI_Response.png)