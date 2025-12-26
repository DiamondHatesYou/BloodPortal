
const STORAGE_KEY = 'bp_donors_v1'
const DEFAULT_DATA = [
  { id: 1, name: 'Ali Khan', phone: '03001234567', bloodGroup: 'A+', city: 'Karachi', lastDonated: '2025-08-10' },
  { id: 2, name: 'Sara Ahmed', phone: '03007654321', bloodGroup: 'O-', city: 'Lahore', lastDonated: '2025-10-01' }
]

function readStorage() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA))
    return [...DEFAULT_DATA]
  }
  try {
    return JSON.parse(raw)
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA))
    return [...DEFAULT_DATA]
  }
}

function writeStorage(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function fakeDelay(ms = 350) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export default {
  async getDonors() {
    await fakeDelay()
    return readStorage()
  },

  async createDonor(payload) {
    await fakeDelay()
    const data = readStorage()
    const nextId = data.length ? Math.max(...data.map(d => d.id)) + 1 : 1
    const newDonor = {
      id: nextId,
      name: payload.name || 'Unknown',
      phone: payload.phone || '',
      bloodGroup: payload.bloodGroup || '',
      city: payload.city || '',
      lastDonated: payload.lastDonated || null
    }
    data.unshift(newDonor) 
    writeStorage(data)
    return newDonor
  },

  async clearAll() {
    writeStorage(DEFAULT_DATA)
    await fakeDelay()
    return readStorage()
  }
}
