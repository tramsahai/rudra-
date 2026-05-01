// this file is the single source of truth for every color in rudra
// if we ever want to change a color we change it here and it updates everywhere

export const Colors = {
  // main background colors - deep and dark like the rudra vibe
  background: '#0a0a0a',
  surface: '#141414',
  surfaceLight: '#1e1e1e',
  border: '#2a2a2a',

  // text colors
  textPrimary: '#ffffff',
  textSecondary: '#9a9a9a',
  textMuted: '#555555',

  // incident category colors - these match our pin colors on the map
  crime: '#ef4444',       // red - danger, crime, violence
  traffic: '#f59e0b',     // amber - accidents, road issues
  weather: '#3b82f6',     // blue - storms, floods, weather
  community: '#22c55e',   // green - community news, events
  news: '#ffffff',        // white - general news

  // severity glow colors - used for the heat effect around serious pins
  severityHigh: '#ef444480',    // red with transparency for glow
  severityMedium: '#f59e0b80',  // amber with transparency
  severityLow: '#22c55e80',     // green with transparency

  // ui accent - the gold from our trishul logo
  accent: '#f5a623',
  accentDim: '#f5a62340',
}

// these are the category names exactly as they are stored in our database
export const Categories = {
  CRIME: 'crime',
  TRAFFIC: 'traffic',
  WEATHER: 'weather',
  COMMUNITY: 'community',
  NEWS: 'news',
} as const

// the radius options users can pick from to control how far they see incidents
export const RadiusOptions = [1, 5, 10, 25, 50] as const