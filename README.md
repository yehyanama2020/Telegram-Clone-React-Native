# Telegram Clone — React Native

A mobile application prototype inspired by Telegram for Android,
developed using React Native and Expo as an academic project
for the Cross-Platform Mobile Application Development course.

The project implements 20 interconnected screens with interactive
navigation, local messaging, group and channel creation,
shared media, and customizable appearance settings.

---

## 1. Project Overview

The main objective of this project is to demonstrate practical
knowledge of cross-platform mobile application development
using React Native.

The application uses fictional contacts, sample conversations,
local media, and simulated authentication.

All application data is managed locally without connecting
to Telegram servers or external backend services.

---

## 2. Main Features

### Authentication

- Welcome screen.
- Country selection.
- Automatic dialing code updates.
- Phone number input.
- Simulated verification code.
- Logout confirmation.

### Chats and Messaging

- Private conversations.
- Group conversations.
- Incoming and outgoing message bubbles.
- Local message sending.
- Message timestamps.
- Read indicators.
- Unread message counters.
- Pinned conversations.
- Muted conversations.

### Search and Contacts

- Global search.
- Search by conversation name.
- Search inside messages and channel post titles.
- Alphabetically sorted contacts.
- Contact profile images.
- Contact information and online status.

### Groups

- Searchable member selection.
- Multiple member selection.
- Selected member counter.
- Group creation.
- Group information.
- Administrator identification.
- Member profiles.
- Group notification settings.

### Channels

- Channel creation.
- Text and image posts.
- Post reactions.
- View counters.
- Channel information.
- Subscriber statistics.
- Notification controls.

### Shared Media

- Media thumbnail grid.
- Shared files list.
- Shared link previews.
- Full-screen image viewer.
- Horizontal image navigation.
- Image captions and sender information.

### Appearance

- Light mode.
- Dark mode.
- Custom accent colors.
- Adjustable message text size.
- Live conversation preview.
- Reset appearance settings.

---

## 3. Implemented Screens

The application includes all 20 screens required by the
course project specification.

| No. | Screen | Description |
|-----|--------|-------------|
| 01 | Welcome | Application introduction |
| 02 | Phone Number | Country and phone number input |
| 03 | Verification Code | Simulated authentication |
| 04 | Chat List | Main conversations list |
| 05 | Global Search | Search chats and messages |
| 06 | Contacts | Browse and search contacts |
| 07 | New Message | Start conversations |
| 08 | Private Chat | Send and display local messages |
| 09 | Contact Profile | View contact information |
| 10 | Shared Media | Browse media, files and links |
| 11 | Media Viewer | View full-screen images |
| 12 | Group Chat | Group conversations |
| 13 | Group Information | View group details and members |
| 14 | Select Members | Select members for a new group |
| 15 | Group Details | Enter group name and create group |
| 16 | Channel Feed | Browse posts and reactions |
| 17 | Channel Information | View channel details |
| 18 | New Channel | Create a local channel |
| 19 | Settings | Account information and settings |
| 20 | Chat Appearance | Customize theme, colors and text size |

---

## 4. Technologies Used

| Technology | Purpose |
|------------|---------|
| React Native | Mobile application development |
| Expo SDK 58 | Development and testing environment |
| JavaScript | Application programming language |
| React Navigation | Navigation between screens |
| React Context API | Shared application state |
| React Hooks | Component state and lifecycle management |
| Expo Vector Icons | Interface icons |
| Expo Font | Font and icon support |
| Expo Status Bar | Status bar customization |
| Safe Area Context | Safe screen layout |

---

## 5. Development Environment

- Operating System: Windows
- Code Editor: Visual Studio Code
- Mobile Framework: React Native
- Development Platform: Expo
- Target Platform: Android
- Testing Environment: Android Emulator
- Virtual Device: Pixel 7
- Android API Level: 36
- AI Assistant: ChatGPT by OpenAI

---

## 6. Project Structure

| File or Folder | Description |
|----------------|-------------|
| App.js | Main application component |
| index.js | Application entry point |
| app.json | Expo application configuration |
| package.json | Project dependencies and scripts |
| package-lock.json | Dependency version lock file |
| src/screens/ | Application screens |
| src/components/ | Reusable UI components |
| src/context/ | Shared state management |
| src/navigation/ | Screen navigation configuration |
| src/data/ | Local sample data |
| src/styles/ | Theme and styling configuration |
| assets/media/ | Local sample images |
| assets/avatars/ | Fictional profile images |
| AI_Documentation/ | AI usage documentation and screenshots |

---

## 7. Installation and Setup

### Prerequisites

Before running the project, install the following tools:

- Node.js
- npm
- Expo Go compatible with the project SDK
- Android Studio and Android Emulator if using a virtual device

Visual Studio Code is recommended for editing the project.

### Step 1 — Download the Project

Download the repository as a ZIP file from GitHub and extract it.

Alternatively, clone the repository using its GitHub URL.

### Step 2 — Open the Project

Open the extracted project folder in Visual Studio Code.

Open a terminal inside the project root directory.

### Step 3 — Install Dependencies

Run the following command:

```bash
npm install
```

### Step 4 — Start the Android Emulator

Open Android Studio Device Manager and start an available
Android Virtual Device.

Alternatively, if the Android Emulator is available in your
system PATH, list the installed virtual devices:

```bash
emulator -list-avds
```

Start the desired virtual device using its name.

