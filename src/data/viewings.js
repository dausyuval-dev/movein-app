export const days = [
  { id: 'thu', label: "יום ה'", date: '17.12' },
  { id: 'fri', label: "יום ו'", date: '18.12' },
  { id: 'sat', label: 'שבת', date: '19.12' },
]

export const slots = [
  { id: 's1', time: '18:00', taken: 6, capacity: 10 },
  { id: 's2', time: '18:30', taken: 3, capacity: 10 },
  { id: 's3', time: '19:00', taken: 1, capacity: 10 },
  { id: 's4', time: '19:30', taken: 2, capacity: 10 },
]

export const fullSlot = { day: "יום ה'", date: '17.12', time: '18:00', taken: 10, capacity: 10 }
export const suggestedSlot = { day: "יום ה'", date: '17.12', time: '18:30', taken: 3, capacity: 10 }

export const myViewings = [
  { id: 'v1', listing: '3 חדרים · רחוב ביאליק, רמת גן', date: '17.12.2026', time: '18:00', status: 'נקבעה' },
  { id: 'v2', listing: '2.5 חדרים · פלורנטין, תל אביב', date: '10.12.2026', time: '19:00', status: 'הסתיימה' },
]
