export interface TPlaceCardFavorites {
  id: number;
  isPremium: boolean;
  isFavorite: boolean;
  price: number;
  priceText: string;
  rating: number; // от 0 до 5
  name: string;
  type: 'Apartment' | 'Room' | 'House' | 'Hotel';
  image: string;
  imageWidth: number;
  imageHeight: number;
}
