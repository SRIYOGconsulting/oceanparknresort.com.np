<<<<<<< HEAD
# Ocean Park & Resort – Existing Website Content & Structure

Purpose: Documentation of the old PHP website (oceanparknresort.com.np) before rebuilding it in React. 

Source: Cloned repository `oceanparknresort` (PHP, Bootstrap 3 + UIkit theme).

## 1. Overview

Ocean Park & Resort is a water park and resort in Itahari, Sunsari, Nepal. The old site is a small static-style PHP website: 7 content pages plus a 404 page. There is no database and almost no PHP logic. `header.php` and `footer.php` are shared includes, and `analyticstracking.php` holds the analytics snippet.

## 2. Site Structure

| #  | Page        | Old file       | Purpose                                             |
| -- | ----------- | -------------- | --------------------------------------------------- |
| 1  | Home        | index.php      | Slider, welcome text, attractions, facilities strip |
| 2  | About Us    | about-us.php   | Short introduction to the resort, CTA               |
| 3  | Contact     | contact.php    | Contact details, map, contact form                  |
| 4  | Rates       | rates.php      | Pricing for park, swimming, gym and lodging         |
| 5  | Facilities  | facilities.php | Facility tabs and activities                        |
| 6  | Gallery     | gallery.php    | Photo gallery (15 images)                           |
| 7  | Book Online | booking.php    | Embedded online booking form (Cognito Forms)        |
| – | 404         | 404.php        | Error page with "Go Back Home"                      |

**Navigation order (header):** Home, About Us, Contact, Rates, Facilities, Gallery, Book Online. The same links appear in a mobile off-canvas menu.

## 3. Global Elements

### 3.1 Top bar (desktop only)

- Phone: 977-21-523832 (tel link)
- Hours: Opens 10 AM to 7 PM | 365 Days
- Social: Facebook (facebook.com/oceanparknresort), YouTube (youtube.com/watch?v=nc\_VIFhcxe4)

### 3.2 Header

- Sticky header with logo (`images/elements/logo.png`) linking to home
- Main menu and mobile off-canvas menu

### 3.3 Footer

- Intro text: Ocean park and resort is a water park and a drop out zone situated in Itahari, Sunsari, established in a huge area with Multiple Swimming Pools, Water Slides, Wave Pool, Rain Dance, Restaurant, Gymnasium, Conference Hall, Lodging and Many More.
- Our Facilities: Water Park | Wave Pool | Rain Dance | Water Slides; Five Star Like Lodging & Dining; Swimming Pool | Health Club; Hi-Tech Conference Hall
- Contact Us: info@oceanparknresort.com.np; 977-21-523832; 977-98520-22201; 977-98520-20058; Behind Sathi Fuel Center, Itahari, Sunsari, Nepal
- Follow Us: social icons
- Copyright line: © Ocean Park And Resort, All Rights Reserved. Site By Pracas Infosys

## 4. Page Content

### 4.1 Home

**Page title:** Ocean Park And Resort | Itahari

**Hero slider (3 slides):** `images/slider/slide1.jpg`, `slide2.jpg`, `slide3.jpg`

- Welcome To
- Ocean Park & Resort
- Have Unlimited Fun
- Beautiful Memories

**Section: Explore Ocean Park & Resort**

- **Water Park:** built in - acres of land consists of two long water slides, one circular water slide, two small water slides, umbrella, rain dance, huge wave pool and one swimming pool with individual changing rooms.
- **Restaurant:** We have full fledge restaurants with separate pure veg and non veg kitchens serving mouth watering, delicious, yummy varieties of foods and drinks.
- **Health Club:** Stay healthy and fit by joining our Gym which consists of a lot of equipments to keep you in shape, fit and healthy.
- **Lodging:** The one and only one best place in Eastern Nepal having 5 Star like facilities for lodging and dining. We are sure of providing the best hospitality, service in friendly manner.
- **Wave Pool:** A wave pool is a pool in which there are artificially generated, reasonably large waves, similar to those of the ocean. The major attraction of this park is wave pool.
- **Water Slides:** A water slide is a type of slide designed for sliding through tubes at water parks. Some slides require riders to sit directly on the slide, or on a raft or tube designed to be used with the slide.
- **Rain Dance:** Rain dance is also a major attraction for dance and music in natural rainy environment.
- **Conference Hall:** Fully furnished Air Conditioned conference hall with latest modern communication facility and best audio visual with projector facilities, having seating capacity of 50 persons.
- **Swimming Pool:** Only swimming pool in Eastern Region of International Standard, having 80 feet length by 50 feet width and 4 to 8 feet in depth. Capable of holding any kinds of swimming competition.

