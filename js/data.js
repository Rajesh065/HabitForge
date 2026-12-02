/**
 * HabitForge AI — Data Layer + Sample Data
 */

const STORAGE_KEY = 'habitforge_data_v1';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function generateSampleHabits() {
  return [
    { id: generateId(), name: 'Morning Meditation', category: 'Mindfulness', icon: '🧘', targetDays: 7, color: '#a855f7', createdAt: '2025-11-01' },
    { id: generateId(), name: 'Drink 8 Glasses Water', category: 'Health', icon: '💧', targetDays: 7, color: '#3b82f6', createdAt: '2025-11-01' },
    { id: generateId(), name: 'Read 20 Pages', category: 'Learning', icon: '📚', targetDays: 7, color: '#f59e0b', createdAt: '2025-11-05' },
    { id: generateId(), name: 'Exercise / Walk', category: 'Fitness', icon: '🏃', targetDays: 5, color: '#22c55e', createdAt: '2025-11-01' },
    { id: generateId(), name: 'No Social Media before noon', category: 'Focus', icon: '📵', targetDays: 7, color: '#ef4444', createdAt: '2025-11-10' },
    { id: generateId(), name: 'Journal 5 minutes', category: 'Mindfulness', icon: '✍️', targetDays: 7, color: '#8b5cf6', createdAt: '2025-11-08' }
  ];
}

function generateSampleCompletions(habits) {
  const completions = {};
  const today = new Date();
  habits.forEach(h => {
    completions[h.id] = {};
    // Mark some past days as complete to build realistic streaks
    for (let i = 0; i < 20; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      // Higher chance of completion recently
      const chance = i < 5 ? 0.85 : i < 12 ? 0.7 : 0.5;
      if (Math.random() < chance) {
        completions[h.id][key] = true;
      }
    }
  });
  return completions;
}

function generateSampleJournal() {
  return [
    { id: generateId(), date: todayStr(), mood: 8, energy: 7, text: 'Great start to the day. Meditation felt deep and I hit my water goal early.' },
    { id: generateId(), date: (() => { const d = new Date(); d.setDate(d.getDate()-1); return d.toISOString().split('T')[0]; })(), mood: 6, energy: 5, text: 'A bit tired after work. Still managed a short walk and journaling.' },
    { id: generateId(), date: (() => { const d = new Date(); d.setDate(d.getDate()-2); return d.toISOString().split('T')[0]; })(), mood: 7, energy: 6, text: 'Productive deep-work block in the morning. Feeling focused.' },
    { id: generateId(), date: (() => { const d = new Date(); d.setDate(d.getDate()-3); return d.toISOString().split('T')[0]; })(), mood: 5, energy: 4, text: 'Low energy day. Skipped the gym but kept the meditation and reading habits.' }
  ];
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}

  const habits = generateSampleHabits();
  const data = {
    habits,
    completions: generateSampleCompletions(habits),
    journal: generateSampleJournal(),
    checkIns: [],
    settings: {
      name: 'Sam Rivera',
      theme: 'dark',
      reminderTime: '08:00'
    }
  };
  saveData(data);
  return data;
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

const Store = {
  get() { return loadData(); },
  set(data) { saveData(data); },

  getHabits() { return this.get().habits || []; },

  addHabit(habit) {
    const data = this.get();
    const h = { id: generateId(), ...habit, createdAt: todayStr() };
    data.habits.push(h);
    if (!data.completions[h.id]) data.completions[h.id] = {};
    this.set(data);
    return h;
  },

  deleteHabit(id) {
    const data = this.get();
    data.habits = data.habits.filter(h => h.id !== id);
    delete data.completions[id];
    this.set(data);
  },

  toggleCompletion(habitId, date = todayStr()) {
    const data = this.get();
    if (!data.completions[habitId]) data.completions[habitId] = {};
    data.completions[habitId][date] = !data.completions[habitId][date];
    this.set(data);
    return data.completions[habitId][date];
  },

  isCompleted(habitId, date = todayStr()) {
    const data = this.get();
    return !!(data.completions[habitId] && data.completions[habitId][date]);
  },

  getStreak(habitId) {
    const data = this.get();
    const comps = data.completions[habitId] || {};
    let streak = 0;
    const d = new Date();
    // If today not done, start from yesterday
    if (!comps[todayStr()]) {
      d.setDate(d.getDate() - 1);
    }
    while (true) {
      const key = d.toISOString().split('T')[0];
      if (comps[key]) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else break;
    }
    return streak;
  },

  getOverallStreak() {
    // Longest current streak among habits
    const habits = this.getHabits();
    if (!habits.length) return 0;
    return Math.max(...habits.map(h => this.getStreak(h.id)));
  },

  getJournal() {
    return (this.get().journal || []).sort((a, b) => b.date.localeCompare(a.date));
  },

  addJournal(entry) {
    const data = this.get();
    data.journal.unshift({ id: generateId(), ...entry });
    this.set(data);
  },

  addCheckIn(checkIn) {
    const data = this.get();
    data.checkIns = data.checkIns || [];
    data.checkIns.unshift({ id: generateId(), date: todayStr(), ...checkIn });
    // Also create a quick journal entry
    data.journal.unshift({
      id: generateId(),
      date: todayStr(),
      mood: checkIn.mood,
      energy: checkIn.energy,
      text: checkIn.note || 'Quick check-in'
    });
    this.set(data);
  },

  getSettings() { return this.get().settings || {}; },
  updateSettings(updates) {
    const data = this.get();
    data.settings = { ...data.settings, ...updates };
    this.set(data);
  }
};
