export interface TPlaceCard {
  id: number;
  isPremium: boolean;
  image: string;
  price: number;
  rating: number; // от 0 до 100 (процент ширины)
  title: string;
  type: 'Apartment' | 'Room' | 'House' | 'Hotel';
  isActive?: boolean;
}
