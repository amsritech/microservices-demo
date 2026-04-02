const API = 'http://api-gateway:3000';

export const getProducts = async () => {
  const res = await fetch(`${API}/products`);
  return res.json();
};
