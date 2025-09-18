import axios from 'axios';

// Konfigurasi baseURL API
const BASE_URL = 'https://api-berita-indonesia.vercel.app';

// Fungsi untuk mengambil berita berdasarkan kategori
export const fetchNews = async (category: string): Promise<any> => {
  try {
    // Buat URL berdasarkan kategori
    const url = `${BASE_URL}/cnn/${category}`;

    // Fetch data dari API
    const response = await axios.get(url);
    return response.data.data; // Data berita ada di `data.data`
  } catch (error) {
    console.error('Error fetching news:', error);
    throw error;
  }
};

// Fungsi tambahan jika ingin mencari berita berdasarkan kata kunci
export const searchNews = async (query: string): Promise<any> => {
  try {
    const url = `${BASE_URL}/search?q=${encodeURIComponent(query)}`;
    const response = await axios.get(url);
    return response.data.data;
  } catch (error) {
    console.error('Error searching news:', error);
    throw error;
  }
};