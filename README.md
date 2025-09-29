# React Native Expo App

##  Architecture
- App built using React Native + Expo on [snack.expo.dev](https://snack.expo.dev).
- Backend: Node.js + Express server (running at `http://localhost:5000`).
- Frontend: React Native components with navigation using `expo-router`.
- Data Flow:
  1. User interacts with UI in React Native.
  2. Frontend sends requests to backend API.
  3. Backend fetches/returns data and sends it back as JSON response.
  4. Frontend updates the UI based on the API response.

## Approach
- Used functional components and hooks (`useState`, `useEffect`) for state management.
- Chose expo-router for clean navigation and routing between screens.
- Backend APIs secured with authentication logic.
- Followed modular file structure for easy maintenance and readability.
- Integrated AI API (Google Gemni Ai) for handling intelligent responses.

## File Structure
Ai-advisor-app/
│-- backend/ ## Node.js + Express server code
│ │-- index.js
│ │-- .env
│ │-- catalog
│-- frontend/ ## Reusable React Native UI components
│ │-- src
|    |-- components
|    |  |-- ProductCard.js
|    |-- AdvisorScreen.js
|    |-- catalog.js
│-- README.md 
│-- ai_conversation_log.md 

## How to Run
1. Open [snack.expo.dev](https://snack.expo.dev/@prateek12/frontend) and paste frontend code.  
2. Start backend server:  
   ```bash```
   cd backend
   npm install
   node index.js
Server runs at http://localhost:5000.
3. Update API endpoint in frontend if required.
4. Run app on Snack emulator / Expo Go app.