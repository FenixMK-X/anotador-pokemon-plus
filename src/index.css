@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');

/* Pokémon Megalocker Design System - Bold & Immersive */

@layer base {
  :root {
    /* Core palette - Deep navy blues with crimson & gold accents */
    --background: 222 47% 8%;
    --foreground: 210 40% 96%;

    --card: 222 47% 12%;
    --card-foreground: 210 40% 96%;

    --popover: 222 47% 10%;
    --popover-foreground: 210 40% 96%;

    --primary: 45 93% 58%;
    --primary-foreground: 222 47% 8%;

    --secondary: 222 30% 18%;
    --secondary-foreground: 210 40% 90%;

    --muted: 222 30% 16%;
    --muted-foreground: 215 20% 55%;

    --accent: 354 70% 54%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 84% 60%;
    --destructive-foreground: 210 40% 98%;

    --success: 142 71% 45%;
    --success-foreground: 210 40% 98%;

    --warning: 38 92% 50%;
    --warning-foreground: 222 47% 8%;

    --danger: 0 84% 60%;
    --danger-foreground: 210 40% 98%;

    --border: 222 30% 20%;
    --input: 222 30% 18%;
    --ring: 45 93% 58%;

    --radius: 0.75rem;

    /* Custom gradients */
    --gradient-hero: linear-gradient(135deg, hsl(222 47% 12%) 0%, hsl(222 47% 6%) 100%);
    --gradient-card: linear-gradient(180deg, hsl(222 47% 14%) 0%, hsl(222 47% 10%) 100%);
    --gradient-gold: linear-gradient(135deg, hsl(45 93% 58%) 0%, hsl(38 92% 50%) 100%);
    --gradient-danger: linear-gradient(135deg, hsl(0 84% 60%) 0%, hsl(354 70% 45%) 100%);
    --gradient-success: linear-gradient(135deg, hsl(142 71% 45%) 0%, hsl(160 84% 39%) 100%);

    /* Shadows */
    --shadow-card: 0 4px 24px -4px hsl(222 47% 4% / 0.5);
    --shadow-glow-gold: 0 0 20px hsl(45 93% 58% / 0.3);
    --shadow-glow-danger: 0 0 20px hsl(0 84% 60% / 0.4);
    --shadow-glow-primary: 0 0 30px hsl(45 93% 58% / 0.15);

    /* Sidebar */
    --sidebar-background: 222 47% 10%;
    --sidebar-foreground: 210 40% 90%;
    --sidebar-primary: 45 93% 58%;
    --sidebar-primary-foreground: 222 47% 8%;
    --sidebar-accent: 222 30% 18%;
    --sidebar-accent-foreground: 210 40% 90%;
    --sidebar-border: 222 30% 20%;
    --sidebar-ring: 45 93% 58%;
  }

  .dark {
    /* Same as root - app is dark by default */
    --background: 222 47% 8%;
    --foreground: 210 40% 96%;
    --card: 222 47% 12%;
    --card-foreground: 210 40% 96%;
    --popover: 222 47% 10%;
    --popover-foreground: 210 40% 96%;
    --primary: 45 93% 58%;
    --primary-foreground: 222 47% 8%;
    --secondary: 222 30% 18%;
    --secondary-foreground: 210 40% 90%;
    --muted: 222 30% 16%;
    --muted-foreground: 215 20% 55%;
    --accent: 354 70% 54%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 210 40% 98%;
    --border: 222 30% 20%;
    --input: 222 30% 18%;
    --ring: 45 93% 58%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-family: 'Inter', sans-serif;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Exo 2', sans-serif;
    @apply font-bold tracking-tight;
  }
}

@layer components {
  .glass-card {
    @apply bg-card/80 backdrop-blur-xl border border-border/50 rounded-xl;
    box-shadow: var(--shadow-card);
    transition: box-shadow 0.3s ease, border-color 0.3s ease;
  }

  .glass-card:hover {
    border-color: hsl(var(--border) / 0.7);
  }

  .glass-card-elevated {
    @apply bg-card/90 backdrop-blur-xl border border-border/40 rounded-2xl;
    box-shadow: var(--shadow-card), 0 0 0 1px hsl(var(--primary) / 0.05);
    transition: box-shadow 0.3s ease, border-color 0.3s ease, transform 0.2s ease;
  }

  .glass-card-elevated:hover {
    box-shadow: var(--shadow-card), 0 0 0 1px hsl(var(--primary) / 0.1);
  }

  .glow-gold {
    box-shadow: var(--shadow-glow-gold);
  }

  .glow-danger {
    box-shadow: var(--shadow-glow-danger);
  }

  .glow-primary {
    box-shadow: var(--shadow-glow-primary);
  }

  .gradient-gold {
    background: var(--gradient-gold);
  }

  .gradient-danger {
    background: var(--gradient-danger);
  }

  .gradient-success {
    background: var(--gradient-success);
  }

  .gradient-header {
    background: linear-gradient(180deg, hsl(222 47% 14%) 0%, hsl(var(--background)) 100%);
  }

  .stat-card {
    @apply relative overflow-hidden rounded-xl border border-border/30 p-3;
    background: linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--secondary)) 100%);
    transition: border-color 0.2s ease, transform 0.2s ease;
  }

  .stat-card:hover {
    border-color: hsl(var(--border) / 0.6);
  }

  .category-divider {
    @apply flex items-center gap-3 mb-4;
  }

  .category-divider::after {
    content: '';
    @apply flex-1 h-px bg-border/50;
  }

  .progress-ring {
    transform: rotate(-90deg);
  }

  .shimmer {
    background: linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.08) 50%, transparent 100%);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
  }

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  /* Smooth scrollbar */
  ::-webkit-scrollbar {
    width: 4px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: hsl(var(--border));
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: hsl(var(--muted-foreground) / 0.3);
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
