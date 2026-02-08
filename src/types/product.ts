export interface Review {
  user: string;
  rating: number; // 1–5
  comment: string;
}

export interface Seller {
  name: string;
  address: string;
  contact: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  description: string;
  details: string;
  images: string[];

  // new fields
  seller: Seller;
  likes: number;
  reviews: Review[];
}
