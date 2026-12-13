export type Testimonial = {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Amaka Eze",
    role: "Developer, BrightCart Store",
    rating: 5,
    text: "Vito built our online store faster than we expected. Checkout works smoothly and he explained every step in simple terms.",
  },
  {
    id: 2,
    name: "Daniel Mensah",
    role: "Product Manager, Tidewave Logistics",
    rating: 5,
    text: "Clean code, clear updates, and no surprises. He fixed our slow dashboard and it now loads in under two seconds.",
  },
  {
    id: 3,
    name: "Sarah Whitfield",
    role: "Product Manager, Oakline Studio",
    rating: 5,
    text: "Our new website looks great on phones and is easy for me to edit. Vito answered every message quickly.",
  },
  {
    id: 4,
    name: "Tunde Bakare",
    role: "CTO, Nexa Learning",
    rating: 4,
    text: "Solid full-stack work. The API and database were set up properly, and he delivered on the agreed date.",
  },
];
