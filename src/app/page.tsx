"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import TextAbout from "@/components/sections/about/TextAbout";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="mediumSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Eyeni Optics"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" },
          ]}
          button={{
            text: "Call Now",            href: "tel:+919791281429"}}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Your Trusted Optical Store in Trichy"
          description="Premium frames, quality lenses, and fast spectacle delivery. Trusted by local customers since our opening."
          tag="Local Optical Experts"
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          buttons={[
            {
              text: "Call Now: +91 97912 81429",              href: "tel:+919791281429"},
            {
              text: "Get Directions",              href: "https://maps.google.com/?q=Eyeni+Optics+Melapudur+Tiruchirappalli"},
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/desk-office-with-objects_23-2147982297.jpg",              imageAlt: "Premium eyeglasses frames"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/woman-with-mask-store-trying-glasses_23-2148920024.jpg?_wi=1",              imageAlt: "Variety of eyeglass frames"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/female-scientist-with-hijab-working-lab_23-2148492100.jpg?_wi=1",              imageAlt: "Quality optical lenses"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-teacher-with-glasses_23-2148665897.jpg?_wi=1",              imageAlt: "Budget-friendly spectacles"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/man-wearing-red-bow-tie-looking-glasses_1298-416.jpg?_wi=1",              imageAlt: "Fast delivery service"},
          ]}
          ariaLabel="Eyeni Optics hero section with carousel of eyeglasses and services"
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardTen
          title="Trusted by Local Customers"
          description="See why our customers love Eyeni Optics. Real reviews from real people in Tiruchirappalli."
          tag="Customer Reviews"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              title: "Perfect Place to Buy Glasses",              quote: "Perfect place to buy glasses at the right price! The staff was friendly and helped me find exactly what I needed. Will definitely come back.",              name: "Priya Sharma",              role: "Student",              imageSrc: "http://img.b2bpic.net/free-photo/career-opportunities-women-education-concept-close-up-portrait-stylish-smiling-woman-looking-camera-with-pleased-confident-look-cross-hands-chest-lean-office-wall_197531-22169.jpg",              imageAlt: "Priya Sharma customer photo"},
            {
              id: "2",              title: "My Go-to Place for Specs",              quote: "My go-to place for specs. Delivered within four hours! The quality is excellent and the prices are very reasonable. Highly recommended.",              name: "Rajesh Kumar",              role: "Office Worker",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-young-man-sitting-sofa-looking-camera-home_23-2148098178.jpg",              imageAlt: "Rajesh Kumar customer photo"},
            {
              id: "3",              title: "Excellent Service and Quality",              quote: "I've been coming here for years. The range of frames is impressive and the optical work is top-notch. Their location opposite Joseph Eye Hospital is super convenient.",              name: "Lakshmi Iyer",              role: "Retired Professional",              imageSrc: "http://img.b2bpic.net/free-photo/positive-senior-lady-sunglasses-speaking-cellphone_1262-18578.jpg",              imageAlt: "Lakshmi Iyer customer photo"},
            {
              id: "4",              title: "Great Frames, Great Prices",              quote: "Found amazing branded frames at prices I could afford. The team took time to explain the lens options and make sure I got the best fit. Outstanding service!",              name: "Anjali Mehta",              role: "Professional",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-natural-hipster-pretty-woman-with-curly-hairstyle-pink-shirt-posing-wearing-glasses-isolated-white-studio-background-funny-face-winking_285396-2914.jpg",              imageAlt: "Anjali Mehta customer photo"},
          ]}
          ariaLabel="Customer testimonials and reviews for Eyeni Optics"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardMedia
          title="Our Services"
          description="Everything you need for perfect vision and style"
          tag="What We Offer"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: "frames",              title: "Eyeglass Frames",              description: "Modern stylish frames for all budgets. Wide range of branded and budget-friendly options to match your style and prescription needs.",              tag: "Frames",              imageSrc: "http://img.b2bpic.net/free-photo/woman-with-mask-store-trying-glasses_23-2148920024.jpg?_wi=2",              imageAlt: "Variety of eyeglass frames"},
            {
              id: "lenses",              title: "Prescription Lenses",              description: "High quality lenses with clear vision. Latest technology including anti-glare, UV protection, and specialized lens types.",              tag: "Lenses",              imageSrc: "http://img.b2bpic.net/free-photo/female-scientist-with-hijab-working-lab_23-2148492100.jpg?_wi=2",              imageAlt: "Quality optical lenses"},
            {
              id: "budget",              title: "Budget Spectacles",              description: "Affordable options for everyone. Get quality eyeglasses without breaking the bank. Perfect for families and students.",              tag: "Affordable",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-teacher-with-glasses_23-2148665897.jpg?_wi=2",              imageAlt: "Budget-friendly spectacles option"},
            {
              id: "delivery",              title: "Quick Delivery",              description: "Get your glasses ready fast. Many prescriptions ready within 4 hours. Emergency spectacle services available.",              tag: "Fast Service",              imageSrc: "http://img.b2bpic.net/free-photo/man-wearing-red-bow-tie-looking-glasses_1298-416.jpg?_wi=2",              imageAlt: "Fast delivery optical service"},
          ]}
          ariaLabel="Eyeni Optics services and offerings"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="Why Choose Eyeni Optics"
          title="Wide range of branded frames • Budget friendly options • Fast delivery • Trusted by local customers • Experienced staff • Located opposite Joseph Eye Hospital"
          useInvertedBackground={false}
          buttons={[
            {
              text: "Visit Us Today",              href: "tel:+919791281429"},
            {
              text: "Get Directions",              href: "https://maps.google.com/?q=Eyeni+Optics+Melapudur+Tiruchirappalli"},
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Why choose Eyeni Optics section"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to get your perfect glasses? Contact Eyeni Optics today and experience the difference. We're here to help with all your optical needs."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            {
              text: "Call Now: +91 97912 81429",              href: "tel:+919791281429"},
            {
              text: "WhatsApp Us",              href: "https://wa.me/919791281429"},
          ]}
          ariaLabel="Contact Eyeni Optics call-to-action section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Eyeni Optics"
          leftLink={{
            text: "Privacy Policy",            href: "#"}}
          rightLink={{
            text: "Contact",            href: "tel:+919791281429"}}
          ariaLabel="Eyeni Optics footer"
        />
      </div>
    </ThemeProvider>
  );
}
