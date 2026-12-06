export interface Booking {
  id: string;
  item_name: string;
  image_url: string | null;
  booking_date: string;
  booking_time: string;
  tickets: number;
  total: number;
  currency: string;
  payment_method: string | null;
}
