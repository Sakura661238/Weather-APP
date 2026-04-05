import dotenv from 'dotenv';
dotenv.config();

const API_HOST = 'https://mb3bygp33h.re.qweatherapi.com';

const fetchQWeather = async (endpoint: string, queryParams: any) => {
  const params = new URLSearchParams({
    ...queryParams,
  });
  
  const url = `${API_HOST}${endpoint}?${params.toString()}`;
  console.log(`Fetching: ${url}`);
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

fetchQWeather('/v7/weather/now', { location: '116.41,39.92' })
  .then(console.log)
  .catch(console.error);
