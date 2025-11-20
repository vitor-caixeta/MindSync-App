import axios from 'axios';

export const api = axios.create({
  baseURL: ''
});

export const sendProfileResult = async (userId, answers) => {
  try {
    const res = await api.post('/profile-test', { userId, answers });
    return res.data;
  } catch (err) {
    console.log('Erro sending profile result', err);
    throw err;
  }
};
