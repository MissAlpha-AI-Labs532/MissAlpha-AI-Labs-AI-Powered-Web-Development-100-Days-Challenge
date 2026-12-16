import { create } from 'zustand'

const savedTheme = typeof localStorage !== 'undefined' ? localStorage.getItem('biomora-theme') : null
let savedProgress = []
if (typeof localStorage !== 'undefined') {
  try { savedProgress = JSON.parse(localStorage.getItem('biomora-discoveries') || '[]') } catch { savedProgress = [] }
}
const savedEcosystem = typeof localStorage !== 'undefined' ? Number(localStorage.getItem('biomora-growth') || 24) : 24

export const useNatureStore = create(set => ({
  species: 'Monstera',
  growthLevel: 72,
  height: 8,
  leafDensity: 9,
  branches: 5,
  flowerSize: 24,
  wind: 35,
  leafColor: '#344E41',
  flowerColor: '#BC6C45',
  season: 'Spring',
  activeElement: 0,
  timeOfDay: savedTheme === 'night' ? 'Night' : 'Day',
  rainIntensity: 0,
  temperature: 18,
  pointer: { x: 0, y: 0, velocity: 0 },
  scrollProgress: 0,
  soundEnabled: false,
  motionLevel: 'Balanced',
  quality: 'Auto',
  activeExperience: null,
  seed: 1847,
  ecosystemGrowth: Math.min(100, savedEcosystem),
  discoveries: savedProgress,
  dnaPreferences: { structure: 'Fern', primary: '#183D2B', season: 'Spring', complexity: 5 },
  setDnaPreferences: dnaPreferences => set({ dnaPreferences }),
  developEcosystem: amount => set(state => {
    const ecosystemGrowth = Math.min(100, state.ecosystemGrowth + amount)
    if (typeof localStorage !== 'undefined') localStorage.setItem('biomora-growth', String(ecosystemGrowth))
    return { ecosystemGrowth }
  }),
  unlockDiscovery: name => set(state => {
    if (state.discoveries.includes(name)) return state
    const discoveries = [...state.discoveries, name]
    if (typeof localStorage !== 'undefined') localStorage.setItem('biomora-discoveries', JSON.stringify(discoveries))
    return { discoveries }
  }),
  resetDiscoveries: () => {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('biomora-discoveries')
      localStorage.setItem('biomora-growth', '24')
    }
    set({ discoveries: [], ecosystemGrowth: 24 })
  },
  setPointer: pointer => set({ pointer }),
  setScrollProgress: scrollProgress => set({ scrollProgress }),
  setTimeOfDay: timeOfDay => {
    if (typeof localStorage !== 'undefined') localStorage.setItem('biomora-theme', timeOfDay === 'Night' ? 'night' : 'day')
    set({ timeOfDay })
  },
  setRainIntensity: rainIntensity => set({ rainIntensity }),
  setTemperature: temperature => set({ temperature }),
  setSoundEnabled: soundEnabled => set({ soundEnabled }),
  setMotionLevel: motionLevel => set({ motionLevel }),
  setQuality: quality => set({ quality }),
  setActiveExperience: activeExperience => set({ activeExperience }),
  setSeed: seed => set({ seed }),
  setSpecies: species => set({ species }),
  setSeason: season => set({ season }),
  setActiveElement: activeElement => set({ activeElement }),
  setControl: (key, value) => set({ [key]: value }),
  randomize: () => set({
    species: ['Monstera', 'Fern', 'Wildflower', 'Sakura', 'Bonsai'][Math.floor(Math.random() * 5)],
    growthLevel: 35 + Math.round(Math.random() * 65),
    height: 5 + Math.round(Math.random() * 7),
    leafDensity: 5 + Math.round(Math.random() * 9),
    branches: 3 + Math.round(Math.random() * 6),
    flowerSize: 16 + Math.round(Math.random() * 24),
    wind: Math.round(Math.random() * 100),
  }),
  reset: () => set({
    species: 'Monstera',
    growthLevel: 72,
    height: 8,
    leafDensity: 9,
    branches: 5,
    flowerSize: 24,
    wind: 35,
    leafColor: '#344E41',
    flowerColor: '#BC6C45',
    season: 'Spring',
    activeElement: 0,
    rainIntensity: 0,
    temperature: 18,
    scrollProgress: 0,
    ecosystemGrowth: 24,
    discoveries: [],
  }),
}))
