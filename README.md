# Aether - Frontend

**Intelligence beyond conversation.**

A modern, responsive AI chatbot platform built with React. Aether
provides six specialized AI assistants for fitness, health, career,
entertainment, diet, and books, with persistent conversations, real-time
messaging, customizable response styles, and light and dark themes.

🔗 **Live Application:** https://aether-ai-chatbot-flax.vercel.app/

**Backend API:** https://aether-ai-chatbot-backend-oregon.onrender.com\
**GitHub Repository:**
https://github.com/ishitaverma-cse/AI-Chatbot-Frontend

------------------------------------------------------------------------

## 1. Introduction --- Frontend

Aether is a web-based AI chatbot application designed to provide users
with focused conversational experiences through specialized AI
assistants.

The frontend provides the user interface for account registration and
login, assistant selection, chat conversations, conversation history,
user preferences, and real-time message updates.

Built with React and Vite, the application communicates with the Aether
backend through Axios for REST API requests and Socket.IO Client for
real-time communication.

The interface follows a light, elegant visual direction with a
complementary dark theme. It includes a dedicated assistant landing
page, protected chat routes, a conversation sidebar, and a responsive
chat workspace.

------------------------------------------------------------------------

## 2. Research & Problem Understanding

A single chatbot interface can become difficult to use when users want
help across unrelated topics. Responses may lack a consistent identity,
and conversations can become difficult to organize when every subject is
handled in the same space.

Aether addresses this by presenting six dedicated assistants, each with
a defined purpose and personality:

-   **Fitness AI --- The Motivator:** exercise, workouts, strength
    training, and physical activity.
-   **Health AI --- The Caregiver:** general health education,
    awareness, sleep, hydration, and wellbeing.
-   **Career AI --- The Strategist:** resumes, interviews, job
    searching, professional skills, and career planning.
-   **Entertainment AI --- The Enthusiast:** movies, television, music,
    reviews, recommendations, and pop culture.
-   **Diet AI --- The Nutrition Guide:** general nutrition, balanced
    meal ideas, food choices, and healthy eating habits.
-   **Books AI --- The Bibliophile:** book recommendations, authors,
    genres, summaries, and literary discussions.

The frontend is designed to make these assistants easy to discover and
use while providing:

-   A dedicated landing page for assistant selection.
-   Registration and login flows.
-   Protected conversation pages.
-   Assistant-specific welcome messages and identities.
-   A conversation sidebar for accessing previous chats.
-   Persistent chat history.
-   Real-time updates without manually refreshing the page.
-   Theme and chatbot-name preferences.
-   Casual, professional, and creative response categories.
-   Markdown rendering for structured AI responses.
-   Feedback controls for AI responses.
-   A responsive interface with separate navigation and chat areas.

------------------------------------------------------------------------

## 3. Tech Stack & Why

  -----------------------------------------------------------------------
  Technology                          Why it is used
  ----------------------------------- -----------------------------------
  **React 19**                        Component-based UI development,
                                      reusable components, and
                                      interactive state-driven
                                      interfaces.

  **Vite**                            Fast development server and
                                      optimized production build tooling.

  **Tailwind CSS 4**                  Utility-first styling for
                                      responsive layouts and consistent
                                      visual design.

  **React Router 7**                  Client-side navigation, route
                                      parameters, protected routes, and
                                      redirects.

  **JavaScript (ES Modules)**         Application logic, API
                                      communication, and component
                                      behavior.

  **Socket.IO Client**                Receives real-time conversation
                                      updates from the backend.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 4. Libraries & Their Roles

  -----------------------------------------------------------------------
  Library                             Purpose in Aether
  ----------------------------------- -----------------------------------
  `react`                             Builds reusable UI components and
                                      manages component state.

  `react-dom`                         Renders React components in the
                                      browser.

  `react-router-dom`                  Handles routing, navigation, route
                                      parameters, and protected chat
                                      pages.

  `axios`                             Sends HTTP requests to the backend
                                      REST API.

  `socket.io-client`                  Establishes authenticated real-time
                                      communication with the backend.

  `react-markdown`                    Renders Markdown-formatted AI
                                      responses.

  `remark-gfm`                        Adds GitHub Flavored Markdown
                                      support, including tables and task
                                      lists.

  `lucide-react`                      Provides icons used across the
                                      application.

  `tailwindcss`                       Utility-first CSS framework for
                                      interface styling.

  `@tailwindcss/vite`                 Integrates Tailwind CSS with Vite.

  `vite`                              Development server and production
                                      build tool.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 5. Functionality --- Screenshots

