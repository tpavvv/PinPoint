PinPoint is a mobile application developed using React Native, TypeScript, and Expo that allows users to discover nearby landmarks, capture their current location, and create a personalized journal of places they have visited.
Features
- Personal Location Journal: Create and organize memories of visited locations.
- GPS Location Capture: Retrieve the user's current geographic coordinates using device location services.
- Nearby Landmark Discovery: Discover nearby points of interest through the Wikipedia API.
- Location Categories: Organize memories into different categories.
- Favorites: Double-tap a memory to add or remove it from favorites.
- Persistent Storage: Save memories locally so they remain available after closing and reopening the application.
- Custom Interface: A modern dark-themed interface with mint-green accents and a custom application icon.

Application Screens
Screen &	Description
Home:	Displays saved memories and collection statistics.
Explore:	Discovers nearby landmarks using GPS and the Wikipedia API.
Add Memory:	Allows users to create a memory with location information, a category, and personal notes.
Place Details:	Displays detailed information about a saved memory.
Favorites:	Displays memories marked as favorites.


Technologies Used
- React Native
- TypeScript
- Expo
- React Navigation
- Expo Location
- AsyncStorage
- React Native Gesture Handler
- Wikipedia Geosearch API
- Expo Vector Icons

Project Structure
PinPoint/
├── assets/
├── components/
│   └── MemoryCard.tsx
├── screens/
│   ├── HomeScreen.tsx
│   ├── ExploreScreen.tsx
│   ├── AddMemoryScreen.tsx
│   ├── PlaceDetailScreen.tsx
│   └── FavoritesScreen.tsx
├── services/
│   ├── storage.ts
│   ├── location.ts
│   └── wikipedia.ts
├── App.tsx
├── app.json
├── types.ts
├── theme.ts
└── package.json

Installation and Setup
Prerequisites
- Node.js
- npm
- Expo Go on a compatible mobile device

Running the Application
1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Install the required dependencies:
npm install
4. Start the Expo development server:
npx expo start
5. Scan the generated QR code using Expo Go to launch the application.
API Integration

PinPoint uses the free Wikipedia Geosearch API to retrieve nearby landmarks based on the user's geographic coordinates. No API key is required.
Location and Privacy
Location permissions are requested when the user accesses location-based functionality. Coordinates are sent to the Wikipedia API when searching for nearby landmarks. Saved memories are stored locally on the user's device using AsyncStorage.

Project Requirements
- [x] React Native application
- [x] Four or more screens
- [x] Data passed between screens
- [x] Device location data capture
- [x] Persistent local storage
- [x] Free external API integration
- [x] TypeScript enums
- [x] Multi-tap gesture functionality
- [x] Custom application icon
- [x] GitHub repository submission

Author
Thomas Pavletich

Iona University

Computer Science – Cybersecurity

Mobile Application Development – Project 3

Fall 2026
