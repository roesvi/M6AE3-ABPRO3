const state = {
  products: []
}

const mutations = {
  SET_PRODUCTS(state, products) {
    state.products = products
  }
}

const actions = {
  async fetchProducts({ commit }) {
    // Simulación de llamada a API
    const products = await new Promise((resolve) => {
      setTimeout(() => {
        const sampleProducts = [
          {
            id: 1,
            name: 'iPhone 13',
            description: 'El último iPhone con pantalla Super Retina XDR, chip A15 Bionic y sistema de cámara avanzado.',
            price: 999.99,
            originalPrice: 1099.99,
            discount: 9,
            rating: 4.8,
            reviewCount: 1245,
            inStock: true,
            colors: ['Azul medianoche', 'Rosa', 'Verde', 'Blanco estelar', 'Rojo'],
            storage: ['128GB', '256GB', '512GB'],
            img: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-13-model-unselect-gallery-2-202207?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1654893613463'
          },
          {
            id: 2,
            name: 'Samsung Galaxy S22',
            description: 'Potente smartphone Android con pantalla Dynamic AMOLED 2X, cámara profesional y carga rápida.',
            price: 899.99,
            originalPrice: 999.99,
            discount: 10,
            rating: 4.7,
            reviewCount: 987,
            inStock: true,
            colors: ['Negro fantasma', 'Blanco', 'Verde', 'Rosa oro'],
            storage: ['128GB', '256GB'],
            img: 'https://images.samsung.com/ar/smartphones/galaxy-s22-ultra/buy/02_Image_Carousel/02_ProductKV/1_S22_Ultra_Carousel_GroupKV_MO_img.jpg'
          },
          {
            id: 3,
            name: 'Google Pixel 7',
            description: 'El teléfono Android de Google con cámara avanzada, asistente de Google integrado y actualizaciones directas.',
            price: 799.99,
            rating: 4.6,
            reviewCount: 756,
            inStock: true,
            colors: ['Blanco nieve', 'Negro obsidiana', 'Verde salvia'],
            storage: ['128GB', '256GB'],
            img: 'https://store.google.com/intl/es-419/product/pixel_7?hl=es-419'
          },
          {
            id: 4,
            name: 'Xiaomi 12T Pro',
            description: 'Alto rendimiento con procesador Snapdragon 8+ Gen 1, cámara de 200MP y carga ultrarrápida de 120W.',
            price: 699.99,
            originalPrice: 799.99,
            discount: 13,
            rating: 4.5,
            reviewCount: 543,
            inStock: true,
            colors: ['Azul', 'Plata', 'Negro'],
            storage: ['128GB', '256GB'],
            img: 'https://i01.appmifile.com/v1/MI_18455B3E4DA303226CF7535A58E875F0267/pms_1665733122.51266577.png'
          },
          {
            id: 5,
            name: 'OnePlus 10T',
            description: 'Rendimiento extremo con Snapdragon 8+ Gen 1, carga de 150W y pantalla Fluid AMOLED de 120Hz.',
            price: 869.99,
            rating: 4.7,
            reviewCount: 678,
            inStock: false,
            colors: ['Verde bosque', 'Lunar negro'],
            storage: ['128GB', '256GB'],
            img: 'https://image01.oneplus.net/ebp/202207/19/1-M00-51-90-rB8bLWK9K1qAZvFpAApW5fQJmXk897.png'
          },
          {
            id: 6,
            name: 'Huawei P50 Pro',
            description: 'Fotografía profesional con sistema de cámara co-desarrollado por Leica y pantalla OLED de 120Hz.',
            price: 749.99,
            originalPrice: 899.99,
            discount: 17,
            rating: 4.4,
            reviewCount: 432,
            inStock: true,
            colors: ['Oro', 'Negro', 'Blanco'],
            storage: ['256GB', '512GB'],
            img: 'https://consumer.huawei.com/content/dam/huawei-cbg-site/common/mkt/pdp/phones/p50-pro/list/black.png'
          }
        ]
        
        // Agregar más productos para completar 12
        const moreProducts = [
          {
            id: 7,
            name: 'Sony Xperia 1 IV',
            description: 'Smartphone para creadores con cámara óptica de zoom continuo y pantalla 4K HDR OLED.',
            price: 1199.99,
            rating: 4.6,
            reviewCount: 321,
            inStock: true,
            colors: ['Negro', 'Blanco', 'Morado'],
            storage: ['256GB', '512GB'],
            img: 'https://www.sony.com.co/image/4f3b5d8f9b4e8d2d4f6e3c8b2a1d0e7f?fmt=pjpeg&wid=1000&hei=1000'
          },
          {
            id: 8,
            name: 'Asus ROG Phone 6',
            description: 'Teléfono gaming con pantalla AMOLED de 165Hz, refrigeración activa y carga rápida de 65W.',
            price: 999.99,
            rating: 4.8,
            reviewCount: 289,
            inStock: true,
            colors: ['Negro tormenta', 'Blanco'],
            storage: ['256GB', '512GB'],
            img: 'https://dlcdnwebimgs.asus.com/gain/2f9fe1a3-4f5a-4f9d-9a5a-8f9a8b8b8b8b'
          },
          {
            id: 9,
            name: 'Motorola Edge 30 Ultra',
            description: 'Pantalla pOLED 144Hz, cámara de 200MP y carga rápida de 125W en un diseño ultradelgado.',
            price: 799.99,
            originalPrice: 899.99,
            discount: 11,
            rating: 4.5,
            reviewCount: 187,
            inStock: true,
            colors: ['Azul cosmos', 'Negro'],
            storage: ['128GB', '256GB'],
            img: 'https://www.motorola.com/webfiles/motorola/edge30ultra/global/assets/edge-30-ultra-render-1.png'
          },
          {
            id: 10,
            name: 'Nothing Phone (1)',
            description: 'Diseño único con iluminación trasera Glyph, pantalla OLED de 120Hz y experiencia Android pura.',
            price: 649.99,
            rating: 4.3,
            reviewCount: 421,
            inStock: true,
            colors: ['Blanco', 'Negro'],
            storage: ['128GB', '256GB'],
            img: 'https://www.nothing.tech/cdn/shop/files/Phone-1-White-Front-Back-Perspective-View-PDP-1_1_800x.png?v=1681281664'
          },
          {
            id: 11,
            name: 'Oppo Find X5 Pro',
            description: 'Cámaras Hasselblad, carga inalámbrica de 50W y procesador Snapdragon 8 Gen 1.',
            price: 1099.99,
            rating: 4.6,
            reviewCount: 198,
            inStock: false,
            colors: ['Blanco cerámica', 'Negro'],
            storage: ['256GB', '512GB'],
            img: 'https://image.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x5-pro/navigation/FX5P-navigation-white-v2.png'
          },
          {
            id: 12,
            name: 'Realme GT Neo 3',
            description: 'Carga ultrarrápida de 150W, pantalla AMOLED de 120Hz y cámara principal de 50MP con OIS.',
            price: 599.99,
            originalPrice: 699.99,
            discount: 14,
            rating: 4.4,
            reviewCount: 312,
            inStock: true,
            colors: ['Azul nitro', 'Negro', 'Blanco'],
            storage: ['128GB', '256GB'],
            img: 'https://www.realme.com/vn/realme-gt-neo3-150w/specs/'
          }
        ]
        
        resolve([...sampleProducts, ...moreProducts])
      }, 500)
    })
    
    commit('SET_PRODUCTS', products)
    return products
  }
}

const getters = {
  allProducts: state => state.products,
  availableProducts: state => state.products.filter(p => p.inStock),
  featuredProducts: (state) => {
    return [...state.products]
      .sort((a, b) => (b.rating * b.reviewCount) - (a.rating * a.reviewCount))
      .slice(0, 6)
  },
  discountedProducts: state => state.products.filter(p => p.discount),
  getProductById: (state) => (id) => {
    return state.products.find(product => product.id === parseInt(id))
  },
  getRelatedProducts: (state) => (currentProductId, limit = 4) => {
    const currentProduct = state.products.find(p => p.id === parseInt(currentProductId))
    if (!currentProduct) return []
    
    return state.products
      .filter(p => 
        p.id !== currentProduct.id && 
        p.brand === currentProduct.brand
      )
      .slice(0, limit)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
