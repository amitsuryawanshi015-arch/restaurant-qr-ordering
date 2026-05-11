export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  isVeg: boolean
  isSpicy?: boolean
  isBestseller?: boolean
}

export interface Category {
  id: string
  name: string
  icon: string
}

export const categories: Category[] = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'starters', name: 'Starters', icon: '🥗' },
  { id: 'mains', name: 'Mains', icon: '🍛' },
  { id: 'burgers', name: 'Burgers', icon: '🍔' },
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
  { id: 'drinks', name: 'Drinks', icon: '🥤' },
]

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Fries',
    description: 'Crispy golden fries with truffle oil, parmesan & herbs',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop',
    category: 'starters',
    isVeg: true,
    isBestseller: true,
  },
  {
    id: '2',
    name: 'Crispy Calamari',
    description: 'Tender squid rings with garlic aioli & lemon',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
    category: 'starters',
    isVeg: false,
    isSpicy: true,
  },
  {
    id: '3',
    name: 'Grilled Ribeye Steak',
    description: '12oz USDA prime ribeye with herb butter & seasonal vegetables',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    category: 'mains',
    isVeg: false,
    isBestseller: true,
  },
  {
    id: '4',
    name: 'Pan-Seared Salmon',
    description: 'Atlantic salmon with lemon dill sauce & asparagus',
    price: 32.99,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    category: 'mains',
    isVeg: false,
  },
  {
    id: '5',
    name: 'Signature Smash Burger',
    description: 'Double beef patty, aged cheddar, caramelized onions & special sauce',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    category: 'burgers',
    isVeg: false,
    isBestseller: true,
  },
  {
    id: '6',
    name: 'Mushroom Swiss Burger',
    description: 'Juicy beef with sautéed mushrooms & melted swiss cheese',
    price: 17.99,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop',
    category: 'burgers',
    isVeg: false,
  },
  {
    id: '7',
    name: 'Margherita Pizza',
    description: 'San Marzano tomatoes, fresh mozzarella & basil',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    category: 'pizza',
    isVeg: true,
  },
  {
    id: '8',
    name: 'Pepperoni Supreme',
    description: 'Loaded with pepperoni, mozzarella & Italian herbs',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    category: 'pizza',
    isVeg: false,
    isSpicy: true,
  },
  {
    id: '9',
    name: 'Chocolate Lava Cake',
    description: 'Warm molten chocolate cake with vanilla ice cream',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
    category: 'desserts',
    isVeg: true,
    isBestseller: true,
  },
  {
    id: '10',
    name: 'New York Cheesecake',
    description: 'Creamy classic cheesecake with berry compote',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop',
    category: 'desserts',
    isVeg: true,
  },
  {
    id: '11',
    name: 'Craft Lemonade',
    description: 'Fresh-squeezed lemonade with mint & honey',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop',
    category: 'drinks',
    isVeg: true,
  },
  {
    id: '12',
    name: 'Berry Smoothie',
    description: 'Mixed berries, yogurt & a touch of honey',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop',
    category: 'drinks',
    isVeg: true,
  },
]
