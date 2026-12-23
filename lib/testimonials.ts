export interface Testimonial {
  quote: string
  /** The person's name, or the company when we do not know which person said it. */
  name: string
  company: string
  image?: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Nikosta built an exceptional website for Taxall—smart, efficient, and user-friendly. Their AI expertise, timely delivery, and professional support truly exceeded expectations. Highly recommended partner!",
    name: "Priyanka Rani",
    company: "CTO, Taxall",
    image: "/images/ranidi.webp",
  },
  {
    quote: "Very good work! They made my website fast and easy to use. I am very happy with their service.",
    name: "Suman Gaurav",
    company: "CTO, Chilly Restaurant",
    image: "/images/barub.webp",
  },
  {
    quote:
      "They transformed Tradeneeti with a robust digital platform offering live updates, expert-led courses, and demo trading tools—greatly boosting engagement, learning outcomes, and trader confidence.",
    name: "Tradeneeti",
    company: "Stock Market Training Institute",
  },
  {
    quote:
      "Nikosta ke cybersecurity solutions ne hamare data protection framework ko kaafi mazboot banaya. Unki proactive approach se hamare operations safe rahe.",
    name: "Varun Kumar",
    company: "CEO, Healthcare Systems",
    image: "/images/jija.webp",
  },
  {
    quote: "Great team! They helped me a lot. My online shop is working very well now. Thank you so much!",
    name: "Priya Upadhyay",
    company: "CEO, AI Solutions",
    image: "/images/priyadi.webp",
  },
]
