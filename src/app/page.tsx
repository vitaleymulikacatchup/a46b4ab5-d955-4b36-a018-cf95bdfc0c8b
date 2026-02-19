"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import MetricCardTen from '@/components/sections/metrics/MetricCardTen';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';

export default function SitePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="large"
      background="noiseDiagonalGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="flat"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[{ name: "About", id: "about" }, { name: "Fragrances", id: "fragrances" }, { name: "Testimonials", id: "testimonials" }, { name: "FAQ", id: "faq" }]}
          brandName="Zapah"
          button={{ text: "Shop Now", href: "#fragrances" }}
          className="py-4 px-6 md:px-10 lg:px-14"
          navItemClassName="text-lg font-medium"
          buttonClassName="px-6 py-3 text-lg"
          logoHref="#"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboard
          logoText="Zapah"
          description="Discover the art of fragrance with Zapah, where every scent tells a unique story. Handcrafted perfumes designed to evoke emotion and elevate your presence."
          buttons={[{ text: "Explore Collection", href: "#fragrances" }, { text: "Our Story", href: "#about" }]}
          background={{ variant: 'noiseDiagonalGradient' }}
          imageSrc="https://img.b2bpic.net/free-photo/ecofriendly-beauty-product_23-2150669104.jpg"
          imageAlt="Elegant perfume bottles in soft, golden light"
          mediaAnimation="blur-reveal"
          frameStyle="card"
          ariaLabel="Zapah Perfume Store Homepage"
          logoClassName="text-6xl md:text-8xl lg:text-9xl font-semibold text-foreground"
          descriptionClassName="text-lg md:text-xl text-foreground/80 max-w-lg mx-auto"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="The Essence of Zapah"
          description={[
            "At Zapah, we believe that fragrance is more than just a scent—it's an experience, a memory, and an expression of self. We meticulously blend the finest ingredients to create unique perfumes that resonate with your individuality.",            "Our journey began with a passion for the nuanced art of perfumery, drawing inspiration from ancient traditions and modern innovation. Each bottle is a testament to our commitment to quality and artistry."
          ]}
          buttons={[{ text: "Learn More", href: "#about" }]}
          useInvertedBackground={false}
          showBorder={true}
          className="py-20"
          containerClassName="max-w-mediumSmall mx-auto"
          titleClassName="text-5xl md:text-6xl lg:text-7xl"
          descriptionClassName="text-lg md:text-xl text-foreground/80"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          products={[
            { id: "1", name: "Amber Elixir", price: "$120", imageSrc: "https://img.b2bpic.net/free-photo/ecofriendly-beauty-product_23-2150669104.jpg", imageAlt: "Amber Elixir perfume bottle" },
            { id: "2", name: "Midnight Bloom", price: "$150", imageSrc: "https://img.b2bpic.net/free-photo/elegant-vegan-alcohol-arrangement_23-2149337695.jpg", imageAlt: "Midnight Bloom perfume bottle" },
            { id: "3", name: "Ocean Breeze", price: "$100", imageSrc: "https://img.b2bpic.net/free-photo/perfume-bottle-nature_23-2151890524.jpg", imageAlt: "Ocean Breeze perfume bottle" },
            { id: "4", name: "Velvet Oud", price: "$180", imageSrc: "https://img.b2bpic.net/free-photo/ecofriendly-beauty-product_23-2150669104.jpg", imageAlt: "Velvet Oud perfume bottle" }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          title="Our Signature Fragrances"
          description="Explore our exquisite collection of perfumes, crafted for every mood and occasion."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Collection"
          cardClassName="p-4 rounded-xl shadow-lg transition-transform duration-300 hover:scale-[1.02]"
          imageClassName="rounded-lg object-cover w-full h-auto"
          cardNameClassName="text-xl font-semibold mt-4"
          cardPriceClassName="text-lg text-gray-700"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTen
          metrics={[
            { id: "1", title: "Craftsmanship", subtitle: "Artisan blends", category: "Quality", value: "Handmade" },
            { id: "2", title: "Premium Ingredients", subtitle: "Sourced globally", category: "Purity", value: "Ethical" },
            { id: "3", title: "Unique Blends", subtitle: "Exclusive creations", category: "Innovation", value: "Limited Series" }
          ]}
          animationType="slide-up"
          title="Our Values"
          description="Discover the principles that guide our perfumery and commitment to excellence."
          textboxLayout="default"
          useInvertedBackground={false}
          cardClassName="p-6 shadow-md rounded-lg bg-card border border-accent"
          cardTitleClassName="text-2xl font-semibold"
          subtitleClassName="text-foreground/70"
          categoryClassName="font-medium text-primary-cta"
          valueClassName="text-primary-cta text-2xl font-bold"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            { id: "1", name: "Sarah Johnson", imageSrc: "https://img.b2bpic.net/free-photo/pretty-woman-pressing-ringbell_1187-3954.jpg", imageAlt: "Portrait of Sarah Johnson" },
            { id: "2", name: "Michael Chen", imageSrc: "https://img.b2bpic.net/free-photo/handsome-business-man-looking-camera-with-watch-his-hand_496169-1412.jpg", imageAlt: "Portrait of Michael Chen" },
            { id: "3", name: "Emily Rodriguez", imageSrc: "https://img.b2bpic.net/free-photo/close-view-sexual-bride-with-makeup-hairstyle-wearing-white-silk-gown-veil-spraying-perfume-her-neck-enjoying-smell-against-gray-background-bridal-morning_8353-12277.jpg", imageAlt: "Portrait of Emily Rodriguez" },
            { id: "4", name: "David Kim", imageSrc: "https://img.b2bpic.net/free-photo/happy-expression_1194-1786.jpg", imageAlt: "Portrait of David Kim" }
          ]}
          cardTitle="Loved by Fragrance Connoisseurs Worldwide."
          cardTag="Hear from our valued customers"
          cardAnimation="blur-reveal"
          useInvertedBackground={false}
          cardClassName="p-8 rounded-xl shadow-lg bg-card text-center"
          cardTitleClassName="text-3xl font-bold text-foreground mb-4"
          cardTagClassName="text-primary-cta font-medium"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          faqs={[
            { id: "1", title: "What is Zapah's return policy?", content: "We offer a 30-day return policy for unopened and unused fragrances. Please visit our 'Returns' page for detailed instructions." },
            { id: "2", title: "Do you offer international shipping?", content: "Yes, Zapah ships worldwide! Shipping costs and times vary by destination. Details are available at checkout." },
            { id: "3", title: "Are your perfumes cruelty-free?", content: "Absolutely. Zapah is committed to ethical practices, and all our perfumes are 100% cruelty-free and vegan." },
            { id: "4", title: "How long does a Zapah fragrance last?", content: "The longevity of our perfumes typically ranges from 6-8 hours, depending on the individual's skin chemistry and the specific fragrance notes." }
          ]}
          sideTitle="Frequently Asked Questions"
          sideDescription="Find answers to common questions about Zapah and our exquisite fragrances."
          faqsAnimation="slide-up"
          textPosition="left"
          useInvertedBackground={false}
          animationType="smooth"
          showCard={true}
          sideTitleClassName="text-4xl md:text-5xl lg:text-6xl font-semibold"
          sideDescriptionClassName="text-lg md:text-xl text-foreground/70"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to discover your signature scent? Contact us for personalized recommendations or any inquiries."
          animationType="reveal-blur"
          buttons={[{ text: "Get in Touch", href: "#contact" }]}
          background={{ variant: 'noiseDiagonalGradient' }}
          useInvertedBackground={false}
          contentClassName="text-center"
          textClassName="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight"
          buttonClassName="px-8 py-3 text-lg"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            { title: "Shop", items: [{ label: "All Fragrances", href: "#fragrances" }, { label: "New Arrivals", href: "#products" }, { label: "Best Sellers", href: "#products" }] },
            { title: "Company", items: [{ label: "About Us", href: "#about" }, { label: "Our Story", href: "#about" }, { label: "Contact", href: "#contact" }] },
            { title: "Support", items: [{ label: "FAQ", href: "#faq" }, { label: "Shipping", href: "#" }, { label: "Returns", href: "#" }] }
          ]}
          copyrightText="© 2024 Zapah. All rights reserved."
          ariaLabel="Footer Navigation"
          wrapperClassName="mt-10 md:mt-16 lg:mt-24"
          footerClassName="bg-background py-10"
        />
      </div>
    </ThemeProvider>
  );
}
