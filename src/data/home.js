import waterPark from "../assets/images/home/water-park.jpg";
import wavePool from "../assets/images/home/wave-pool.jpg";
import slides from "../assets/images/home/water-slides.jpg";
import rainDance from "../assets/images/home/rain-dance.jpg";
import pool from "../assets/images/home/swimming-pool.jpg";
import lodging from "../assets/images/home/lodging.jpg";
import restaurant from "../assets/images/home/restaurant.jpg";
import gym from "../assets/images/home/health-club.jpg";
import aboutImage from "../assets/images/home/about.jpg";
import Rahul from "../assets/images/home/reviews-rahul.jpg"
import Aarav from "../assets/images/home/reviews-aarav.jpg"
import Suman from "../assets/images/home/reviews-suman.jpg"
import g1 from "../assets/images/gallery/1.jpg";
import g2 from "../assets/images/gallery/2.jpg";
import g3 from "../assets/images/gallery/3.jpg";
import g4 from "../assets/images/gallery/4.jpg";
import g5 from "../assets/images/gallery/5.jpg";
import g6 from "../assets/images/gallery/6.jpg";
import { BedSingle, Dumbbell, Utensils } from "lucide-react";
import { PiPersonSimpleSwimLight } from "react-icons/pi";

export const about = {
  image: aboutImage,
  alt: "Pools and slides at Ocean Park & Resort",
};
export const specialFeatures = [
  {
    title: "Exciting Water Park",
    description: "Splash, play and enjoy thrilling water attractions.",
    icon: PiPersonSimpleSwimLight,
  },
  {
    title: "Comfortable Stay",
    description: "Relax in our cozy and well-equipped rooms.",
    icon: BedSingle,
  },
  {
    title: "Fitness & Wellness",
    description: "Stay active with our gym and wellness facilities.",
    icon: Dumbbell,
  },
  {
    title: "Great Dining",
    description: "Enjoy delicious meals at our restaurant.",
    icon: Utensils,
  },
];

export const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Kathmandu, Nepal",
    image:Rahul,
    initials: "RS",
    rating: 5,
    review:
      "A perfect getaway! The resort is beautiful, the staff is incredibly friendly, and the atmosphere is amazing.",
  },
  {
    id: 2,
    name: "Aarav Thapa",
    location: "Pokhara, Nepal",
    image:Aarav,
    initials: "AT",
    rating: 5,
    review:
      "Ocean Park Resort exceeded our expectations. The peaceful environment, excellent service, and comfortable stay made everything perfect!",
  },
  {
    id: 3,
    name: "Suman Gurung",
    location: "Chitwan, Nepal",
    image:Suman,
    initials: "SG",
    rating: 5,
    review:
      "An unforgettable experience! The facilities are excellent, the staff are welcoming, and the natural surroundings are breathtaking.",
  },
];
export const attractions = [
  {
    title: "Water Park",
    text: "Two long slides, one circular slide, two small slides and a swimming pool with private changing rooms.",
    image: waterPark,
    alt: "Water slides at the water park",
  },
  {
    title: "Wave Pool",
    text: "A large pool with artificial waves like those of the ocean, and the park's main attraction.",
    image: wavePool,
    alt: "Waves in the wave pool",
  },
  {
    title: "Water Slides",
    text: "Tube slides for every age, ridden directly or on a raft or tube.",
    image: slides,
    alt: "Tube water slides",
  },
  {
    title: "Rain Dance",
    text: "Dance to music under falling water, a favorite for groups and families.",
    image: rainDance,
    alt: "People dancing in the rain dance area",
  },
  {
    title: "Swimming Pool",
    text: "An international-standard pool, 80 ft by 50 ft and 4 to 8 ft deep, suitable for swimming competitions.",
    image: pool,
    alt: "The 80 by 50 foot swimming pool",
  },
];

export const facilities = [
  {
    title: "Lodging",
    text: "Comfortable rooms with Wi-Fi and breakfast, and free access to the pool, gym and park.",
    image: lodging,
    alt: "A deluxe room",
  },
  {
    title: "Restaurant",
    text: "Separate vegetarian and non-vegetarian kitchens serving fresh food, snacks and drinks.",
    image: restaurant,
    alt: "The restaurant",
  },
  {
    title: "Health Club",
    text: "A well-equipped gym with a trainer always ready to help.",
    image: gym,
    alt: "The gym",
  },
];

export const galleryPreview = [
  { src: g1, alt: "Ocean Park & Resort photo 1" },
  { src: g2, alt: "Ocean Park & Resort photo 2" },
  { src: g3, alt: "Ocean Park & Resort photo 3" },
  { src: g4, alt: "Ocean Park & Resort photo 4" },
  { src: g5, alt: "Ocean Park & Resort photo 5" },
  { src: g6, alt: "Ocean Park & Resort photo 6" },
];
