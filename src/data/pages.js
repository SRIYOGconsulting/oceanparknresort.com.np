import about from "../assets/images/home/about.jpg";
import waterPark from "../assets/images/home/water-park.jpg";
import lodging from "../assets/images/home/lodging.jpg";
import restaurant from "../assets/images/home/restaurant.jpg";
import gym from "../assets/images/home/health-club.jpg";

import { attractions } from "./home";

export { galleryPreview as galleryAll } from "./home";

export const aboutPage = {
    image: about,
    alt: "Pools and slides at Ocean Park & Resort",
    paragraphs: [
        "Ocean Park & Resort is a water park and a drop-out zone in Itahari, Sunsari, set in a huge area with multiple swimming pools, water slides, a wave pool, a rain dance, a restaurant, a gym, a conference hall and five-star-like lodging.",
        "It was created to relieve people from city disturbance and stress. You can think of it as an escape zone: have fun on the slides, swim in the pools and find plenty more to do.",
    ],
};

export const facilityDetails = [
    {
        title: "Water Park",
        text: "Two long slides, a circular slide, two small slides, umbrellas, a rain dance, a huge wave pool and a swimming pool with individual changing rooms.",
        image: waterPark,
        alt: "Water slides at the water park",
    },
    {
        title: "Lodging",
        text: "Five-star-like lodging and dining in Eastern Nepal, with friendly service. Rooms include free Wi-Fi and breakfast, plus free access to the pool, gym and park.",
        image: lodging,
        alt: "A deluxe room",
    },
    {
        title: "Restaurant",
        text: "Full restaurants with separate pure vegetarian and non-vegetarian kitchens, serving fresh food, snacks and drinks.",
        image: restaurant,
        alt: "The restaurant",
    },
    {
        title: "Health Club",
        text: "A gym with plenty of equipment to keep you in shape, fit and healthy, with a trainer always ready to help.",
        image: gym,
        alt: "The gym",
    },
];

// Every facility shown on the Facilities page, in the same order as the
// footer links. Each title becomes the section's id (e.g. "wave-pool").
const byTitle = (list, title) => list.find((item) => item.title === title);

export const facilitySections = [
    byTitle(facilityDetails, "Water Park"),
    byTitle(attractions, "Wave Pool"),
    byTitle(attractions, "Rain Dance"),
    byTitle(attractions, "Water Slides"),
    byTitle(attractions, "Swimming Pool"),
    byTitle(facilityDetails, "Health Club"),
    byTitle(facilityDetails, "Restaurant"),
    byTitle(facilityDetails, "Lodging"),
];

export const conferenceHall =
    "Fully furnished, air-conditioned conference hall for up to 50 people, with modern communication facilities and a projector with audio-visual equipment.";

export const activities = [
    {
        title: "Water Park",
        text: "Enjoy different slides, flow in the wave pool and dance in the rain dance, with our team taking care of everything.",
    },
    {
        title: "Swimming",
        text: "A separate swimming pool beside the water park for swim lovers. Go and take a dip in the fresh pool.",
    },
    {
        title: "Enjoy Delicious Cuisine",
        text: "Fresh, healthy food and snacks in our restaurant, or a mouth-watering drink or beverage.",
    },
    {
        title: "Hit The Gym",
        text: "A gym with a variety of equipment and a trainer always ready to help.",
    },
];

// Prices in NRs
export const rateGroups = [
    {
        title: "Swimming",
        rows: [
            ["Adult", 225],
            ["Child", 175],
        ],
    },
    {
        title: "Water Park",
        rows: [
            ["Play, adult", 500],
            ["Play, child", 350],
            ["Visit, adult", 150],
            ["Visit, child", 100],
        ],
    },
    {
        title: "Park Visit Only",
        rows: [
            ["Adult", 150],
            ["Child", 100],
        ],
    },
    {
        title: "Gym Membership",
        rows: [
            ["Monthly", 3000],
            ["3 months", 7500],
            ["6 months", 15000],
            ["1 year", 25000],
        ],
    },
    {
        title: "Swimming Membership",
        rows: [
            ["1 month", 3000],
            ["2 months", 7500],
            ["6 months", 15000],
        ],
    },
];

export const lodgingRates = {
    rows: [
        ["Deluxe Double", "NRs 6,500", "$80"],
        ["Deluxe Single", "NRs 5,000", "$60"],
        ["Extra Bed", "NRs 1,000", "$10"],
    ],
    included: [
        "Free Wi-Fi and breakfast",
        "Free access to the pool, gym and park",
    ],
};

export const visitTypes = [
    "Water Park (play)",
    "Swimming",
    "Park visit only",
    "Lodging",
    "Gym or swimming membership",
    "Conference hall",
];
