export type MenuItem = {
  name: string;
  category: string;
  price: number;
  preparationMinutes: number;
};

export const menuItems: MenuItem[] = [
  {
    name: 'Plov',
    category: 'Main dishes',
    price: 65000,
    preparationMinutes: 60,
  },
  {
    name: 'Samsa',
    category: 'Snacks',
    price: 20000,
    preparationMinutes: 25,
  },
  {
    name: 'Achichuk',
    category: 'Salads',
    price: 40000,
    preparationMinutes: 15,
  },
];

export function formatPrice(price: number) {
  return `${price.toLocaleString('en-US')} UZS`;
}
