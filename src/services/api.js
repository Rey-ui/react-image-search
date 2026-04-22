// uMAZQlCa0m8wJn_4EoLBPP3CoEQu6P7qfDE5M1lHWcc
// dNszoHZJ9E9TYUl3zWMoZzd6htv0w3HibeY8Ur5xo8k
// https://api.unsplash.com/photos/?client_id=YOUR_ACCESS_KEY
import axios from 'axios';
async function fethSearchingPhotos(query, page = 1) {
  const response = await axios.get(`https://api.unsplash.com/search/photos`, {
    params: {
      client_id: 'uMAZQlCa0m8wJn_4EoLBPP3CoEQu6P7qfDE5M1lHWcc',
      query,
      page,
    },
  });
  return response.data;
}
export default fethSearchingPhotos;
