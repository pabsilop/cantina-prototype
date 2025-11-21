export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  customizable: boolean
  options?: {
    sizes?: { name: string; priceModifier: number }[]
    milk?: string[]
    extras?: { name: string; price: number }[]
  }
}

export const categories = [
  { id: "cafes", name: "Cafés", icon: "☕" },
  { id: "tostadas", name: "Tostadas", icon: "🍞" },
  { id: "bowls", name: "Bowls", icon: "🥗" },
  { id: "smoothies", name: "Smoothies", icon: "🥤" },
  { id: "dulces", name: "Dulces", icon: "🧁" },
]

export const products: Product[] = [
  // Cafés
  {
    id: "cafe-latte",
    name: "Café Latte",
    description: "Espresso suave con leche cremosa",
    price: 3.5,
    category: "cafes",
    image: "/latte-coffee-in-ceramic-cup.jpg",
    customizable: true,
    options: {
      sizes: [
        { name: "Regular", priceModifier: 0 },
        { name: "Grande", priceModifier: 0.5 },
      ],
      milk: ["Entera", "Desnatada", "Avena", "Almendra", "Soja"],
      extras: [
        { name: "Sirope Vainilla", price: 0.5 },
        { name: "Shot Espresso", price: 0.6 },
        { name: "Canela", price: 0.3 },
      ],
    },
  },
  {
    id: "cafe-cappuccino",
    name: "Cappuccino",
    description: "Espresso con espuma cremosa",
    price: 3.2,
    category: "cafes",
    image: "/cappuccino-with-foam-art.jpg",
    customizable: true,
    options: {
      sizes: [
        { name: "Regular", priceModifier: 0 },
        { name: "Grande", priceModifier: 0.5 },
      ],
      milk: ["Entera", "Desnatada", "Avena", "Almendra", "Soja"],
    },
  },
  {
    id: "cafe-americano",
    name: "Café Americano",
    description: "Espresso largo con agua caliente",
    price: 2.5,
    category: "cafes",
    image: "/black-americano-coffee.jpg",
    customizable: false,
  },
  // Tostadas
  {
    id: "tostada-aguacate",
    name: "Tostada de Aguacate",
    description: "Pan integral con aguacate, tomate y semillas",
    price: 5.5,
    category: "tostadas",
    image: "/avocado-toast-healthy.jpg",
    customizable: true,
    options: {
      extras: [
        { name: "Huevo Poché", price: 1.5 },
        { name: "Salmón Ahumado", price: 2.5 },
        { name: "Queso Feta", price: 1.0 },
      ],
    },
  },
  {
    id: "tostada-mantequilla",
    name: "Tostada con Mantequilla",
    description: "Pan artesanal con mantequilla de cacahuete",
    price: 4.5,
    category: "tostadas",
    image: "/peanut-butter-toast.jpg",
    customizable: true,
    options: {
      extras: [
        { name: "Plátano", price: 0.8 },
        { name: "Miel", price: 0.5 },
        { name: "Frutos Secos", price: 1.0 },
      ],
    },
  },
  // Bowls
  {
    id: "acai-bowl",
    name: "Açaí Bowl",
    description: "Bowl de açaí con frutas frescas y granola",
    price: 7.5,
    category: "bowls",
    image: "/acai-bowl-fruits.png",
    customizable: true,
    options: {
      extras: [
        { name: "Mantequilla Almendra", price: 1.0 },
        { name: "Proteína", price: 1.5 },
        { name: "Coco Rallado", price: 0.7 },
      ],
    },
  },
  {
    id: "yogurt-bowl",
    name: "Yogurt Bowl",
    description: "Yogurt griego con frutas y muesli",
    price: 6.0,
    category: "bowls",
    image: "/greek-yogurt-berries.png",
    customizable: true,
    options: {
      extras: [
        { name: "Miel", price: 0.5 },
        { name: "Chía", price: 0.8 },
        { name: "Frutos Rojos Extra", price: 1.2 },
      ],
    },
  },
  // Smoothies
  {
    id: "smoothie-verde",
    name: "Green Smoothie",
    description: "Espinaca, plátano, manzana y jengibre",
    price: 5.5,
    category: "smoothies",
    image: "/green-smoothie-healthy.jpg",
    customizable: true,
    options: {
      extras: [
        { name: "Proteína Vegana", price: 1.5 },
        { name: "Espirulina", price: 1.0 },
      ],
    },
  },
  {
    id: "smoothie-tropical",
    name: "Smoothie Tropical",
    description: "Mango, piña, coco y maracuyá",
    price: 5.5,
    category: "smoothies",
    image: "/tropical-smoothie-mango.jpg",
    customizable: false,
  },
  // Dulces
  {
    id: "brownie",
    name: "Brownie Proteico",
    description: "Brownie de chocolate con proteína",
    price: 4.0,
    category: "dulces",
    image: "/protein-brownie-healthy.jpg",
    customizable: false,
  },
  {
    id: "cookie",
    name: "Cookie de Avena",
    description: "Cookie con chips de chocolate y avena",
    price: 3.0,
    category: "dulces",
    image: "/oatmeal-cookie.jpg",
    customizable: false,
  },
]
