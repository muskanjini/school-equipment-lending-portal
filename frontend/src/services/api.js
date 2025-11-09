import axios from "axios";
const BASE = "http://127.0.0.1:5000/api";

export const login = (payload) => axios.post(`${BASE}/auth/login`, payload);
export const signup = (payload) => axios.post(`${BASE}/auth/signup`, payload);

export const fetchEquipment = () => axios.get(`${BASE}/equipment/`).then(r=>r.data);
export const addEquipment = (payload) => axios.post(`${BASE}/equipment/`, payload).then(r=>r.data);

export const createBorrow = (payload) => axios.post(`${BASE}/borrow/`, payload).then(r=>r.data);
export const fetchBorrows = () => axios.get(`${BASE}/borrow/`).then(r=>r.data);
