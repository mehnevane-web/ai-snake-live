import 'dotenv/config';
export const config = {
  port: Number(process.env.PORT || 3000),
  wsToken: process.env.WS_TOKEN || '',
  tiktokEnabled: process.env.TIKTOK_ENABLED === 'true',
  tiktokUsername: process.env.TIKTOK_USERNAME || '',
  maxEventsPerMinute: Number(process.env.MAX_EVENTS_PER_MINUTE || 90),
  maxObstacles: Number(process.env.MAX_OBSTACLES || 18)
};