The following screenshots document the application's main user-facing
features. They are stored in the repository under `docs/day-5/`.

### 5.1 AI Assistants Landing Page

The landing page introduces Aether and presents the six specialized
assistants. Each assistant card displays its name, personality,
description, and visual identity.

Users can select an assistant to begin a conversation. The selected
assistant is carried through the authentication flow so that users can
continue to the intended assistant after logging in or registering.

![Aether AI Assistants
Page](docs/day-5/Day-05-Aether-AI-Assistants-Page.png)

### 5.2 User Authentication

Aether provides dedicated login and registration pages.

**Registration** allows new users to create an account using their name,
email, and password. Input validation and backend error handling help
guide the registration process.

**Login** authenticates existing users and restores their saved session
when a valid token is available.

The frontend stores the authentication token in browser local storage
and attaches it to protected API requests.

**Login Page**

![Aether Login Page](docs/day-5/Day-05-Aether-Login-Page.png)

**Registration Page**

![Aether Register Page](docs/day-5/Day-05-Aether-Register-Page.png)

### 5.3 AI Chat Interface

The chat interface provides the main conversational workspace.

It includes:

-   Selected assistant identity and conversation context.
-   User and assistant message presentation.
-   Message composer for sending prompts.
-   Markdown rendering for AI responses.
-   Conversation history and navigation.
-   Assistant-specific welcome content.
-   Loading and error states.
-   Message feedback controls.

![Aether AI Chat
Interface](docs/day-5/Day-05-AI-Chat-Interface-and-Chat-History.png)

### 5.4 Conversation Management

Users can create new conversations, access previous conversations, and
delete conversations.

Each conversation is associated with a selected assistant and response
category. Conversation titles are generated from the first accepted user
message, helping users recognize previous chats.

Conversation data and messages are stored by the backend, allowing users
to return to their chat history after logging in again.

### 5.5 Real-Time Messaging

Aether uses Socket.IO Client to connect to the backend after
authentication.

The frontend joins the active conversation room and listens for the
`new_messages` event. When the backend broadcasts saved user and
assistant messages, the interface can update without requiring a page
refresh.

Socket connections use the user's authentication token.

### 5.6 Theme & User Preferences

Aether supports light and dark themes.

The selected theme is applied globally and is saved as a user preference
through the backend. The frontend also restores the locally saved theme
before React renders to reduce theme flicker during page loading.

Users can also customize the chatbot display name through preferences.

### 5.7 Chat Response Categories

Users can select a response style for a conversation:

-   **Casual** --- friendly and conversational.
-   **Professional** --- polished, structured, and direct.
-   **Creative** --- expressive and imaginative while remaining
    relevant.

The selected category is stored with the conversation and passed to the
backend when generating AI responses.

### 5.8 AI Response Feedback

Users can rate assistant responses as helpful or not helpful. Feedback
is sent to the backend and associated with the corresponding assistant
message. An existing rating can also be removed.

------------------------------------------------------------------------

## 6. Application Routes

The frontend uses React Router for client-side navigation.

  -------------------------------------------------------------------------------
  Route                     Page              Description       Access
  ------------------------- ----------------- ----------------- -----------------
  `/`                       Assistants        Landing page and  Public
                                              assistant         
                                              selection         

  `/login`                  Login             User              Public
                                              authentication    

  `/register`               Register          New user          Public
                                              registration      

  `/chat/:conversationId`   Chat              Conversation      Protected
                                              workspace for a   
                                              selected          
                                              assistant         

  `*`                       Redirect          Redirects unknown Public
                                              routes to `/`     
  -------------------------------------------------------------------------------

