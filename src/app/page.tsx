"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Collections",
          id: "products",
        },
        {
          name: "Our Story",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Spark Bar Jewelry"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "sparkles-gradient",
      }}
      title="Timeless Elegance, Crafted for You."
      description="Spark Bar Jewelry brings refined artistry to every piece, celebrating your most precious moments with sophisticated designs that glow from within."
      testimonials={[
        {
          name: "Elena V.",
          handle: "@elena_v",
          testimonial: "Exquisite quality and timeless beauty. Spark Bar has become my favorite destination.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/high-fashion-look-glamor-closeup-portrait-beautiful-sexy-stylish-brunette-caucasian-young-woman-model-with-bright-makeup_158538-2790.jpg?_wi=1",
          imageAlt: "elegant jewelry boutique lifestyle photography",
        },
        {
          name: "Marcus L.",
          handle: "@mluxury",
          testimonial: "Truly premium jewelry that stands out. The craftsmanship is simply unparalleled.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hands-craftswoman-using-pliers_107420-65193.jpg?_wi=1",
          imageAlt: "artisan hands crafting delicate jewelry",
        },
        {
          name: "Sarah J.",
          handle: "@sarah_style",
          testimonial: "I get compliments every time I wear my Spark Bar set. Pure elegance.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-female-wearing-beautiful-silver-necklace-with-pendant_181624-15490.jpg?_wi=1",
          imageAlt: "gold ring diamond luxury isolated",
        },
        {
          name: "David W.",
          handle: "@dave_w",
          testimonial: "Perfect gift for my anniversary. The attention to detail is remarkable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-kissing-her-girlfriend-s-hand_23-2147891263.jpg?_wi=1",
          imageAlt: "minimalist gold bracelet jewelry shop",
        },
        {
          name: "Linda M.",
          handle: "@linda_m",
          testimonial: "Ethical and gorgeous. I love the story behind every piece I own.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-enjoying-tropical-mojito-cocktail-decorated-with-fresh-fruit-her-summer-vacation_158538-8086.jpg?_wi=1",
          imageAlt: "exquisite pair of diamond earrings",
        },
      ]}
      buttons={[
        {
          text: "Shop Collections",
          href: "#products",
        },
        {
          text: "Our Story",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/high-fashion-look-glamor-closeup-portrait-beautiful-sexy-stylish-brunette-caucasian-young-woman-model-with-bright-makeup_158538-2790.jpg?_wi=2"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/elegant-beautiful-blonde-woman-white-stylish-blouse-pearl-jewelry-smiles-widely-looks-away-sits-by-little-table-street-cafe_197531-23208.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blueeyed-curly-blonde-woman-black-silk-blouse-touches-hair-looks-into-camera-pretty-lady-p_197531-33670.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-smiling-female-trendy-summer-white-dress-sexy-carefree-woman-positive-model-having-fun-cheerful-happy-isolated-dark_158538-25784.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-young-woman-wearing-coat_171337-17061.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/elegant-beautiful-blonde-woman-white-stylish-blouse-pearl-jewelry-smiles-widely-looks-away-sits-by-little-table-street-cafe_197531-23208.jpg",
          alt: "Customer 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Ethically Sourced",
        },
        {
          type: "text",
          text: "Artisan Crafted",
        },
        {
          type: "text",
          text: "Timeless Design",
        },
        {
          type: "text",
          text: "Premium Quality",
        },
        {
          type: "text",
          text: "Conflict Free",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Heritage"
      title="Crafted with Passion"
      description="At Spark Bar Jewelry, we believe that jewelry is more than an accessory—it's an extension of your legacy. Our pieces are handcrafted by master artisans using ethically sourced materials."
      subdescription="Every sparkle tells a story of commitment, precision, and love."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/hands-craftswoman-using-pliers_107420-65193.jpg?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          tag: "Ethics",
          title: "Ethically Sourced",
          subtitle: "Conscious Luxury",
          description: "We ensure every gemstone and gold ounce is responsibly mined and ethically sourced.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-female-wearing-beautiful-silver-necklace-with-pendant_181624-15490.jpg?_wi=2",
        },
        {
          id: 2,
          tag: "Quality",
          title: "Master Craftsmanship",
          subtitle: "Artisan Made",
          description: "Hand-finished pieces that adhere to the highest standards of luxury jewelry making.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-kissing-her-girlfriend-s-hand_23-2147891263.jpg?_wi=2",
        },
        {
          id: 3,
          tag: "Design",
          title: "Timeless Style",
          subtitle: "Everlasting Design",
          description: "Minimalist aesthetics that never go out of style, perfect for everyday luxury.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-enjoying-tropical-mojito-cocktail-decorated-with-fresh-fruit-her-summer-vacation_158538-8086.jpg?_wi=2",
        },
      ]}
      title="The Spark Bar Promise"
      description="Experience superior quality designed for those who appreciate the finer details in life."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Radiant Solitaire Ring",
          price: "$1,250",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-female-wearing-beautiful-silver-necklace-with-pendant_181624-15490.jpg?_wi=3",
        },
        {
          id: "p2",
          name: "Celestial Gold Bracelet",
          price: "$890",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-kissing-her-girlfriend-s-hand_23-2147891263.jpg?_wi=3",
        },
        {
          id: "p3",
          name: "Minimalist Drop Earrings",
          price: "$650",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-enjoying-tropical-mojito-cocktail-decorated-with-fresh-fruit-her-summer-vacation_158538-8086.jpg?_wi=3",
        },
      ]}
      title="Curated Collections"
      description="Explore our latest arrivals, designed to add that essential sparkle to your everyday."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "Collector",
          company: "Fine Arts",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-beautiful-blonde-woman-white-stylish-blouse-pearl-jewelry-smiles-widely-looks-away-sits-by-little-table-street-cafe_197531-23208.jpg?_wi=1",
        },
        {
          id: "2",
          name: "James Chen",
          role: "Gift Shopper",
          company: "Tech Ventures",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blueeyed-curly-blonde-woman-black-silk-blouse-touches-hair-looks-into-camera-pretty-lady-p_197531-33670.jpg",
        },
        {
          id: "3",
          name: "Chloe Dupont",
          role: "Stylist",
          company: "Vogue Trends",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-smiling-female-trendy-summer-white-dress-sexy-carefree-woman-positive-model-having-fun-cheerful-happy-isolated-dark_158538-25784.jpg",
        },
        {
          id: "4",
          name: "Michael Reed",
          role: "Investor",
          company: "Blue Sky Capital",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-young-woman-wearing-coat_171337-17061.jpg",
        },
        {
          id: "5",
          name: "Anna Karen",
          role: "Editor",
          company: "Design Daily",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-beautiful-blonde-woman-white-stylish-blouse-pearl-jewelry-smiles-widely-looks-away-sits-by-little-table-street-cafe_197531-23208.jpg?_wi=2",
        },
      ]}
      title="Loved by Our Community"
      description="Stories from our valued clients across the globe."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Shop All",
              href: "#products",
            },
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Shipping Info",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Facebook",
              href: "https://facebook.com",
            },
            {
              label: "Newsletter",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Spark Bar Jewelry"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
