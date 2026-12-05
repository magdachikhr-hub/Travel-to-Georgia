export interface DetailsItem {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  currency: string | null;
  price_unit?: string | null;
  days: string[] | null;
  duration_hours: number | null;
  max_people: number | null;
  image_url: string | null;
  images: string[] | null;
  details: string | null;
  departure_area: string | null;
  guide_service: string | null;
  languages: string[] | null;
  entry_fees: string | null;
  transportation: string | null;
  times: string[] | null;
}
