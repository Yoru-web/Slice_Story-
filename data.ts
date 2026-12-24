export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
}

export const WHATSAPP_NUMBER = '919876543210';
export const INSTAGRAM_URL = 'https://instagram.com/slicestory';

export const PIZZAS: Pizza[] = [
  {
    id: 'margherita-classic',
    name: 'Margherita Classic',
    description: 'Classic cheese & tomato',
    price: 199,
    image:
      'https://images.pexels.com/photos/8176833/pexels-photo-8176833.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'paneer-tikka-story',
    name: 'Paneer Tikka Story',
    description: 'Spicy paneer, capsicum, onion',
    price: 299,
    image:
      'https://images.pexels.com/photos/578009/pexels-photo-578009.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
  },
  {
    id: 'cheese-burst-blast',
    name: 'Cheese Burst Blast',
    description: 'Double cheese burst',
    price: 349,
    image:
      'https://images.pexels.com/photos/7813580/pexels-photo-7813580.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Most Loved',
  },
  {
    id: 'corn-cheese-delight',
    name: 'Corn & Cheese Delight',
    description: 'Sweet corn, mozzarella',
    price: 249,
    image:
      'https://images.pexels.com/photos/1458426/pexels-photo-1458426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'veggie-supreme-story',
    name: 'Veggie Supreme Story',
    description: 'All veggies loaded',
    price: 279,
    image:
      'https://images.pexels.com/photos/9394676/pexels-photo-9394676.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'peri-peri-fire',
    name: 'Peri Peri Fire',
    description: 'Spicy peri peri paneer',
    price: 329,
    image:
      'https://images.pexels.com/photos/35123976/pexels-photo-35123976.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Spicy',
  },
];

export const HERO_IMAGE =
  'https://images.pexels.com/photos/2741457/pexels-photo-2741457.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const STORY_IMAGE =
  'https://images.pexels.com/photos/32293385/pexels-photo-32293385.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const GALLERY_ITEMS = [
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/3731423/pexels-photo-3731423.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cheesy slice being served',
    caption: 'That cheese pull though',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/9256634/pexels-photo-9256634.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Pizza baking in the oven',
    caption: 'Fresh from our oven',
    span: '',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/6605184/pexels-photo-6605184.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Chef tossing pizza dough',
    caption: 'Hand-stretched daily',
    span: '',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/7886606/pexels-photo-7886606.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Friends sharing pizza and laughing',
    caption: 'Pizza nights with your people',
    span: 'md:col-span-2',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Hand holding a pepperoni slice',
    caption: 'One for the road',
    span: '',
  },
  {
    type: 'image' as const,
    src: 'https://images.pexels.com/photos/17626467/pexels-photo-17626467.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cozy pizzeria interior with stacked boxes',
    caption: 'Our little corner in Navi Mumbai',
    span: '',
  },
];

export const REVIEWS = [
  {
    name: 'Priya Sharma',
    area: 'Vashi',
    text: 'The Cheese Burst Blast is unreal. I ordered on WhatsApp at 8 PM and it was at my door, hot and gooey, in 25 minutes. This place gets it.',
    rating: 5,
    initials: 'PS',
  },
  {
    name: 'Aakash Mehta',
    area: 'Seawoods',
    text: 'We order the Paneer Tikka Story every single Friday. You can actually taste the freshness — the dough is so soft. Nothing else in Navi Mumbai comes close.',
    rating: 5,
    initials: 'AM',
  },
  {
    name: 'Sneha Kulkarni',
    area: 'Belapur',
    text: 'Came for the Instagram-worthy slices, stayed for the vibe. The shop is so cozy and the staff remember your name. Margherita Classic for life.',
    rating: 5,
    initials: 'SK',
  },
];

export const rupees = (n: number) => `Rs. ${n.toLocaleString('en-IN')}`;
