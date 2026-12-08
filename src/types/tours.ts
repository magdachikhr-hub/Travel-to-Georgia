export interface Tour {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  days: string[];
  days_ka?: string[] | null;
  duration_hours: number;
  max_people: number;
  image_url: string | null;
  name_ka?: string | null;
  description_ka?: string | null;
}
