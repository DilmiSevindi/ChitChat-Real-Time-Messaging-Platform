# 💬 ChitChat – Real-Time Messaging Platform

<p align="center">   <img src="screenshots/chitchat-banner.png" alt="ChitChat Real-Time Messaging Platform Banner" width="100%"/> </p>

<h3 align="center">Connect. Communicate. Chat in Real Time.</h3>

<p align="center">   A Full-Stack Cross-Platform Real-Time Messaging Application </p>

<p align="center">   <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>   <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white"/>  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/> <img src="https://img.shields.io/badge/NativeWind-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white"/> </p>

<p align="center">   <img src="https://img.shields.io/badge/Java%20EE-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white"/> <img src="https://img.shields.io/badge/Hibernate-59666C?style=for-the-badge&logo=hibernate&logoColor=white"/> <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white"/> <img src="https://img.shields.io/badge/GlassFish-v5-orange?style=for-the-badge"/> </p>

<p align="center">   <img src="https://img.shields.io/badge/Communication-WebSockets-blue?style=flat-square"/> <img src="https://img.shields.io/badge/Platform-Cross--Platform-success?style=flat-square"/> </p>

---

## 📌 About The Project

**ChitChat** is a full-stack, cross-platform real-time messaging application developed to provide users with a modern and interactive communication experience.

The application features a mobile client built using **React Native, Expo, TypeScript, and NativeWind**, integrated with a **Java EE backend** deployed on GlassFish v5.

WebSocket technology enables real-time messaging, while Hibernate ORM and MySQL support the persistence of user profiles and message histories.

ChitChat demonstrates the integration of modern mobile application development with enterprise Java backend technologies.

## ✨ Key Features

- 💬 **Real-Time Messaging** – WebSocket-based communication.
- 👤 **User Profile Setup** – Create an account with a profile image or avatar.
- 🎭 **Avatar Selection** – Choose an avatar for your user profile.
- 👥 **Contact Management** – Manage contacts within the application.
- 📎 **Media Uploads** – Backend support for media uploads.
- 🗂️ **Message History** – Store and manage message histories.
- 🌙 **Dark & Light Themes** – Switch between different visual themes.
- 📱 **Cross-Platform Mobile Client** – Developed using React Native and Expo.
- 🗄️ **Database Integration** – MySQL database with Hibernate ORM.

## 🛠️ Technology Stack

### Frontend – Mobile Application

| Technology   | Purpose                                       |
| ------------ | --------------------------------------------- |
| React Native | Cross-platform mobile application development |
| Expo         | Mobile development framework                  |
| TypeScript   | Type-safe application development             |
| NativeWind   | Utility-first styling                         |

### Backend – Server Application

| Technology    | Purpose                         |
| ------------- | ------------------------------- |
| Java EE       | Backend application development |
| WebSockets    | Real-time communication         |
| Hibernate ORM | Object-relational mapping       |
| GlassFish v5  | Java application server         |

### Database

| Technology | Purpose                        |
| ---------- | ------------------------------ |
| MySQL      | Relational database management |

## 🏗️ System Architecture

ChitChat follows a full-stack architecture that connects the mobile application with a Java EE backend and MySQL database.

```mermaid
flowchart TD
    A["📱 React Native Mobile Application"]
    B["WebSocket Communication"]
    C["Backend API Communication"]
    D["Java EE Backend - GlassFish v5"]
    E["Hibernate ORM"]
    F[("MySQL Database")]
    G["Media Upload Storage"]

    A --> B
    A --> C
    B --> D
    C --> D
    D --> E
    E --> F
    D --> G
```

### Architecture Overview

1. **Mobile Application:** Provides the user interface and messaging functionality.
2. **WebSocket Communication:** Supports real-time messaging.
3. **Java EE Backend:** Handles backend application functionality.
4. **Hibernate ORM:** Manages object-relational database operations.
5. **MySQL:** Stores application data, including user profiles and message histories.
6. **Media Storage:** Supports uploaded media files.

## 📂 Project Structure

The project contains a mobile frontend and a Java EE backend.

```text
ChitChat/
│
├── frontend/
│   ├── app/
│   ├── src/
│   ├── assets/
│   ├── package.json
│   └── tsconfig.json
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── screenshots/
│   ├── chitchat-banner.png
│   ├── profile-setup.webp
│   ├── chat-screen.png
│   ├── home-screen.png
│   └── settings-screen.png
│
├── .gitignore
└── README.md
```

*Note: This is an illustrative structure. Adjust the folder names and file paths to match your actual project.*

## ⚙️ Installation & Setup

Follow the steps below to set up the project locally.

### Prerequisites

Make sure you have the following tools installed:

- Node.js and npm
- Expo development tools
- Java Development Kit (JDK)
- GlassFish Server v5
- MySQL Server
- Maven (if required by the backend project)

### 1. Clone the Repository

```bash
git clone https://github.com/DilmiSevindi/ChitChat-Real-Time-Messaging-Platform.git
```

Navigate to the project directory:

```bash
cd ChitChat-Real-Time-Messaging-Platform
```

### 2. Frontend Setup

Navigate to your frontend directory:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npx expo start
```

Follow the Expo instructions to run the application on a supported device or emulator.

### 3. Backend Setup

Navigate to your backend directory:

```bash
cd backend
```

Configure the required database connection and application server settings.

If your backend uses Maven, build the application using:

```bash
mvn clean package
```

Deploy the generated application package to GlassFish Server v5 using your project's deployment configuration.

### 4. Database Configuration

1. Start the MySQL server.
2. Create the required application database.
3. Configure the database connection settings.
4. Configure Hibernate according to your project setup.
5. Ensure the backend can connect successfully to MySQL.

**Important:** Update the installation instructions with your actual database name, connection settings, and deployment configuration. Never publish database passwords or private credentials.

## 🎯 Project Objectives

- Build a cross-platform real-time messaging application.
- Implement WebSocket-based communication.
- Integrate React Native with a Java EE backend.
- Apply Hibernate ORM for database persistence.
- Manage application data using MySQL.
- Explore full-stack software architecture and development.

## 🚀 Future Improvements

Potential areas for future development include:

- Enhanced messaging functionality.
- Additional profile customization.
- Improved media sharing experience.
- Additional real-time communication features.
- Further user interface improvements.

## 👩‍💻 Developer

**Dilmi Sevindi**

Software Engineering Student | Full-Stack Developer

Interested in mobile application development, backend engineering, database management, and modern software technologies.

<p align="center"> <a href="https://github.com/DilmiSevindi"> <img src="https://img.shields.io/badge/GitHub-DilmiSevindi-181717?style=for-the-badge&logo=github"/> </a> </p>

## 📄 License & Copyright

**Copyright © 2026 Dilmi Sevindi. All Rights Reserved.**

This project was developed for educational and portfolio purposes.

Unauthorized copying, redistribution, or commercial use of this project's source code without permission from the author is not permitted.

---

<p align="center">   <b>💬 ChitChat – Bringing Conversations to Life!</b>   <br/>   Built with ❤️ by Dilmi Sevindi </p>
