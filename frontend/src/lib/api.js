import axios from "axios";
const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const submitQuote = (data) => axios.post(`${API}/quote`, data).then((r) => r.data);
export const submitContact = (data) => axios.post(`${API}/contact`, data).then((r) => r.data);