Example:

```bash
emulator -avd ReactNative_Pixel7
```

Replace the example device name with the name of your
installed virtual device.

### Step 5 — Start the Expo Development Server

Run the following command:

```bash
npx expo start
```

Windows PowerShell users who encounter script execution
restrictions can use:

```powershell
npx.cmd expo start
```

### Step 6 — Run the Application

After the Expo development server starts:

- Press `a` to open the application on Android.
- Alternatively, scan the QR code using a compatible Expo Go app.
- Press `r` to reload the application.
- Press `Ctrl + C` to stop the development server.

---

## 8. Demo Authentication

This application uses simulated authentication for educational
and demonstration purposes.

Use the following sample information to access the application.

| Field | Demo Value |
|-------|------------|
| Country | Palestine |
| Dialing Code | +970 |
| Phone Number | 599123456 |
| Verification Code | 12345 |

### Login Instructions

1. Open the application.
2. Press Start Messaging.
3. Select Palestine.
4. Enter the sample phone number.
5. Press Continue.
6. Enter the verification code `12345`.
7. The application will open the main chat list.

No real SMS message is sent.

No real Telegram account is required.

---

## 9. Application State Management

The application uses the React Context API to manage
shared data between screens.

### ChatContext

Responsible for managing:

- Conversations.
- Messages.
- Unread message counters.
- Notification preferences.
- Group creation.
- Channel creation.
- Post reactions.

### ThemeContext

Responsible for managing:

- Light and dark themes.
- Accent colors.
- Message text size.
- Appearance customization.
- Resetting appearance settings.

The application uses local in-memory state.

Changes made during a session may reset after a full
application reload or restart.

---

## 10. Reusable Components

The project follows a component-based development approach
to improve code organization and reduce duplication.

| Component | Responsibility |
|-----------|----------------|
| ChatItem | Displays a conversation row |
| ContactItem | Displays contact details and selection state |
| ContactAvatar | Displays fictional profile images |
| MessageBubble | Displays incoming and outgoing messages |
| ChannelPost | Displays channel posts and reactions |
| SettingItem | Displays reusable settings rows |
| SideMenu | Displays the application side menu |

---

## 11. Suggested Testing Scenarios

### Private Messaging

1. Open Ahmad Ali's conversation.
2. Send a new message.
3. Open the contact profile.
4. Change notification settings.
5. Browse shared media.
6. Open an image in full-screen mode.

### Global Search

1. Open the search screen.
2. Search for `Ahmad`.
3. Search for `vocabulary`.
4. Open a matching result.

### Group Creation

1. Open New Message.
2. Select New Group.
3. Select one or more contacts.
4. Press Next.
5. Enter a group name.
6. Press Create.
7. Open the newly created group information screen.

### Channel Creation

1. Open New Message.
2. Select New Channel.
3. Enter a channel name and description.
4. Press Create Channel.
5. Open the channel information screen.

### Channel Interactions

1. Open Technology News.
2. Browse text and image posts.
3. Select and change post reactions.
4. Toggle channel notifications.

### Appearance Customization

1. Open Settings.
2. Select Chat Appearance.
3. Enable Dark Mode.
4. Change the accent color.
5. Adjust the text size.
6. Observe the live preview.
7. Return to the chat list and inspect the changes.

---

## 12. Project Validation

The following commands were executed during development
to validate the Expo project configuration and dependencies.

### Expo Doctor

```bash
npx expo-doctor
```

Recorded result:

```text
20/20 checks passed. No issues detected!
```

### Dependency Compatibility

```bash
npx expo install --check
```

Recorded result:

```text
Dependencies are up to date
```

The application was also manually tested using Expo Go
on an Android emulator.

---

## 13. Artificial Intelligence Usage

ChatGPT was used as an AI development assistant during
the implementation of this project.

AI-assisted development included:

- Creating reusable components.
- Designing React Native interfaces.
- Implementing navigation.
- Debugging application errors.
- Improving theme consistency.
- Refactoring repeated code.
- Generating fictional profile images.
- Explaining programming concepts.
- Preparing project documentation.

The AI-generated solutions were integrated into the
application and refined through testing and development.

The complete AI usage documentation, including an actual
prompt, generated code excerpts, and conversation screenshots,
is available below.

[View AI Usage Documentation](./AI_Documentation/AI_Usage.md)

---

## 14. Project Limitations

This project is an academic user interface prototype.

The following features are outside its current scope:

- Real SMS verification.
- Real Telegram account authentication.
- Telegram server integration.
- Backend database services.
- Real-time communication between devices.
- Persistent storage of newly created conversations.
- Real push notifications.

The application uses local sample data to demonstrate
the required user interface and interactions.

---

## 15. Educational Objectives

This project demonstrates practical understanding of:

- React Native components.
- JSX syntax.
- Props and state.
- Functional components.
- useState.
- useEffect.
- useRef.
- React Context API.
- FlatList and SectionList.
- Stack navigation.
- Conditional rendering.
- Dynamic styling.
- Responsive layouts.
- Component reusability.
- Local data management.
- AI-assisted software development.

---

## 16. Disclaimer

This project was created for educational purposes only.

Telegram is used as a visual reference for this academic
project.

This application is an independent student prototype and
is not affiliated with, endorsed by, or connected to
Telegram Messenger.

The sample conversations and fictional contact profiles
are intended for demonstration purposes.