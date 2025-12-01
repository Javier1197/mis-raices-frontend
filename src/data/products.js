// src/data/products.js

let products = [
  {
    id: 'p1',
    title: 'Manta Otomí bordada',
    price: 78.00,
    category: 'Textiles',
    description: 'Manta tejida y bordada a mano — motivos tradicionales otomíes. 120x180 cm.',
    images: [
      'https://picsum.photos/id/1011/800/600',
      'https://picsum.photos/id/1012/800/600'
    ],
    origin: 'Estado de Hidalgo',
    artisan: {
      id: 'a1',
      name: 'Artesana María López'
    }
  },
  {
    id: 'p2',
    title: 'Taza de barro vidriada',
    price: 18.50,
    category: 'Cerámica',
    description: 'Taza de barro cocido, técnica tradicional con vidriado natural.',
    images: [
      'https://picsum.photos/id/1025/800/600',
      'https://picsum.photos/id/1026/800/600'
    ],
    origin: 'Michoacán',
    artisan: {
      id: 'a2',
      name: 'Artesano Juan Morales'
    }
  },
  {
    id: 'p3',
    title: 'Máscara de madera',
    price: 120.00,
    category: 'Madera',
    description: 'Máscara tallada a mano, usada en danzas tradicionales. 45cm aprox.',
    images: [
      'https://picsum.photos/id/1005/800/600',
      'https://picsum.photos/id/1006/800/600'
    ],
    origin: 'Oaxaca',
    artisan: {
      id: 'a3',
      name: 'Artesano Pedro Hernández'
    }
  },
  {
    id: 'p4',
    title: 'Collar de semillas y plata',
    price: 65.00,
    category: 'Joyería',
    description: 'Collar artesanal con cuentas de semillas y detalle en plata.',
    images: [
      'https://picsum.photos/id/1019/800/600',
      'https://picsum.photos/id/1020/800/600'
    ],
    origin: 'Chiapas',
    artisan: {
      id: 'a4',
      name: 'Artesana Juana García'
    }
  }
];

export const getProducts = () => products;

export const addProduct = (newProduct) => {
  products.push({
    ...newProduct,
    id: 'p' + (products.length + 1),
    images: ["https://picsum.photos/800/600"], 
    artisan: {
      id: 'a-temp',
      name: newProduct.artisan || "Artesano Anónimo"
    }
  });
};

export default products;
