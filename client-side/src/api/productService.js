import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api'; // Adjust if needed

export const getAllProducts = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products`);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// Add more functions as needed, like getProductById, addProduct, etc.