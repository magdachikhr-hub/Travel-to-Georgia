export interface Tour {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  days: string[];
  duration_hours: number;
  max_people: number;
  image_url: string | null;
}
