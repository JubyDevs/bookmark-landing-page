const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const imageUrl = (filename) => `${baseUrl}images/${filename}`;

export default imageUrl;