**Facilities strip**

- Heading: Facilities
- Text: Every day we are open for people coming from all around the places to have a safe and fun time with us.
- Sub-line: Open for seven days a week
- Cards: Restaurant (`images/restaurant.jpg`), Health Club (`images/health-club.jpg`), Lodging (`images/lodging.jpg`)

**Other:** the page also contains a row of 12 country-flag images (`images/labels/*.png`) that look like leftover template content.

### 4.2 About Us

**Page title:** About Us | Ocean Park And Resort | Itahari **Breadcrumb:** Home > About us

- Ocean park and resort is a water park and a drop out zone situated in Itahari, Sunsari, established in a huge area with Multiple Swimming Pools, Water Slides, Wave Pool, Rain Dance, Restaurant, Gymnasium, Conference Hall with 5 star like lodging facilities and Many More.
- Established for the soulful purpose of relieving people from city disturbance and stress, it can also be called an escape zone to have fun in the slides, pools and a lot of things to do.
- Call to action: "Want to know some more about us?" with a **Contact Us** button

### 4.3 Facilities

**Page title:** Facilities | Ocean Park And Resort | Itahari **Breadcrumb:** Home > Facilities

**Section: Our Facilities (tabs):** Lodging, Waterpark, Health Club, Restaurant

**Section: What Can You Do!**

- **Water Park:** Enjoy different slides, flow in the wave pool, dance in the rain dance, enjoy different varieties of slides and have fun with our team taking care of everything.
- **Swimming:** We have a different swimming pool beside the water park for swim lovers, go and take a dip in the fresh pool.
- **Enjoy Delicious Cuisine:** Enjoy some delicious, fresh and healthy foods and snacks in our Restaurant or have some mouth watering drinks and beverages.
- **Hit The Gym:** Our gymnasium is equipped with a variety of equipment to keep you fit and healthy, with a trainer always ready to help.

### 4.4 Rates

**Page title:** Rates | Ocean Park And Resort | Itahari **Breadcrumb:** Home > Rates

| Category             | Item           | Price (NRs) |
| -------------------- | -------------- | ----------- |
| Swimming             | Adult          | 225         |
| Swimming             | Child          | 175         |
| Water Park           | Play – Adult  | 500         |
| Water Park           | Play – Child  | 350         |
| Water Park           | Visit – Adult | 150         |
| Water Park           | Visit – Child | 100         |
| Park Visit Only      | Adult          | 150         |
| Park Visit Only      | Child          | 100         |
| Gymnasium Membership | Monthly        | 3,000       |
| Gymnasium Membership | 3 Months       | 7,500       |
| Gymnasium Membership | 6 Months       | 15,000      |
| Gymnasium Membership | 1 Year         | 25,000      |
| Swimming Membership  | 1 Month        | 3,000       |
| Swimming Membership  | 2 Months       | 7,500       |
| Swimming Membership  | 6 Months       | 15,000      |

**Lodging – tariff per night**

| Room          | SAARC countries | Others |
| ------------- | --------------- | ------ |
| Deluxe Double | NRs 6,500       | $80    |
| Deluxe Single | NRs 5,000       | $60    |
| Extra Bed     | NRs 1,000       | $10    |

Included with lodging: Free Wi-Fi & Breakfast; Free access to Swimming Pool, Gym & Park.

**Images:** `images/rates/` (park, water-park, swimming, swimming-membership, health-club, lodging)

