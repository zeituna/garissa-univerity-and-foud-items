import axios from 'axios'

const BASE = 'http://localhost:3001'

// Items
export const getItems = () => axios.get(`${BASE}/items`)
export const getItemById = (id) => axios.get(`${BASE}/items/${id}`)
export const createItem = (data) => axios.post(`${BASE}/items`, data)
export const updateItem = (id, data) => axios.patch(`${BASE}/items/${id}`, data)
export const deleteItem = (id) => axios.delete(`${BASE}/items/${id}`)

// Users
export const getUsers = () => axios.get(`${BASE}/users`)
export const getUserById = (id) => axios.get(`${BASE}/users/${id}`)
export const createUser = (data) => axios.post(`${BASE}/users`, data)
export const updateUser = (id, data) => axios.patch(`${BASE}/users/${id}`, data)
export const deleteUser = (id) => axios.delete(`${BASE}/users/${id}`)

// Claims
export const getClaims = () => axios.get(`${BASE}/claims`)
export const getClaimById = (id) => axios.get(`${BASE}/claims/${id}`)
export const createClaim = (data) => axios.post(`${BASE}/claims`, data)
export const updateClaim = (id, data) => axios.patch(`${BASE}/claims/${id}`, data)
export const deleteClaim = (id) => axios.delete(`${BASE}/claims/${id}`)

// Meetings
export const getMeetings = () => axios.get(`${BASE}/meetings`)
export const getMeetingById = (id) => axios.get(`${BASE}/meetings/${id}`)
export const createMeeting = (data) => axios.post(`${BASE}/meetings`, data)
export const updateMeeting = (id, data) => axios.patch(`${BASE}/meetings/${id}`, data)
export const deleteMeeting = (id) => axios.delete(`${BASE}/meetings/${id}`)
