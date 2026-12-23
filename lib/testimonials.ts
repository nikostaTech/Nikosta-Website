interface Testimonial {
  quote: string
  /** The person's name, or the company when we do not know who said it. */
  name: string
  role: string
  image?: string
}

/** Only quotes whose text matches the named client. Others wait until the client's own words are confirmed. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Nikosta built an exceptional website for Taxall—smart, efficient, and user-friendly. Their AI expertise, timely delivery, and professional support truly exceeded expectations. Highly recommended partner!",
    name: "Priyanka Rani",
    role: "CTO, Taxall",
    image: "/images/ranidi.webp",
  },
  {
    quote: "Very good work! They made my website fast and easy to use. I am very happy with their service.",
    name: "Suman Gaurav",
    role: "CTO, Chilly Restaurant",
    image: "/images/barub.webp",
  },
  {
    quote:
      "They transformed Tradeneeti with a robust digital platform offering live updates, expert-led courses, and demo trading tools—greatly boosting engagement, learning outcomes, and trader confidence.",
    name: "Tradeneeti",
    role: "Stock market training institute",
  },
]