### 4.5 Gallery

**Page title:** Gallery | Ocean Park And Resort | Itahari **Breadcrumb:** Home > Gallery

- 15 photos in `images/gallery/` (1.jpg to 15.jpg), shown in a grid with lightbox
- No captions or text

### 4.6 Book Online

**Page title:** Booking | Ocean Park And Resort | Itahari

- Banner image: `images/slider/booking.jpg`
- Heading: BOOK ONLINE
- Booking form is an embedded Cognito Forms script (services.cognitoforms.com). It is not handled by PHP.

### 4.7 Contact

**Page title:** Contact Us | Ocean Park And Resort | Itahari **Breadcrumb:** Home > Contacts

- Email: info@oceanparknresort.com.np
- Phones: 977-21-523832, 977-98520-22201, 977-98520-20058
- Address: Behind Sathi Fuel Center, Itahari, Sunsari, Nepal
- Follow us: social icons
- Google Maps iframe pointing to the resort (about 26.6513° N, 87.2803° E)

**Contact form** ("Send an Email. All fields with an asterisk (\*) are required.")

| Field                 | Type     | Required |
| --------------------- | -------- | -------- |
| Name                  | text     | Yes      |
| Email                 | email    | Yes      |
| Subject               | text     | Yes      |
| Message               | textarea | Yes      |
| Send copy to yourself | checkbox | No       |

Button: Send Email. The form posts with no working handler found in the code.

### 4.8 404 Page

- Image `images/404.png`, text "404", button "Go Back Home"

## 5. Assets

**Reuse**

- `images/slider/` (slide1–3, booking banner)
- `images/gallery/` (15 photos)
- `images/rates/` (6 photos)
- `images/restaurant.jpg`, `health-club.jpg`, `lodging.jpg`, `main-page.jpg`
- `images/elements/logo.png` and other site images (about.jpg, etc.; review before use)
- `images/404.png`, `images/favicon.ico`

**Do not carry over**

- `assets/` (UIkit, jQuery, old plugins, icon fonts) and `bootstrap/` (Bootstrap 3)
- `_images/` (sample slider images from the template)
- `images/labels/` (country flags) and `images/color*.png` (theme colour swatches)

## 6. Issues to Confirm With the Client

1. **Incomplete copy:** "built in - acres of land" is missing the area figure.
2. **Spelling errors in the old text:** "itharai", "estabilished", "eqipments", "seperate", "competetion", "varietes", "reliefing", "strees". These are corrected above and should be fixed in the rebuild.
3. **Rates need confirmation:** the Water Park "Visit" and "Park Visit Only" prices overlap, and membership lines (for example 6 months and 1 year gym) were laid out together in the old page. Prices may be out of date.
4. **Contact form:** there is no working backend. Decide on an email service (Formspree, EmailJS or a new API).
5. **Booking:** keep the Cognito Forms embed or replace it with a custom booking system.
6. **Map script:** the old Google Maps script uses Sydney coordinates by mistake. Use the embed that points to Itahari.
7. **Opening hours:** the top bar says 10 AM to 7 PM, 365 days. Confirm this is current.
8. **Footer credit:** "Site By Pracas Infosys" should be updated or removed.

## 7. Planned React Structure

| Old page       | React page     | Route       |
| -------------- | -------------- | ----------- |
| index.php      | Home.jsx       | /           |
| about-us.php   | About.jsx      | /about      |
| contact.php    | Contact.jsx    | /contact    |
| rates.php      | Rates.jsx      | /rates      |
| facilities.php | Facilities.jsx | /facilities |
| gallery.php    | Gallery.jsx    | /gallery    |
| booking.php    | Booking.jsx    | /booking    |
| 404.php        | NotFound.jsx   | \*          |

Shared components: Navbar (replaces header.php), Footer (replaces footer.php), TopBar, PageTitle, Hero/Slider, Layout.
=======
# oceanparknresort.com.np
 oceanparknresort.com.np
>>>>>>> 06873aaf7befab1b0320497f2988663e3a4e97e1
