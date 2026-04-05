export function getWeatherIcon(iconCode: string, isNight: boolean = false): string {
  const code = parseInt(iconCode, 10);
  
  if (code === 100) return isNight ? 'clear_night' : 'wb_sunny';
  if (code >= 101 && code <= 103) return isNight ? 'partly_cloudy_night' : 'partly_cloudy_day';
  if (code === 104) return 'cloud';
  if (code >= 300 && code <= 313) return 'rainy';
  if (code >= 314 && code <= 318) return 'rainy';
  if (code >= 399 && code <= 399) return 'rainy';
  if (code >= 400 && code <= 499) return 'weather_snowy';
  if (code >= 500 && code <= 515) return 'foggy';
  
  return 'cloud';
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  let hours = date.getHours();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  return `${hours} ${ampm}`;
}

export function getDayName(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  
  if (date.toDateString() === today.toDateString()) {
    return '今天';
  }
  
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days[date.getDay()];
}
