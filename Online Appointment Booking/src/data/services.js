
export const services = [
  {
    id: 1,
    name: "General Healthcare",
    category: "Healthcare",
    description: "Professional general healthcare consultation.",
    duration: "30 Minutes",
    price: 499,
    icon: "heart",
    color: "blue",
    provider: "Dr. Rahul Sharma",
    rating: 4.9,
    reviews: 120,
    features: [
      "Professional consultation",
      "Health guidance",
      "Personalized advice"
    ]
  },
  {
    id: 2,
    name: "Dental Consultation",
    category: "Healthcare",
    description: "Expert dental care and consultation.",
    duration: "30 Minutes",
    price: 599,
    icon: "smile",
    color: "purple",
    provider: "Dr. Priya Verma",
    rating: 4.8,
    reviews: 95,
    features: [
      "Dental examination",
      "Oral health advice",
      "Treatment guidance"
    ]
  },
  {
    id: 3,
    name: "Personal Consultation",
    category: "Consultation",
    description: "One-to-one personal consultation.",
    duration: "30 Minutes",
    price: 399,
    icon: "users",
    color: "orange",
    provider: "Mr. Aman Gupta",
    rating: 4.7,
    reviews: 80,
    features: [
      "One-to-one session",
      "Personal guidance",
      "Expert advice"
    ]
  },
  {
    id: 4,
    name: "Online Consultation",
    category: "Online",
    description: "Consult with an expert from anywhere.",
    duration: "30 Minutes",
    price: 299,
    icon: "video",
    color: "green",
    provider: "Ms. Neha Singh",
    rating: 4.9,
    reviews: 110,
    features: [
      "Online meeting",
      "Flexible scheduling",
      "Expert guidance"
    ]
  },
  {
    id: 5,
    name: "Fitness Consultation",
    category: "Consultation",
    description: "Get personalized fitness guidance.",
    duration: "30 Minutes",
    price: 449,
    icon: "activity",
    color: "blue",
    provider: "Mr. Karan Mehta",
    rating: 4.8,
    reviews: 75,
    features: [
      "Fitness assessment",
      "Workout guidance",
      "Fitness planning"
    ]
  },
  {
    id: 6,
    name: "Video Meeting",
    category: "Online",
    description: "Schedule a professional video meeting.",
    duration: "30 Minutes",
    price: 349,
    icon: "monitor",
    color: "purple",
    provider: "Ms. Anjali Kapoor",
    rating: 4.6,
    reviews: 65,
    features: [
      "Video session",
      "Remote consultation",
      "Flexible timing"
    ]
  }
];
export const getServiceById = (id) => {
  return services.find((service) => service.id === parseInt(id));
}