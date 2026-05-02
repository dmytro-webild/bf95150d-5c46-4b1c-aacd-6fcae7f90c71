"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Coffee, Heart, Leaf, Sun, Utensils, Waves } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmall"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Amenities",
          id: "features",
        },
        {
          name: "Suites",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Liberia Sands Resort"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "gradient-bars",
      }}
      title="Unwind in the Heart of Liberia's Coast"
      description="Experience unparalleled tranquility where the Atlantic meets golden shores. Discover luxury redefined at our boutique beach haven."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/elegant-stylish-girl-white-top-straw-hat-posing-palm-leaves-bali_273443-3006.jpg",
          alt: "Happy guest smiling portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/horizontal-photo-pretty-blonde-girl-with-long-hair-posing-camera-rocks-background-she-wears-black-bikini-white-dress-sunglasses-she-holds-hair_197531-1013.jpg",
          alt: "Relaxed man at tropical resort",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-bearded-guy-posing-with-his-board-against-landscape-wild-beach-calm-waves-blue-sea-water-looking-happy_273609-1549.jpg",
          alt: "Smiling woman on beach",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-people-laying-sand_23-2149410216.jpg",
          alt: "Relaxed couple on beach",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-landscape-beach-sunset-with-person-exercising_181624-41749.jpg",
          alt: "Person exercising on sunset beach",
        },
      ]}
      avatarText="Join 500+ satisfied guests"
      buttons={[
        {
          text: "Book Your Stay",
          href: "#contact",
        },
        {
          text: "Explore Suites",
          href: "#products",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Pristine Atlantic Waters",
          icon: Waves,
        },
        {
          type: "text-icon",
          text: "Sustainable Luxury",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Authentic Liberian Cuisine",
          icon: Utensils,
        },
        {
          type: "text-icon",
          text: "Private Beach Access",
          icon: Sun,
        },
        {
          type: "text-icon",
          text: "Award-Winning Spa",
          icon: Heart,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Authentic Liberian Hospitality"
      metrics={[
        {
          icon: Waves,
          label: "Direct Beach Access",
          value: "0m",
        },
        {
          icon: Sun,
          label: "Sunny Days/Year",
          value: "300+",
        },
        {
          icon: Coffee,
          label: "Local Ingredients",
          value: "100%",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "World-Class Spa",
          description: "Rejuvenate with traditional treatments using local botanical oils.",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-bohemian-couple-love-enjoing-holidays-young-attractive-slim-girl-handsome-man-love-embracing-each-other-walking-tropical-garden_273443-5287.jpg?_wi=1",
          imageAlt: "Luxury spa treatment",
        },
        {
          title: "Farm-to-Table Dining",
          description: "Experience the freshest catch and local Liberian produce.",
          imageSrc: "http://img.b2bpic.net/free-photo/green-salad-lettuce-corns-bell-peppers-parsley-compote-side-view_140725-11264.jpg",
          imageAlt: "Gourmet beachside dining",
        },
        {
          title: "Infinity Pools",
          description: "Swim towards the horizon in our ocean-facing pools.",
          imageSrc: "http://img.b2bpic.net/free-photo/infinity-pool-overlooking-ocean-sunset_23-2151993704.jpg",
          imageAlt: "Beachfront infinity pool",
        },
      ]}
      title="Everything You Need to Relax"
      description="Thoughtfully curated amenities designed to provide comfort, adventure, and peace of mind."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Ocean View Suite",
          price: "$290/night",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-romantic-breakfast-bed-arrangement_23-2150956538.jpg",
          imageAlt: "Luxury ocean view suite",
        },
        {
          id: "p2",
          name: "Beachfront Bungalow",
          price: "$350/night",
          imageSrc: "http://img.b2bpic.net/free-photo/shore-sea-water-sun-deckchair_1232-4554.jpg",
          imageAlt: "Beach bungalow private view",
        },
        {
          id: "p3",
          name: "Deluxe Double",
          price: "$220/night",
          imageSrc: "http://img.b2bpic.net/free-photo/white-pillow-bed_74190-3601.jpg",
          imageAlt: "Deluxe double room hotel",
        },
        {
          id: "p4",
          name: "Executive Suite",
          price: "$450/night",
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-design-luxury-resort_23-2150497252.jpg",
          imageAlt: "Executive suite resort living",
        },
        {
          id: "p5",
          name: "Private Beach Villa",
          price: "$600/night",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-freelancer-seaside_23-2148968961.jpg",
          imageAlt: "Ocean front suite balcony",
        },
        {
          id: "p6",
          name: "Sunset Terrace Room",
          price: "$275/night",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-beautiful-luxury-bedroom-suite-hotel-with-tv_105762-2109.jpg",
          imageAlt: "Grand resort suite luxury",
        },
      ]}
      title="Our Luxurious Accommodations"
      description="Choose the perfect sanctuary for your coastal getaway."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          title: "Short Escape",
          price: "$900",
          period: "3 Nights",
          features: [
            "Daily breakfast",
            "Welcome drink",
            "Airport transfer",
          ],
          button: {
            text: "Select",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-seascape-sandy-beach-polinesia_181624-44874.jpg",
          imageAlt: "luxury beach hotel tropical view",
        },
        {
          id: "pro",
          title: "Full Immersion",
          price: "$2,100",
          period: "7 Nights",
          features: [
            "Full board dining",
            "Spa vouchers",
            "Private tour",
          ],
          button: {
            text: "Select",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-spa_23-2148000417.jpg",
          imageAlt: "luxury beach hotel tropical view",
        },
        {
          id: "ultimate",
          title: "Royal Retreat",
          price: "$4,500",
          period: "10 Nights",
          features: [
            "Full board",
            "Daily spa",
            "Private butler",
          ],
          button: {
            text: "Select",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-bohemian-couple-love-enjoing-holidays-young-attractive-slim-girl-handsome-man-love-embracing-each-other-walking-tropical-garden_273443-5287.jpg?_wi=2",
          imageAlt: "luxury beach hotel tropical view",
        },
      ]}
      title="All-Inclusive Packages"
      description="Simplify your stay with our all-inclusive experience options."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact"
      tag="Commitment"
      metrics={[
        {
          id: "m1",
          value: "100%",
          description: "Locally Sourced Staff",
        },
        {
          id: "m2",
          value: "20K",
          description: "Trees Planted Nearby",
        },
        {
          id: "m3",
          value: "12",
          description: "Local Community Programs",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Anna S.",
          handle: "@anna_travels",
          testimonial: "A true hidden gem! The service was incredible and the beach is untouched.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
        },
        {
          id: "t2",
          name: "Marcus P.",
          handle: "@marcus_p",
          testimonial: "The best resort experience I've had in West Africa. Absolute bliss.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/surfboard-surfer-outdoor-sport-tropical-ocean-concept-young-handsome-man-with-surfboard-ocean_1321-4148.jpg",
        },
        {
          id: "t3",
          name: "Elena R.",
          handle: "@elena_adventures",
          testimonial: "Waking up to the sound of the ocean was magical. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hippie-girl-with-long-blond-hair-dress-roof_1321-1622.jpg",
        },
        {
          id: "t4",
          name: "John & Sarah D.",
          handle: "@the_ds",
          testimonial: "The food and spa were top-notch. Perfect for a romantic getaway.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-full-length-portrait-beautiful-adorable-pleased-lady-with-shapely-figure-posing-tropical-luxury-island-resort-vintage-toned-colors-boho-style-outfit_291049-732.jpg",
        },
        {
          id: "t5",
          name: "David W.",
          handle: "@david_w",
          testimonial: "Peaceful, pristine, and perfectly curated. I will definitely be returning.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/youth-modern-sport-activities-active-recreation-attractive-bearded-guy-posing-with-his-board-against-landscape-wild-beach-calm-waves-blue-sea-water-looking-happy_273609-1550.jpg",
        },
      ]}
      showRating={true}
      title="Guest Experiences"
      description="Discover what our visitors say about their unforgettable stay."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Start Your Journey"
      description="Reach out today to inquire about bookings, events, or general information."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we assist you?",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/friendly-cheerful-hotel-administrator-taking-guest-feedback-asking-about-their-stay-check-out-process-resort-staff-employees-working-front-desk-check-reception_482257-65130.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navigate",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Rooms",
              href: "#products",
            },
            {
              label: "Offers",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
        {
          title: "Follow",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Facebook",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Liberia Sands Resort"
      copyrightText="© 2025 Liberia Sands Resort. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
