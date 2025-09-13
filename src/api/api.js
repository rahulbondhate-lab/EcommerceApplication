import axios from 'axios';

const local = 'http://localhost:3000'
const production = ''

const api = axios.create({
    baseURL: `${local}/api`,
     withCredentials: true
})

export default api;