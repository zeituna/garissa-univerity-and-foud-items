import axios from 'axios'

const BASE = 'http://localhost:3001'

const localStore = (key) => {
  const stored = localStorage.getItem(key)
  return stored ? JSON.parse(stored) : []
}

const setLocalStore = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const safeGet = async (endpoint, localKey) => {
  try {
    return (await axios.get(`${BASE}/${endpoint}`)).data
  } catch (e) {
    return localStore(localKey)
  }
}

const safeCreate = async (endpoint, localKey, item) => {
  try {
    return (await axios.post(`${BASE}/${endpoint}`, item)).data
  } catch (e) {
    const items = localStore(localKey)
    items.push(item)
    setLocalStore(localKey, items)
    return item
  }
}

const safeUpdate = async (endpoint, localKey, id, updates) => {
  try {
    return (await axios.patch(`${BASE}/${endpoint}/${id}`, updates)).data
  } catch (e) {
    const items = localStore(localKey).map((x) => (x.id === id ? { ...x, ...updates } : x))
    setLocalStore(localKey, items)
    return items.find((x) => x.id === id)
  }
}

const safeDelete = async (endpoint, localKey, id) => {
  try {
    await axios.delete(`${BASE}/${endpoint}/${id}`)
    return true
  } catch (e) {
    const items = localStore(localKey).filter((x) => x.id !== id)
    setLocalStore(localKey, items)
    return true
  }
}

// Items
export const getItems = () => safeGet('items', 'items')
export const getItemById = async (id) => {
  const items = await getItems()
  return items.find((item) => item.id === id)
}
export const createItem = (data) => safeCreate('items', 'items', data)
export const updateItem = (id, data) => safeUpdate('items', 'items', id, data)
export const deleteItem = (id) => safeDelete('items', 'items', id)

// Users
export const getUsers = () => safeGet('users', 'users')
export const getUserById = async (id) => {
  const users = await getUsers()
  return users.find((u) => u.id === id)
}
export const createUser = (data) => safeCreate('users', 'users', data)
export const updateUser = (id, data) => safeUpdate('users', 'users', id, data)
export const deleteUser = (id) => safeDelete('users', 'users', id)

// Claims
export const getClaims = () => safeGet('claims', 'claims')
export const getClaimById = async (id) => {
  const claims = await getClaims()
  return claims.find((c) => c.id === id)
}
export const createClaim = (data) => safeCreate('claims', 'claims', data)
export const updateClaim = (id, data) => safeUpdate('claims', 'claims', id, data)
export const deleteClaim = (id) => safeDelete('claims', 'claims', id)

// Meetings
export const getMeetings = () => safeGet('meetings', 'meetings')
export const getMeetingById = async (id) => {
  const meetings = await getMeetings()
  return meetings.find((m) => m.id === id)
}
export const createMeeting = (data) => safeCreate('meetings', 'meetings', data)
export const updateMeeting = (id, data) => safeUpdate('meetings', 'meetings', id, data)
export const deleteMeeting = (id) => safeDelete('meetings', 'meetings', id)
