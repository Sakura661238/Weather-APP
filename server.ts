import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import path from 'path';

dotenv.config({ path: ['.env.local', '.env'] });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  const API_HOSTS = [
    'https://mb3bygp33h.re.qweatherapi.com',
    'https://devapi.qweather.com',
    'https://api.qweather.com'
  ];
  const API_KEY = process.env.QWEATHER_API_KEY;

  // Helper to fetch from QWeather API with fallback
  const fetchQWeather = async (endpoint: string, queryParams: any) => {
    if (!API_KEY) {
      throw new Error('QWEATHER_API_KEY is not set in environment variables');
    }

    const params = new URLSearchParams({
      ...queryParams,
      key: API_KEY,
    });

    let lastError: Error | null = null;

    for (const host of API_HOSTS) {
      const url = `${host}${endpoint}?${params.toString()}`;
      console.log(`Trying: ${url}`);

      try {
        const response = await fetch(url, {
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'WeatherApp/1.0'
          }
        });

        if (response.ok) {
          console.log(`✅ Success from ${host}`);
          return response.json();
        }

        if (response.status === 401) {
          throw new Error('Invalid QWEATHER_API_KEY - Please check your API key');
        }

        if (response.status === 403) {
          const errorText = await response.text();
          console.warn(`⚠️  403 Forbidden from ${host}:`, errorText);
          lastError = new Error(`Access denied (${host}): ${errorText}`);
          continue;
        }

        if (response.status === 404) {
          lastError = new Error(`Endpoint not found on ${host}`);
          continue;
        }

        throw new Error(`API Error: ${response.status} ${response.statusText}`);

      } catch (error: any) {
        if (error.message.includes('401') || error.message.includes('denied')) {
          throw error;
        }
        console.warn(`Failed with ${host}:`, error.message);
        lastError = error;
      }
    }

    throw lastError || new Error('All API endpoints failed');
  };

  // API Routes
  app.get('/api/weather/now', async (req, res) => {
    try {
      const { location } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      
      const data = await fetchQWeather('/v7/weather/now', { location });
      res.json(data);
    } catch (error: any) {
      console.error('Weather API Error:', error.message);
      res.status(500).json({ error: error.message || 'Failed to fetch weather data' });
    }
  });

  app.get('/api/air/now', async (req, res) => {
    try {
      const { location } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      
      const data = await fetchQWeather('/v7/air/now', { location });
      res.json(data);
    } catch (error: any) {
      console.error('Air API Error:', error.message);
      res.status(500).json({ error: error.message || 'Failed to fetch air quality data' });
    }
  });

  app.get('/api/weather/7d', async (req, res) => {
    try {
      const { location } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      
      const data = await fetchQWeather('/v7/weather/7d', { location });
      res.json(data);
    } catch (error: any) {
      console.error('Forecast API Error:', error.message);
      res.status(500).json({ error: error.message || 'Failed to fetch forecast data' });
    }
  });

  app.get('/api/weather/24h', async (req, res) => {
    try {
      const { location } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      
      const data = await fetchQWeather('/v7/weather/24h', { location });
      res.json(data);
    } catch (error: any) {
      console.error('Hourly Forecast API Error:', error.message);
      res.status(500).json({ error: error.message || 'Failed to fetch hourly forecast data' });
    }
  });

  app.get('/api/indices/1d', async (req, res) => {
    try {
      const { location } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      
      // type=0 means all indices
      const data = await fetchQWeather('/v7/indices/1d', { location, type: '0' });
      res.json(data);
    } catch (error: any) {
      console.error('Indices API Error:', error.message);
      res.status(500).json({ error: error.message || 'Failed to fetch indices data' });
    }
  });

  app.get('/api/city/lookup', async (req, res) => {
    try {
      const { location } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      
      if (!API_KEY) {
        throw new Error('QWEATHER_API_KEY is not set in environment variables');
      }

      const params = new URLSearchParams({
        location: location as string,
        key: API_KEY,
      });
      
      const url = `https://geoapi.qweather.com/v2/city/lookup?${params.toString()}`;
      console.log(`Fetching: ${url}`);
      
      const response = await fetch(url);
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Invalid QWEATHER_API_KEY');
        }
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error('City Lookup API Error:', error.message);
      res.status(500).json({ error: error.message || 'Failed to fetch city data' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
