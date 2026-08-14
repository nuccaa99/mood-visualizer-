export const MOODS = [
  { id: 'happy', label: 'Happy', emoji: '😊', query: 'happy hits feel good', gradient: ['#FFD93D', '#FF9A3D'] },
  { id: 'sad', label: 'Sad', emoji: '😢', query: 'sad songs melancholy', gradient: ['#4A6C9B', '#232E43'] },
  { id: 'energetic', label: 'Energetic', emoji: '⚡', query: 'workout pump up energy', gradient: ['#FF3D77', '#FF9A3D'] },
  { id: 'calm', label: 'Calm', emoji: '😌', query: 'calm peaceful acoustic chill', gradient: ['#6DD5C0', '#3E7C8C'] },
  { id: 'romantic', label: 'Romantic', emoji: '💕', query: 'romantic love songs', gradient: ['#FF6B9D', '#B34DA0'] },
  { id: 'angry', label: 'Angry', emoji: '😠', query: 'angry rage rock metal', gradient: ['#B33951', '#3C1642'] },
  { id: 'focus', label: 'Focus', emoji: '🎯', query: 'deep focus concentration instrumental', gradient: ['#5B6EE1', '#8E54E9'] },
  { id: 'chill', label: 'Chill', emoji: '🌙', query: 'chill lofi relax evening', gradient: ['#3A7BD5', '#2C3E50'] }
];

export function findMood(id) {
  return MOODS.find((mood) => mood.id === id);
}
