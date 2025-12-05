# User Likes

A React application that displays random users from the Random User API with a like functionality. Users are displayed in cards with their profile picture, name, email, and a like counter.

## Features

- **Random User Display**: Fetches and displays 10 random users from the Random User API
- **Like System**: Each user card can be liked once
- **Disabled State**: Like button is disabled after clicking to prevent multiple likes
- **Responsive Design**: Dark-themed UI with hover effects and smooth transitions
- **Icons**: Uses Lucide React icons for the like/dislike buttons

## Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **Axios 1.13.2** - HTTP client for API requests
- **Lucide React 0.555.0** - Icon library
- **ESLint** - Code linting

## Installation

1. Clone the repository:

```bash
git clone https://github.com/ItsMeHaxMaster/User_likes.git
cd User_likes
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open your browser and navigate to the local development URL (typically `http://localhost:5173`)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
User_likes/
├── src/
│   ├── components/
│   │   ├── Card.jsx          # User card component
│   │   └── Card.css          # Card styling
│   ├── App.jsx               # Main application component
│   ├── App.css               # App styling
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## How It Works

1. The app fetches 10 random users from the [Random User API](https://randomuser.me/) when it loads
2. Each user is displayed in a card showing:
   - Profile picture
   - Full name (with title)
   - Email address
   - Like counter
   - Like/Dislike buttons
3. Users can click the heart icon to like a user (only once per card)
4. The dislike button decreases the like count
5. Once liked, the like button becomes disabled and changes appearance

## Styling

The application features a dark theme with:

- Dark gray background (#1f1f1f)
- Card backgrounds (#494949)
- Hover effects with white shadows
- Red accent for like button hover state
- Smooth transitions and animations

## License

This project is open source and available under the MIT License.

## Author

ItsMeHaxMaster
