# Olitas Santa Teresa

A futuristic, minimal surf cam landing page for Santa Teresa, Costa Rica. Features live video streaming, real-time marine forecasts, and integrated sponsor content.

## Features

- **Live Video**: Multi-camera support with Play/Pause controls
- **Real-time Forecast**: Marine weather data from Open-Meteo API
- **Responsive Design**: Glassmorphism UI with muted neon accents
- **Ad Integration**: Sidebar, bottom, and sponsor carousel ads
- **Modern UI**: Futuristic design with smooth animations

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom glassmorphism
- **APIs**: Open-Meteo Marine API (free, no key required)
- **State**: React Hooks with custom useInterval/useRotation

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd OlitasSantateresa
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## Environment Variables

Create a `.env` file for API keys (optional):

```bash
# Storm Glass API (commercial, requires key)
VITE_STORMGLASS_API_KEY=your_key_here

# Forecast provider preference
VITE_FORECAST_PROVIDER=open-meteo
```

## Project Structure

```
src/
├── components/          # React components
│   ├── ads/            # Advertisement components
│   ├── AppShell.tsx    # Main layout wrapper
│   ├── HeaderNav.tsx   # Navigation header
│   ├── LiveVideo.tsx   # Video player
│   └── ForecastPanel.tsx # Weather forecast
├── hooks/              # Custom React hooks
├── services/           # API providers
├── types/              # TypeScript definitions
└── styles/             # CSS tokens and utilities
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Integration

The app supports multiple forecast providers:

- **Open-Meteo** (default): Free marine weather API
- **Storm Glass**: Commercial API with more parameters
- **Simulated**: Fallback data for development

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Credits

- Forecast data: Open-Meteo Marine API
- Design: Futuristic glassmorphism with Tailwind CSS
- Icons: Emoji-based weather indicators
