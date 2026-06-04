"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Star, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="grid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Начало",
          id: "#hero",
        },
        {
          name: "Бонус Книга",
          id: "#bonus",
        },
        {
          name: "Експертиза",
          id: "#expertise",
        },
        {
          name: "Доказателства",
          id: "#social-proof",
        },
        {
          name: "Отзиви",
          id: "#testimonials",
        },
        {
          name: "Планове",
          id: "#pricing",
        },
      ]}
      button={{
        text: "GET INSTANT ACCESS TO TELEGRAM",
        href: "https://t.me/betmaster_official",
      }}
      brandName="BETMASTER"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="BETMASTER: The Legends of the Balkans in Sports Analytics"
      description="56 Experts • Top 3 Tipsters in Europe • Over 15,000 satisfied elite clients. Stop betting on pure emotion, start winning with data-driven strategy."
      buttons={[
        {
          text: "GET INSTANT ACCESS TO TELEGRAM",
          href: "https://t.me/betmaster_official",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/process-creating-stand-up-comedy_23-2151058853.jpg",
          imageAlt: "BETMASTER sports analytics dashboard",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-brain-interface_23-2152011753.jpg",
          imageAlt: "Hand interacting with holographic betting interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/basketball-trophy_187299-45875.jpg",
          imageAlt: "Multiple screens displaying live sports and betting lines",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-male-footballer-figure-with-wireframe-design_1048-11334.jpg",
          imageAlt: "Abstract data flow and AI for sports predictions",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-blonde-excited-girl-holding-trophy-with-red-lipstick-office-outfit_140725-161350.jpg",
          imageAlt: "Luxury study with BETMASTER platform and golden trophy",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-elegant-guys-looking-smartphone_23-2148299185.jpg",
          imageAlt: "BETMASTER mobile app showing a winning bet slip",
        },
      ]}
    />
  </div>

  <div id="bonus" data-section="bonus">
      <TextAbout
      useInvertedBackground={true}
      title="Специална Книга за Залагане – ТОП 1 в Европа"
    />
  </div>

  <div id="expertise" data-section="expertise">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Emotional Betting",
          "Random Picks",
          "Unverified Sources",
          "Inconsistent Wins",
          "Lack of Strategy",
          "High Risk Exposure",
        ],
      }}
      positiveCard={{
        items: [
          "Data-Driven Insights",
          "Expert Analysis",
          "Verified Results",
          "Consistent Profits",
          "Mathematical Strategies",
          "Reduced Risk",
        ],
      }}
      title="Unlock Your Winning Potential with Our Elite Advisory"
      description="At BETMASTER, we combine advanced data analytics with the unmatched intuition of seasoned experts to give you an undeniable edge. Our strategies are built on precision, not guesswork."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "56+",
          title: "Elite Experts",
          items: [
            "Years of combined experience",
            "Top-tier analysts & tipsters",
            "Unrivaled market understanding",
          ],
        },
        {
          id: "m2",
          value: "Top 3",
          title: "European Tipsters",
          items: [
            "Proven track record of accuracy",
            "Recognized industry leaders",
            "Unmatched prediction consistency",
          ],
        },
        {
          id: "m3",
          value: "15K+",
          title: "Satisfied Clients",
          items: [
            "Growing community of winners",
            "High retention & loyalty",
            "Achieving financial freedom",
          ],
        },
      ]}
      title="Unyielding Performance & Trust"
      description="Our commitment to excellence is reflected in the tangible results and the unwavering trust of our elite clientele across Europe. These numbers speak for themselves."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Elite Bettors Group",
        "Pro Sports Syndicate",
        "European Analytics",
        "Winning Edge Partners",
        "Global Tipster Network",
        "Premier Betting Insights",
        "Strategic Plays Inc.",
        "Match Predictors LTD",
      ]}
      title="Trusted by Champions Across the Continent"
      description="Our unparalleled accuracy and consistent results have earned us the trust and loyalty of serious bettors and industry professionals alike. Join the league of winners who rely on data, not luck."
      speed={40}
      showCard={true}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          title: "Unmatched Accuracy!",
          quote: "BETMASTER's predictions are consistently spot-on. I've seen my profits soar since joining. Truly the best in Europe!",
          name: "Alex B.",
          role: "Professional Bettor",
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-holding-mobile-phone_141793-23015.jpg",
          imageAlt: "Happy client Alex B.",
        },
        {
          id: "2",
          title: "Life-Changing Payouts!",
          quote: "The community chat is buzzing with massive wins every day. The fixed matches are pure gold. BETMASTER delivered beyond expectations!",
          name: "Ivan D.",
          role: "Satisfied Client",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-businesswoman-strict-clothes-black-jacket-holding-her-phone-white-sign-white-surface_140725-64236.jpg",
          imageAlt: "Telegram chat screenshot of winning results",
        },
        {
          id: "3",
          title: "Emotional Control, Real Wins!",
          quote: "Their strategy book changed my approach completely. No more emotional bets, just pure data-driven success. My confidence is through the roof!",
          name: "Elena P.",
          role: "Strategic Investor",
          imageSrc: "http://img.b2bpic.net/free-photo/young-redhead-man-feeling-like-champion-raising-hands-up-fist-pump-gesture-shouting-yes-with_1258-173293.jpg",
          imageAlt: "Client celebrating a big win",
        },
        {
          id: "4",
          title: "Transparent & Trustworthy!",
          quote: "The payouts are verifiable and instant. No hidden fees, just clear, consistent gains. BETMASTER sets the standard for integrity.",
          name: "Georgi S.",
          role: "Financial Analyst",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-office-worker-s-personal-items_23-2149371255.jpg",
          imageAlt: "Digital bank statement showing a large payout",
        },
        {
          id: "5",
          title: "Elite Guidance for Serious Bettors!",
          quote: "The depth of analysis and the expert guidance here are unparalleled. This is not just betting; it's a scientific approach to winning.",
          name: "Dr. Viktor K.",
          role: "Data Scientist",
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-senior-male-browsing-tablet_23-2148673419.jpg",
          imageAlt: "Man reviewing betting analytics on a tablet",
        },
      ]}
      title="КАКВО МИСЛЯТ НАШИТЕ БРАТЯ ЗА НАС"
      description="Hear directly from our community – real people, real results. We're not just about predictions; we're about building a winning family."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "plan-1",
          badge: "Base",
          price: "99€",
          subtitle: "Цяла седмица VIP",
          features: [
            "Full VIP Access for 7 Days",
            "Daily Expert Predictions",
            "Standard Strategy Insights",
          ],
        },
        {
          id: "plan-2",
          badge: "Premium",
          badgeIcon: Zap,
          price: "139€",
          subtitle: "Цяла седмица VIP + ФИКС / ТОЧЕН (над 15 коефициент ⚡)",
          features: [
            "All Base Features",
            "PLUS: Exclusive FIXED/Correct Score Prediction",
            "High-Odds Opportunities (15+ Coef)",
          ],
        },
        {
          id: "plan-3",
          badge: "Pro Month",
          price: "199€",
          subtitle: "Цял месец VIP",
          features: [
            "Full VIP Access for 30 Days",
            "Daily Expert Predictions",
            "Advanced Strategy Insights",
          ],
        },
        {
          id: "plan-4",
          badge: "BEST VALUE",
          badgeIcon: Star,
          price: "249€",
          subtitle: "GOLD цял месец",
          features: [
            "All Pro Month Features",
            "PLUS: 3 FIXED/Correct Score Predictions (15+ Coef)",
            "FREE: Betting Strategy E-Book (TOP 1 in Europe)",
          ],
        },
      ]}
      title="Choose Your Path to Consistent Wins"
      description="Select the plan that aligns with your ambition. Whether you're looking for weekly insights or comprehensive monthly access with exclusive high-odds predictions, BETMASTER has a tailored solution for you."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="BETMASTER"
      columns={[
        {
          title: "Пътеводител",
          items: [
            {
              label: "Начало",
              href: "#hero",
            },
            {
              label: "Бонус Книга",
              href: "#bonus",
            },
            {
              label: "Експертиза",
              href: "#expertise",
            },
            {
              label: "Отзиви",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Услуги",
          items: [
            {
              label: "VIP Абонаменти",
              href: "#pricing",
            },
            {
              label: "Фикс Мачове",
              href: "#pricing",
            },
            {
              label: "Стратегии",
              href: "#bonus",
            },
          ],
        },
        {
          title: "Свържете се",
          items: [
            {
              label: "Telegram",
              href: "https://t.me/betmaster_official",
            },
            {
              label: "Поддръжка",
              href: "mailto:support@betmaster.com",
            },
            {
              label: "Присъедини се",
              href: "https://t.me/betmaster_official",
            },
          ],
        },
      ]}
      copyrightText="© 2024 BETMASTER. Всички права запазени."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
