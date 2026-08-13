export function formatDate(isoString, lang = 'en') {
  const date = new Date(isoString);
  const locale = lang === 'ur' ? 'ur-PK' : 'en-PK';
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return date.toDateString();
  }
}

export function formatDateTime(isoString, lang = 'en') {
  const date = new Date(isoString);
  const locale = lang === 'ur' ? 'ur-PK' : 'en-PK';
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  } catch {
    return date.toString();
  }
}

export function timeAgo(isoString, lang = 'en') {
  const date = new Date(isoString);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  const ranges = [
    ['year', 31536000],
    ['month', 2592000],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];

  for (const [unit, secondsInUnit] of ranges) {
    const value = Math.floor(seconds / secondsInUnit);
    if (value >= 1) {
      try {
        const rtf = new Intl.RelativeTimeFormat(lang === 'ur' ? 'ur' : 'en', { numeric: 'auto' });
        return rtf.format(-value, unit);
      } catch {
        return `${value} ${unit}${value > 1 ? 's' : ''} ago`;
      }
    }
  }
  return lang === 'ur' ? 'ابھی' : 'just now';
}

export function formatViews(views) {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
  return String(views);
}
