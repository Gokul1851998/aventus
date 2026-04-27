// src/config/appConfig.ts

export const appConfig = {
  themes: {
    light: {
      primaryColor: "#4f46e5", // Indigo 600
      secondaryColor: "#ec4899", // Pink 500
      backgroundColor: "#f8fafc", // Slate 50
      surfaceColor: "#ffffff",
      textColor: "#0f172a", // Slate 900
      textMuted: "#475569", // Slate 600
      borderColor: "#e2e8f0", // Slate 200
      fontFamily: "'Inter', sans-serif",
      borderRadius: "16px",
      spacing: "24px"
    },
    dark: {
      primaryColor: "#6366f1", // Indigo 500
      secondaryColor: "#f472b6", // Pink 400
      backgroundColor: "#0f172a", // Slate 900
      surfaceColor: "#1e293b", // Slate 800
      textColor: "#f8fafc", // Slate 50
      textMuted: "#94a3b8", // Slate 400
      borderColor: "#334155", // Slate 700
      fontFamily: "'Inter', sans-serif",
      borderRadius: "16px",
      spacing: "24px"
    }
  },
  defaultTheme: "light",

  navigation: [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Profile", path: "/profile" }
  ],

  pages: {
    home: {
      id: "home-page",
      sections: [
        { 
          type: "HERO_SECTION", 
          data: { 
            title: "Config-Driven Experiences", 
            subtitle: "Build dynamic, modular, and incredibly beautiful React applications powered entirely by JSON configuration.",
            primaryCta: "Get Started Now",
            secondaryCta: "Read the Docs"
          } 
        },
        { 
          type: "INFO_CARD", 
          data: { 
            title: "Why Config-Driven?",
            text: "By extracting structure and styling into a configuration object, we decouple presentation from business logic. This makes A/B testing, theme switching, and dynamic rendering a breeze. Everything you see on this page—from the vibrant gradient behind this card to the navigation links—is controlled by a single JavaScript object." 
          } 
        }
      ]
    },
    products: {
      id: "product-page",
      sections: [
        { 
          type: "PRODUCT_GRID", 
          data: { 
            title: "Featured Software Products",
            items: [
              { id: 1, name: "React Enterprise Boilerplate", price: "$49.00", category: "Templates", image: "pattern1" }, 
              { id: 2, name: "Advanced Vite Masterclass", price: "$99.00", category: "Courses", image: "pattern2" },
              { id: 3, name: "Ultimate UI Kit Premium", price: "$79.00", category: "Design Systems", image: "pattern3" },
              { id: 4, name: "Fullstack Next.js Template", price: "$149.00", category: "Templates", image: "pattern4" },
              { id: 5, name: "State Management Secrets", price: "$29.00", category: "E-Books", image: "pattern1" },
              { id: 6, name: "Tailwind Component Library", price: "$59.00", category: "Design Systems", image: "pattern2" }
            ] 
          } 
        }
      ]
    },
    profile: {
      id: "profile-page",
      sections: [
        { 
          type: "USER_PROFILE_CARD", 
          data: { 
            userName: "Gokul M",
            email: "gokulmjp@gmail.com",
            role: "Principal Frontend Engineer",
            bio: "I'm a frontend architect with 10 years of experience building scalable web applications. I specialize in React, TypeScript, and modern styling solutions like Tailwind CSS. When I'm not coding, I'm usually hiking or drinking way too much coffee.",
            showEmail: true, 
            editable: false 
          } 
        }
      ]
    }
  }
};