/**
 * PEARLSMILE DENTAL CLINIC — Central Configuration
 * ─────────────────────────────────────────────────
 * Edit this file only. No HTML or JavaScript changes required.
 *
 * HOW TO USE:
 * 1. Find the section you want to edit (use the headings below).
 * 2. Change the text, images, or links.
 * 3. For the contact form, paste your Web3Forms Access Key in FORM SETTINGS.
 * 4. Form ON/OFF: FORM SETTINGS → enabled: true (dikhega) | false (hide)
 * 5. Save this file and refresh your browser.
 *
 * When updating seo.canonicalUrl, also update robots.txt and sitemap.xml.
 */
const SITE_CONFIG = {

  // ====================================
  // SITE SETTINGS
  // ====================================
  site: {
    name: "PearlSmile Dental",
    location: "Connaught Place, New Delhi",
    tagline: "Modern dentistry for confident, healthy smiles.",
    logo: {
      type: "text", // "text" or "image"
      text: "PearlSmile",
      image: "", // Image URL — only used when type is "image"
      imageAlt: "PearlSmile Dental Clinic Logo",
    },
  },

  // ====================================
  // NAVIGATION SETTINGS
  // ====================================
  navbar: {
    cta: {
      label: "Book Appointment",
      href: "#contact",
    },
    links: [
      { label: "Treatments", href: "#services" },
      { label: "Why Us", href: "#why" },
      { label: "Smile Gallery", href: "#gallery" },
      { label: "Reviews", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },

  // ====================================
  // SEO SETTINGS
  // ====================================
  seo: {
    title: "PearlSmile Dental Clinic | Premium Dentistry in New Delhi",
    description:
      "PearlSmile Dental Clinic offers premium teeth cleaning, whitening, implants, root canal treatment, and braces in New Delhi. Modern equipment, experienced dentists, and comfortable care.",
    keywords:
      "dental clinic, dentist New Delhi, teeth whitening, dental implants, root canal, braces, teeth cleaning, premium dental care",
    canonicalUrl: "https://example.com/",
    ogImage: "https://images.pexels.com/photos/6627536/pexels-photo-6627536.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
    twitterHandle: "@pearlsmiledental",
    locale: "en_IN",
    sitemapUrl: "https://example.com/sitemap.xml",
    robots: {
      allowAll: true,
      disallow: [],
    },
  },

  // ====================================
  // THEME SETTINGS
  // ====================================
  theme: {
    mode: "light", // "dark" or "light"
    colors: {
      background: "#ffffff",
      backgroundSecondary: "#f0f9ff",
      backgroundElevated: "#ffffff",
      surface: "#ffffff",
      surfaceHover: "#e0f2fe",
      border: "rgba(14, 165, 233, 0.12)",
      borderStrong: "rgba(14, 165, 233, 0.22)",
      textPrimary: "#0c4a6e",
      textSecondary: "rgba(12, 74, 110, 0.72)",
      textMuted: "rgba(12, 74, 110, 0.48)",
      accent: "#0ea5e9",
      accentLight: "#38bdf8",
      accentDark: "#0284c7",
      accentGlow: "rgba(14, 165, 233, 0.28)",
      success: "#10b981",
      overlay: "rgba(255, 255, 255, 0.88)",
      heroOverlay: "linear-gradient(135deg, rgba(255,255,255,0.60) 0%, rgba(240,249,255,0.55) 50%, rgba(224,242,254,0.60) 100%)",
    },
    fonts: {
      display: "'Plus Jakarta Sans', system-ui, sans-serif",
      body: "'Inter', system-ui, sans-serif",
      googleFontsUrl:
        "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,500&display=swap",
    },
    borderRadius: {
      sm: "10px",
      md: "16px",
      lg: "24px",
      xl: "32px",
      full: "9999px",
    },
    animation: {
      duration: "0.7s",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
  },

  // ====================================
  // HERO SECTION
  // ====================================
  hero: {
    eyebrow: "Premium Dental Care",
    title: "Your Brightest Smile",
    titleAccent: "Starts Here",
    subtitle:
      "Experience modern dentistry in a calm, premium clinic. From routine cleanings to complete smile makeovers our expert team delivers gentle, precise care you can trust.",
    buttons: [
      { label: "Book Appointment", href: "#contact", style: "primary" },
      { label: "View Treatments", href: "#services", style: "secondary" },
    ],
    images: {
      desktop: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781338790/4760040f-4a08-44ac-ad30-ea5ac83b386e_laq55v.png",
        alt: "Modern premium dental clinic interior with treatment chair",
      },
      mobile: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781338853/9e935be4-c3c6-4241-a649-cde21a33fe8f_pedetx.png",
        alt: "Professional dentist providing patient care in clinic",
      },
    },
    scrollIndicator: true,
  },

  // ====================================
  // SERVICES SECTION — Dental Treatments
  // ====================================
  services: {
    eyebrow: "Our Treatments",
    title: "Complete Dental Care",
    subtitle:
      "Advanced treatments tailored to your smile — delivered with precision, comfort, and lasting results.",
    items: [
      {
        icon: "◎",
        title: "Teeth Cleaning",
        description:
          "Professional scaling and polishing to remove plaque, freshen breath, and protect your gums for long-term oral health.",
        image: {
          url: "https://images.pexels.com/photos/3845626/pexels-photo-3845626.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
          alt: "Dental hygienist performing professional teeth cleaning",
        },
      },
      {
        icon: "✦",
        title: "Teeth Whitening",
        description:
          "Safe, clinic-grade whitening that lifts stains and restores a naturally brighter, more confident smile.",
        image: {
          url: "https://images.unsplash.com/photo-1663182234283-28941e7612da?q=80&w=1093&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          alt: "Patient receiving professional teeth whitening treatment",
        },
      },
      {
        icon: "◆",
        title: "Root Canal Treatment",
        description:
          "Pain-free root canal therapy using modern techniques to save infected teeth and relieve discomfort quickly.",
        image: {
          url: "https://images.pexels.com/photos/3845811/pexels-photo-3845811.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
          alt: "Advanced dental equipment for root canal treatment",
        },
      },
      {
        icon: "▲",
        title: "Dental Implants",
        description:
          "Permanent, natural-looking tooth replacement with premium implant systems for strength, function, and aesthetics.",
        image: {
          url: "https://images.unsplash.com/photo-1663755489920-5e09f66d011a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          alt: "Dental implant consultation and treatment planning",
        },
      },
      {
        icon: "◇",
        title: "Braces & Aligners",
        description:
          "Custom orthodontic solutions — from clear aligners to modern braces — for a beautifully aligned smile at any age.",
        image: {
          url: "https://images.unsplash.com/photo-1720685193964-4529228a33c1?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          alt: "Orthodontic braces and aligner treatment for teeth straightening",
        },
      },
    ],
  },

  // ====================================
  // WHY CHOOSE US SECTION
  // ====================================
  whyChooseUs: {
    eyebrow: "Why PearlSmile",
    title: "Why Choose Our Clinic",
    subtitle: "Premium dentistry built on trust, technology, and truly comfortable patient care.",
    reasons: [
      {
        number: "01",
        title: "Modern Equipment",
        description:
          "Digital X-rays, advanced sterilization, and precision instruments ensure accurate diagnosis and safer, faster treatments.",
      },
      {
        number: "02",
        title: "Experienced Dentists",
        description:
          "Our skilled specialists bring years of clinical expertise — delivering confident care with a gentle, patient-first approach.",
      },
      {
        number: "03",
        title: "Comfortable Treatment",
        description:
          "Relax in a calm, premium environment with pain-managed procedures and thoughtful care at every step of your visit.",
      },
    ],
    image: {
      url: "https://images.pexels.com/photos/3845625/pexels-photo-3845625.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",
      alt: "Experienced dentist examining a patient in a modern clinic",
    },
  },

  // ====================================
  // GALLERY SECTION — Smile Gallery
  // ====================================
  gallery: {
    eyebrow: "Smile Gallery",
    title: "Our Clinic & Transformations",
    subtitle: "Explore our modern treatment rooms, advanced equipment, and the beautiful smiles we help create every day.",
    initialVisibleCount: 6,
    initialVisibleCountDesktop: 5,
    viewMoreLabel: "View More Smiles",
    viewLessLabel: "View Less",
    items: [
      {
        url: "https://images.unsplash.com/photo-1553267570-9becda98edf8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Modern dental clinic treatment room",
        caption: "Premium Treatment Suite",
      },
      {
        url: "https://images.pexels.com/photos/3845625/pexels-photo-3845625.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop",
        alt: "Dentist providing professional dental care",
        caption: "Expert Dental Care",
      },
      {
        url: "https://images.pexels.com/photos/3845811/pexels-photo-3845811.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        alt: "Advanced dental equipment and instruments",
        caption: "Modern Equipment",
      },
      {
        url: "https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Teeth whitening smile transformation",
        caption: "Whitening Results",
      },
      {
        url: "https://images.pexels.com/photos/3845624/pexels-photo-3845624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        alt: "Dental examination in treatment room",
        caption: "Comfortable Consultations",
      },
      {
        url: "https://images.pexels.com/photos/6627544/pexels-photo-6627544.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop",
        alt: "Happy patient with bright healthy smile",
        caption: "Confident Smiles",
      },
      {
        url: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Patient receiving dental treatment in clinic chair",
        caption: "Patient-Centered Care",
      },
      {
        url: "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        alt: "Dental checkup and oral examination",
        caption: "Comprehensive Checkups",
      },
      {
        url: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Dental implant and restorative dentistry",
        caption: "Restorative Dentistry",
      },
      {
        url: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Orthodontic braces treatment",
        caption: "Orthodontic Care",
      },
      {
        url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&h=600",
        alt: "Professional dental instruments and tools",
        caption: "Precision Instruments",
      },
      {
        url: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&h=600",
        alt: "Healthy teeth and oral hygiene care",
        caption: "Healthy Smiles Daily",
      },
    ],
  },

  // ====================================
  // TESTIMONIALS SECTION
  // ====================================
  testimonials: {
    eyebrow: "Patient Stories",
    title: "What Our Patients Say",
    items: [
      {
        quote:
          "The clinic feels so premium and clean. My teeth whitening results were incredible — I finally love smiling in photos again!",
        author: "Priya Sharma",
        role: "Teeth Whitening Patient",
        avatar: {
          url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
          alt: "Priya Sharma",
        },
        rating: 5,
      },
      {
        quote:
          "I was nervous about my root canal, but the team explained everything and made it completely painless. Truly professional care.",
        author: "Rahul Mehta",
        role: "Root Canal Patient",
        avatar: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
          alt: "Rahul Mehta",
        },
        rating: 5,
      },
      {
        quote:
          "Got my dental implants here and couldn't be happier. Natural-looking results, friendly staff, and a smooth experience from start to finish.",
        author: "Ananya Kapoor",
        role: "Dental Implant Patient",
        avatar: {
          url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
          alt: "Ananya Kapoor",
        },
        rating: 5,
      },
    ],
  },

  // ====================================
  // FAQ SECTION
  // ====================================
  faq: {
    eyebrow: "Dental FAQ",
    title: "Frequently Asked Questions",
    subtitle: "Answers to common questions about our dental treatments and clinic visits.",
    items: [
      {
        question: "How often should I get a dental cleaning?",
        answer:
          "Most patients benefit from a professional cleaning every six months. If you have gum concerns or heavy plaque buildup, our dentist may recommend visits every three to four months.",
      },
      {
        question: "Is teeth whitening safe for sensitive teeth?",
        answer:
          "Yes — when performed professionally. We assess your enamel and gum health first, then use controlled whitening systems designed to minimize sensitivity while delivering visible results.",
      },
      {
        question: "How long does a root canal treatment take?",
        answer:
          "Most root canal procedures are completed in one to two visits, depending on the tooth involved. We use modern techniques to make the process efficient, comfortable, and pain-managed.",
      },
      {
        question: "Am I a good candidate for dental implants?",
        answer:
          "If you have a missing tooth and healthy gums with adequate bone support, implants may be ideal. We perform a full evaluation including digital imaging before creating your personalized treatment plan.",
      },
      {
        question: "Do you offer braces for adults?",
        answer:
          "Absolutely. We provide both traditional braces and clear aligners for teens and adults. During your consultation, we'll recommend the best option for your lifestyle and smile goals.",
      },
    ],
  },

  // ====================================
  // CONTACT SECTION
  // ====================================
  contact: {
    eyebrow: "Book a Visit",
    title: "Schedule Your Appointment",
    subtitle:
      "Ready for a healthier, brighter smile? Reach out today — our team is here to help you every step of the way.",
    info: {
      address: "Block A, Connaught Place, New Delhi, Delhi 110001, India",
      phone: "+91 98765 43210",
      email: "hello@pearlsmiledental.com",
      hours: "Mon – Sat: 9:00 AM – 8:00 PM · Sun: 10:00 AM – 2:00 PM",
    },
    whatsapp: {
      enabled: true,
      phone: "919876543210",
      defaultMessage: "Hello! I would like to book an appointment at PearlSmile Dental Clinic.",
      label: "Chat on WhatsApp",
      subtitle: "Quick replies · Same-day booking",
      buttonText: "Message on WhatsApp",
    },
    map: {
      type: "embed",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.930489742!2d77.216721315082!3d28.631513982421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd1b5e3a3b0d%3A0x7414e527a2b8d3e!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1717948800000!5m2!1sen!2sin",
      title: "PearlSmile Dental Clinic, Connaught Place, New Delhi",
      openInMapsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Connaught+Place+New+Delhi+Delhi+110001",
      directionsLabel: "Get Directions",
    },
  },

  // ====================================
  // CONTACT FORM SECTION
  // ====================================
  // Form dikhana ya hatana — neeche FORM SETTINGS mein "enabled" dekho:
  //   enabled: true  → Form website par dikhega
  //   enabled: false → Form website par nahi dikhega (abhi OFF hai)
  contactFormSection: {
    title: "Request an Appointment",
    description:
      "Fill in your details and we'll confirm your visit shortly. For urgent dental concerns, please call us directly.",
    buttonText: "Send Request",
    sendingText: "Sending...",
    successMessage: "Thank you! Your appointment request has been received. We'll contact you shortly to confirm.",
    errorMessage: "Something went wrong. Please try again or call us directly.",
    missingKeyMessage:
      "Form is not configured yet. Please add your Web3Forms Access Key in FORM SETTINGS below.",
    fields: {
      name: {
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true,
      },
      email: {
        label: "Email Address",
        placeholder: "Enter your email address",
        required: true,
      },
      phone: {
        label: "Phone Number",
        placeholder: "Enter your phone number",
        required: true,
      },
      message: {
        label: "Treatment or Message",
        placeholder: "Which treatment are you interested in?",
        required: true,
      },
    },
  },

  // ====================================
  // FORM SETTINGS — ON / OFF
  // ====================================
  // Contact form website par dikhana hai ya nahi:
  //
  //   enabled: true  → Form ON  (contact section mein form dikhega)
  //   enabled: false → Form OFF (form hide — sirf phone, email, WhatsApp, map dikhega)
  //
  // Web3Forms ke liye accessKey bhi yahi par paste karo jab form ON ho.
  contactForm: {
    enabled: false,
    provider: "web3forms",
    accessKey: "",
    emailSubject: "New Appointment Request — PearlSmile Dental",
    replyToField: "email",
  },

  // ====================================
  // SOCIAL LINKS
  // ====================================
  social: [
    { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
    { platform: "facebook", url: "https://facebook.com", label: "Facebook" },
    { platform: "twitter", url: "https://twitter.com", label: "Twitter" },
    { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
  ],

  // ====================================
  // FOOTER SECTION
  // ====================================
  footer: {
    description:
      "PearlSmile Dental Clinic delivers premium, patient-focused dentistry — combining modern technology with compassionate care for every smile.",
    copyright: "© 2026 PearlSmile Dental Clinic. All rights reserved.",
    links: [
      { label: "Privacy Policy", popup: "privacy" },
      { label: "Terms of Service", popup: "terms" },
    ],
  },

  // ====================================
  // PRIVACY POLICY POPUP
  // ====================================
  privacyPolicy: {
    enabled: true,
    title: "Privacy Policy",
    lastUpdated: "Last updated: June 2026",
    closeLabel: "Close",
    intro:
      "PearlSmile Dental Clinic respects your privacy. This policy explains how we collect, use, and protect your personal information when you visit our website or submit an appointment request.",
    sections: [
      {
        heading: "Information We Collect",
        text: "We may collect information you provide through our contact form, including your name, email address, phone number, and treatment-related messages.",
      },
      {
        heading: "How We Use Your Information",
        text: "Your information is used solely to respond to appointment requests, schedule consultations, and communicate about your dental care inquiries.",
      },
      {
        heading: "Cookies & Analytics",
        text: "This website may use cookies to improve user experience and analyze traffic. You can disable cookies through your browser settings at any time.",
      },
      {
        heading: "Third-Party Services",
        text: "We use trusted third-party services such as Web3Forms for contact submissions and Google Maps for location display. These services maintain their own privacy policies.",
      },
      {
        heading: "Data Security",
        text: "We take reasonable steps to protect your information. However, no method of transmission over the internet is completely secure.",
      },
      {
        heading: "Contact Us",
        text: "For questions about this Privacy Policy, please reach out through the contact section on this website.",
      },
    ],
  },

  // ====================================
  // TERMS OF SERVICE POPUP
  // ====================================
  termsOfService: {
    enabled: true,
    title: "Terms of Service",
    lastUpdated: "Last updated: June 2026",
    closeLabel: "Close",
    intro:
      "By accessing and using the PearlSmile Dental Clinic website, you agree to the following terms and conditions. Please read them carefully.",
    sections: [
      {
        heading: "Acceptance of Terms",
        text: "By visiting this website or submitting a contact form, you agree to be bound by these Terms of Service and all applicable laws and regulations.",
      },
      {
        heading: "Use of Website",
        text: "You may use this website for lawful purposes only. You agree not to misuse the site, attempt unauthorized access, or interfere with its normal operation.",
      },
      {
        heading: "Medical Information",
        text: "Content on this website is for general information only and does not replace professional dental advice, diagnosis, or treatment. Always consult our dentists for personalized care.",
      },
      {
        heading: "Intellectual Property",
        text: "All text, images, logos, and design elements on this website are the property of PearlSmile Dental Clinic unless otherwise stated.",
      },
      {
        heading: "Limitation of Liability",
        text: "We are not liable for any direct or indirect damages arising from your use of this website. Use of the site is at your own risk.",
      },
      {
        heading: "Changes to Terms",
        text: "We may update these Terms of Service at any time. Continued use of the website after changes constitutes acceptance of the updated terms.",
      },
      {
        heading: "Contact Us",
        text: "For questions about these Terms of Service, please contact us through the contact section on this website.",
      },
    ],
  },

};
