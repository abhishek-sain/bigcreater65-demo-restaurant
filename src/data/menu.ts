export type Dish = {
  id: string
  name: string
  category: 'Starters' | 'Mains' | 'Desserts' | 'Drinks'
  price: number
  description: string
  ingredients: string[]
  hue: number
  popular?: boolean
}

export const menu: Dish[] = [
  { id: 'd1', name: 'Charred Corn Chaat', category: 'Starters', price: 349, hue: 45, popular: true, description: 'Smoky grilled corn tossed with lime, chili, and fresh herbs.', ingredients: ['Grilled corn', 'Lime', 'Chili', 'Coriander', 'Onion'] },
  { id: 'd2', name: 'Burrata & Heirloom Tomato', category: 'Starters', price: 549, hue: 10, description: 'Creamy burrata over heirloom tomatoes with basil oil and sea salt.', ingredients: ['Burrata', 'Heirloom tomato', 'Basil oil', 'Sea salt'] },
  { id: 'd3', name: 'Crispy Lotus Stem', category: 'Starters', price: 399, hue: 30, description: 'Thin-cut lotus stem fried until crisp, tossed in a tangy spice mix.', ingredients: ['Lotus stem', 'Rice flour', 'House spice mix'] },
  { id: 'd4', name: 'Slow-Braised Short Rib', category: 'Mains', price: 1199, hue: 15, popular: true, description: 'Twelve-hour braised short rib over smoked potato mash.', ingredients: ['Beef short rib', 'Red wine jus', 'Smoked potato mash'] },
  { id: 'd5', name: 'Charcoal Paneer Tikka', category: 'Mains', price: 699, hue: 350, popular: true, description: 'Paneer marinated in charcoal-smoked spices, grilled over an open flame.', ingredients: ['Paneer', 'Charcoal spice marinade', 'Mint chutney'] },
  { id: 'd6', name: 'Miso Butter Salmon', category: 'Mains', price: 999, hue: 20, description: 'Pan-seared salmon glazed with miso butter, served with charred greens.', ingredients: ['Salmon', 'Miso butter glaze', 'Charred bok choy'] },
  { id: 'd7', name: 'Wild Mushroom Risotto', category: 'Mains', price: 749, hue: 35, description: 'Creamy arborio rice with wild mushrooms and aged parmesan.', ingredients: ['Arborio rice', 'Wild mushroom mix', 'Parmesan', 'White wine'] },
  { id: 'd8', name: 'Dark Chocolate Fondant', category: 'Desserts', price: 449, hue: 5, popular: true, description: 'A warm chocolate fondant with a molten center, vanilla bean ice cream.', ingredients: ['Dark chocolate', 'Vanilla bean ice cream', 'Berry compote'] },
  { id: 'd9', name: 'Saffron Rice Pudding', category: 'Desserts', price: 349, hue: 42, description: 'Slow-cooked rice pudding infused with saffron and cardamom.', ingredients: ['Rice', 'Saffron', 'Cardamom', 'Pistachio'] },
  { id: 'd10', name: 'House Cold Brew', category: 'Drinks', price: 279, hue: 25, description: 'Slow-steeped cold brew, lightly sweetened with house syrup.', ingredients: ['Cold brew coffee', 'House syrup', 'Ice'] },
  { id: 'd11', name: 'Smoked Rosemary Lemonade', category: 'Drinks', price: 299, hue: 95, description: 'Fresh lemonade with a smoked rosemary sprig and soda top-up.', ingredients: ['Lemon', 'Rosemary', 'Soda', 'Honey'] },
  { id: 'd12', name: 'Spiced Masala Chai', category: 'Drinks', price: 199, hue: 28, description: 'A classic masala chai, slow-brewed with whole spices.', ingredients: ['Assam tea', 'Milk', 'Whole spice blend'] },
]

export const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'] as const
