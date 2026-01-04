# ☀️ Weather App

A beautiful, responsive weather application that provides real-time weather information for any location in the world. Built with vanilla JavaScript, Tailwind CSS, and the OpenWeatherMap API.

## ✨ Features

- 🌍 **Location-Based Weather**: Get weather information for your current location
- 🔍 **Search Functionality**: Search weather for any city worldwide
- 📱 **Fully Responsive Design**: Works seamlessly on all devices (mobile, tablet, desktop)
- 🎨 **Beautiful UI**: Modern glass-morphism design with smooth animations
- 🌡️ **Detailed Weather Info**: Temperature, humidity, wind speed, and cloudiness
- 🚀 **Real-Time Data**: Live weather updates from OpenWeatherMap API
- ⚡ **Fast Performance**: Optimized for quick loading and smooth interactions
- 🌓 **Dark Mode Support**: Respects system color scheme preferences
- ♿ **Accessible**: Supports reduced motion preferences

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Tailwind CSS 4.x with media queries
- **API**: OpenWeatherMap Free API
- **Build Tool**: Tailwind CSS CLI
- **Package Manager**: npm/yarn

## 📋 Responsive Design

The app is fully responsive with media queries for:

- **Mobile Devices** (320px - 480px): Optimized touch targets, single-column layouts
- **Small Mobile** (480px - 640px): Two-column grid for weather details
- **Tablets** (640px - 1024px): Three-column grid, larger UI elements
- **Desktop** (1024px - 1280px): Enhanced hover effects, optimized spacing
- **Large Screens** (1280px+): Full feature experience with animations
- **Ultra-Wide** (2560px+): Scaled up for better visibility
- **Landscape Mode**: Optimized for landscape orientation on mobile devices
- **Touch Devices**: Enhanced padding and tap targets for better UX
- **Reduced Motion**: Respects accessibility preferences

## 🚀 Getting Started

### Prerequisites

- Node.js and npm installed on your system
- Modern web browser with geolocation support

### Installation

1. **Clone or download the project**
   ```bash
   cd "path/to/3 Weather App"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build CSS with Tailwind**
   ```bash
   npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css
   ```

   Or for development with watch mode:
   ```bash
   npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
   ```

4. **Open the application**
   - Open `index.html` in your web browser
   - Or use a local server:
     ```bash
     npx http-server
     ```

## 📖 Usage

### Getting Your Location's Weather

1. Click the **📍 Your Location** button
2. Allow the browser to access your location when prompted
3. The app will fetch and display your local weather

### Searching for a City

1. Click the **Search city...** input field
2. Type the name of a city (e.g., "New York", "Tokyo", "London")
3. Click the search button or press Enter
4. Weather information will be displayed instantly

## 🎯 Features Overview

### Current Weather Display

- **City Name & Flag**: Shows the city name with the country flag
- **Weather Icon**: Visual representation of current weather conditions
- **Temperature**: Current temperature in Celsius
- **Description**: Weather condition description

### Weather Details

- **Wind Speed**: Current wind speed in km/h
- **Humidity**: Moisture percentage in the air
- **Cloudiness**: Cloud coverage percentage

## 📁 Project Structure

```
3 Weather App/
├── index.html              # Main HTML file
├── index.js                # JavaScript logic and API handling
├── package.json            # Project dependencies
├── README.md               # This file
└── src/
    ├── input.css           # Tailwind CSS with media queries
    ├── output.css          # Compiled CSS (auto-generated)
    └── assets/
        ├── search-icon.png
        ├── location-icon.png
        ├── wind-icon.png
        ├── humidity-icon.png
        ├── clouds-icon.png
        └── loading.gif
```

## 🌐 API Configuration

The app uses the **OpenWeatherMap API** with the following endpoints:

- **Geolocation**: Get coordinates from user's location
- **Current Weather**: Fetch real-time weather data
- **Search**: Find weather by city name

### API Key

The app includes an API key for the free tier. For production:

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Update the `API_KEY` variable in `index.js`

```javascript
const API_KEY = "your-api-key-here";
```

## 🎨 Styling Details

### Tailwind Classes Used

- **Responsive Prefixes**: `sm:`, `md:`, `lg:`, `xl:` for breakpoints
- **Animations**: Pulse, transitions, and scale effects
- **Backdrop**: Glass-morphism effect with `backdrop-blur`
- **Gradients**: Beautiful color gradients for background
- **Shadows**: Layered shadows for depth

### Media Queries Coverage

All components scale appropriately for:
- Small device screens
- Tablet landscapes and portraits
- Desktop monitors
- Large ultra-wide displays
- Touch-enabled devices

## 🔧 Customization

### Change API Key

Edit the API key in `index.js`:
```javascript
const API_KEY = "your-new-key";
```

### Customize Colors

Edit the gradient in `index.html`:
```html
<body class="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 ...">
```

### Modify Breakpoints

Edit media queries in `src/input.css` to customize responsive breakpoints.

## 🐛 Troubleshooting

### CSS Not Loading

- Ensure Tailwind CSS is built: `npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css`
- Check that `src/output.css` is in the correct path

### Geolocation Not Working

- Ensure HTTPS or localhost (geolocation requires secure context)
- Check browser permissions for location access
- Some browsers may block location on file:// protocol

### API Errors

- Verify API key is correct in `index.js`
- Check OpenWeatherMap API status
- Ensure city name is spelled correctly
- Check internet connection

## 📱 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Learning Outcomes

This project demonstrates:

- Vanilla JavaScript DOM manipulation
- API integration and data fetching
- Responsive design with Tailwind CSS
- Media queries for mobile-first approach
- Geolocation API usage
- Modern CSS techniques (backdrop-blur, gradients)
- State management in vanilla JS
- Error handling and user feedback

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements!

## 📧 Support

For issues or questions, please check the code comments or refer to the OpenWeatherMap API documentation.

---

**Made with ❤️ for weather enthusiasts and developers learning JavaScript**