The chat route is protected by the authentication context. Users without
a valid authenticated session are redirected to the login page.

------------------------------------------------------------------------

## 7. Local Setup

### Prerequisites

-   Node.js and npm.
-   Aether backend running locally or accessible through the deployed
    API.

### Installation

Clone the repository:

``` bash
git clone https://github.com/ishitaverma-cse/AI-Chatbot-Frontend.git
cd AI-Chatbot-Frontend
npm install
```

### Configure Environment Variables

Create a `.env` file in the frontend project root:

``` env
VITE_API_URL=http://localhost:5000/api
```

For the deployed backend, the production value is:

``` env
VITE_API_URL=https://aether-ai-chatbot-backend-oregon.onrender.com/api
```

**Important:** Vite exposes variables prefixed with `VITE_` to browser
code. Only public configuration values, such as the backend API URL,
should be stored in frontend environment variables. Never place API
keys, JWT secrets, or database credentials in the frontend.

### Run the Development Server

``` bash
npm run dev
```

Vite displays the local development URL, normally:

``` text
http://localhost:5173
```

### Create a Production Build

``` bash
npm run build
```

### Preview the Production Build

``` bash
npm run preview
```

### Run ESLint

``` bash
npm run lint
```

------------------------------------------------------------------------

## 8. Environment Variables

  -----------------------------------------------------------------------
  Variable                            Description
  ----------------------------------- -----------------------------------
  `VITE_API_URL`                      Base URL of the Aether backend API,
                                      including the `/api` prefix.

  -----------------------------------------------------------------------

Example production configuration:

``` env
VITE_API_URL=https://aether-ai-chatbot-backend-oregon.onrender.com/api
```

The Socket.IO client derives the backend origin from this API URL by
removing the `/api` suffix.

------------------------------------------------------------------------

## 9. Project Structure

``` text
AI-Chatbot-Frontend/
├── docs/
│   └── day-5/
│       ├── Day-05-Aether-AI-Assistants-Page.png
│       ├── Day-05-Aether-Login-Page.png
│       ├── Day-05-Aether-Register-Page.png
│       └── Day-05-AI-Chat-Interface-and-Chat-History.png
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/
│   │   ├── axios.js
│   │   └── socket.js
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── auth/
│   │   │   └── ProtectedRoute.jsx
│   │   └── chat/
│   │       └── ConversationSidebar.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── data/
│   │   └── assistantData.jsx
│   ├── pages/
│   │   ├── Assistants.jsx
│   │   ├── Chat.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

------------------------------------------------------------------------

## 10. Deployment

The frontend is deployed using **Vercel**, with the backend hosted
separately on Render.

### Production URL

https://aether-ai-chatbot-flax.vercel.app/

### Deployment Configuration

  Setting                Value
  ---------------------- -----------------
  Hosting platform       Vercel
  Framework              Vite
  Build command          `npm run build`
  Output directory       `dist`
  Environment variable   `VITE_API_URL`

### Production API URL

``` env
VITE_API_URL=https://aether-ai-chatbot-backend-oregon.onrender.com/api
```

When the frontend environment variable changes in Vercel, a new
deployment is required so that the updated value is included in the Vite
production build.

### Client-Side Routing

The repository includes a `vercel.json` rewrite configuration that
directs frontend routes to `index.html`. This allows React Router routes
such as `/chat/:conversationId` to work when users open a route directly
or refresh the browser.

------------------------------------------------------------------------

## 11. Conclusion

Aether's frontend provides the user-facing experience for a specialized
conversational AI platform. It brings together assistant discovery,
authentication, persistent conversations, real-time messaging, response
customization, and user preferences in a single responsive application.

Built with React, Vite, Tailwind CSS, and React Router, the frontend
communicates with the backend through Axios and Socket.IO Client to
deliver a connected chat experience.

Together with the Aether backend, it forms a complete full-stack AI
chatbot application with six specialized assistants and persistent,
real-time conversations.

------------------------------------------------------------------------

**Backend Repository:**
https://github.com/ishitaverma-cse/AI-Chatbot-Backend

**Live Application:** https://aether-ai-chatbot-flax.vercel.app/
