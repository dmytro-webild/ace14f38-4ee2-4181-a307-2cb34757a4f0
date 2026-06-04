"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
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
          name: "Начало",          id: "#hero"},
        {
          name: "Бонус Книга",          id: "#bonus"},
        {
          name: "Експертиза",          id: "#expertise"},
        {
          name: "Доказателства",          id: "#social-proof"},
        {
          name: "Отзиви",          id: "#testimonials"},
        {
          name: "Планове",          id: "#pricing"},
      ]}
      button={{
        text: "ВЗЕМИ МОМЕНТАЛЕН ДОСТЪП ДО TELEGRAM",        href: "https://t.me/betmaster_official"}}
      brandName="BETMASTER"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain"}}
      title="BETMASTER: Легендите на Балканите в Спортните Анализи"
      description="56 Експерти • Топ 3 Типстъри в Европа • Над 15,000 доволни клиенти. Спри да залагаш на чиста емоция, започни да печелиш с математическа стратегия."
      buttons={[
        {
          text: "ВЗЕМИ МОМЕНТАЛЕН ДОСТЪП ДО TELEGRAM",          href: "https://t.me/betmaster_official"},
      ]}
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EYPibxvayVm6IPVHPlqPILdwXA/uploaded-1780575172590-f6xq8tjn.png?_wi=1",          imageAlt: "BETMASTER team working on analytics"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EYPibxvayVm6IPVHPlqPILdwXA/uploaded-1780575172590-f6xq8tjn.png?_wi=2",          imageAlt: "BETMASTER team working on analytics"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EYPibxvayVm6IPVHPlqPILdwXA/uploaded-1780575172590-f6xq8tjn.png?_wi=3",          imageAlt: "BETMASTER team working on analytics"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EYPibxvayVm6IPVHPlqPILdwXA/uploaded-1780575172590-f6xq8tjn.png?_wi=4",          imageAlt: "BETMASTER team working on analytics"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EYPibxvayVm6IPVHPlqPILdwXA/uploaded-1780575172590-f6xq8tjn.png?_wi=5",          imageAlt: "BETMASTER team working on analytics"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EYPibxvayVm6IPVHPlqPILdwXA/uploaded-1780575172590-f6xq8tjn.png?_wi=6",          imageAlt: "BETMASTER team working on analytics"},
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
          "Залагане на база емоция",          "Случайни избори",          "Непроверени източници",          "Непостоянни печалби",          "Липса на стратегия",          "Висок рисков фактор"],
      }}
      positiveCard={{
        items: [
          "Анализи, базирани на данни",          "Експертен анализ",          "Проверени резултати",          "Постоянни печалби",          "Математически стратегии",          "Намален риск"],
      }}
      title="Отключете печеливш потенциал с нашите елитни съвети"
      description="В BETMASTER комбинираме напреднали анализи на данни с ненадминатата интуиция на опитни експерти, за да ви дадем неоспоримо предимство. Нашите стратегии са изградени на точност, а не на догадки."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",          value: "56+",          title: "Елитни експерти",          items: [
            "Години комбиниран опит",            "Анализатори и типстъри от най-високо ниво",            "Несравнимо разбиране на пазара"],
        },
        {
          id: "m2",          value: "Топ 3",          title: "Европейски типстъри",          items: [
            "Доказан опит в точността",            "Признати лидери в индустрията",            "Несравнима последователност на прогнозите"],
        },
        {
          id: "m3",          value: "15K+",          title: "Доволни клиенти",          items: [
            "Нарастваща общност от победители",            "Висока задръжка и лоялност",            "Постигане на финансова свобода"],
        },
      ]}
      title="Непоколебима производителност и доверие"
      description="Нашият ангажимент към съвършенство е отразен в осезаемите резултати и непоколебимото доверие на нашата елитна клиентела в цяла Европа. Тези числа говорят сами за себе си."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Група Елитни Залагащи",        "Професионален Спортен Синдикат",        "Европейски Анализи",        "Партньори за Печелившо Предимство",        "Глобална Типстърска Мрежа",        "Премиум Заложни Прозрения",        "Стратегически Игри АД",        "Предсказатели на Мачове ООД"]}
      title="Доверени от шампиони по целия континент"
      description="Нашата несравнима точност и постоянни резултати ни спечелиха доверието и лоялността както на сериозни залагащи, така и на професионалисти в индустрията. Присъединете се към лигата на победителите, които разчитат на данни, а не на късмет."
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
          id: "1",          title: "Ненадмината Точност!",          quote: "Прогнозите на BETMASTER са постоянно точни. Откакто се присъединих, печалбите ми скочиха. Наистина най-добрите в Европа!",          name: "Алекс Б.",          role: "Професионален Залагащ",          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-holding-mobile-phone_141793-23015.jpg",          imageAlt: "Happy client Alex B."},
        {
          id: "2",          title: "Променящи Живота Изплащания!",          quote: "Чатът на общността е пълен с огромни печалби всеки ден. Фиксираните мачове са чисто злато. BETMASTER надмина очакванията!",          name: "Иван Д.",          role: "Доволен Клиент",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-businesswoman-strict-clothes-black-jacket-holding-her-phone-white-sign-white-surface_140725-64236.jpg",          imageAlt: "Telegram chat screenshot of winning results"},
        {
          id: "3",          title: "Емоционален Контрол, Реални Печалби!",          quote: "Тяхната книга със стратегии напълно промени подхода ми. Край на емоционалните залози, само чист успех, базиран на данни. Увереността ми е на върха!",          name: "Елена П.",          role: "Стратегически Инвеститор",          imageSrc: "http://img.b2bpic.net/free-photo/young-redhead-man-feeling-like-champion-raising-hands-up-fist-pump-gesture-shouting-yes-with_1258-173293.jpg",          imageAlt: "Client celebrating a big win"},
        {
          id: "4",          title: "Прозрачни и Доверени!",          quote: "Изплащанията са проверими и незабавни. Без скрити такси, само ясни, постоянни печалби. BETMASTER задава стандарта за почтеност.",          name: "Георги С.",          role: "Финансов Аналитик",          imageSrc: "http://img.b2bpic.net/free-photo/still-life-office-worker-s-personal-items_23-2149371255.jpg",          imageAlt: "Digital bank statement showing a large payout"},
        {
          id: "5",          title: "Елитно Насочване за Сериозни Залагащи!",          quote: "Дълбочината на анализа и експертните насоки тук са несравними. Това не е просто залагане; това е научен подход към печеленето.",          name: "Д-р Виктор К.",          role: "Специалист по Данни",          imageSrc: "http://img.b2bpic.net/free-photo/bearded-senior-male-browsing-tablet_23-2148673419.jpg",          imageAlt: "Man reviewing betting analytics on a tablet"},
      ]}
      title="Какво казват нашите печеливши клиенти"
      description="Чуйте директно от нашата общност – реални хора, реални резултати. Ние не просто правим прогнози; ние изграждаме семейство от победители."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Изберете своя път към върховни печалби"
      description="Открийте нашите ексклузивни VIP планове, създадени да увеличат вашите печалби с несравнима точност и експертни прозрения. Присъединете се към елита на печелившите днес!"
      plans={[
        {
          id: "plan-1",          badge: "99€",          price: "",          subtitle: "Цяла седмица VIP",          features: [
            "Пълен VIP достъп за 7 дни",            "Ежедневни експертни прогнози",            "Стандартни стратегически прозрения",            "Приоритетна поддръжка"
          ],
          buttons: [
            { text: "Абонирай се за 99€", href: "https://t.me/betmaster_official" }
          ]
        },
        {
          id: "plan-2",          badge: "139€",          badgeIcon: Zap,
          price: "",          subtitle: "Цяла седмица VIP + ФИКС / ТОЧЕН (над 15 коефициент ⚡)",          features: [
            "Всички функции от план Старт",            "Ексклузивна прогноза за ФИКСИРАН/Точен Резултат",            "Възможности за високи коефициенти (15+ Коеф.)",            "Премиум анализи",            "Личен ментор"
          ],
          buttons: [
            { text: "Абонирай се за 139€", href: "https://t.me/betmaster_official" }
          ]
        },
        {
          id: "plan-3",          badge: "199€",          price: "",          subtitle: "Цял месец VIP",          features: [
            "Всички функции от план Напредък",            "Пълен VIP достъп за 30 дни",            "Ежедневни експертни прогнози",            "Разширени стратегически прозрения",            "Достъп до всички VIP канали"
          ],
          buttons: [
            { text: "Абонирай се за 199€", href: "https://t.me/betmaster_official" }
          ]
        },
        {
          id: "plan-4",          badge: "249€",          badgeIcon: Star,
          price: "",          subtitle: "GOLD цял месец (Включва 3 Фикса + Книга за залагане)",          features: [
            "Всички функции от план Професионален",            "3 прогнози за ФИКСИРАН/Точен Резултат (15+ Коеф.)",            "БЕЗПЛАТНО: Е-книга със Стратегии за Залагане (ТОП 1 в Европа)",            "Приоритетен достъп до новини",            "24/7 VIP поддръжка"
          ],
          buttons: [
            { text: "Абонирай се за 249€", href: "https://t.me/betmaster_official" }
          ]
        }
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="BETMASTER"
      columns={[
        {
          title: "Пътеводител",          items: [
            {
              label: "Начало",              href: "#hero"},
            {
              label: "Бонус Книга",              href: "#bonus"},
            {
              label: "Експертиза",              href: "#expertise"},
            {
              label: "Отзиви",              href: "#testimonials"}
          ]
        },
        {
          title: "Услуги",          items: [
            {
              label: "VIP Абонаменти",              href: "#pricing"},
            {
              label: "Фикс Мачове",              href: "#pricing"},
            {
              label: "Стратегии",              href: "#bonus"}
          ]
        },
        {
          title: "Свържете се",          items: [
            {
              label: "Присъединете се към Telegram",              href: "https://t.me/betmaster_official"},
            {
              label: "Поддръжка",              href: "mailto:support@betmaster.com"}
          ]
        }
      ]}
      copyrightText="© 2024 BETMASTER. Всички права запазени."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}