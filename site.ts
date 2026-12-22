/**
 * The name, the contact details and the words on the main pages.
 * Projects are in content/work.ts and articles in content/journal.ts.
 * The colours are in app/globals.css.
 */
export const site = {
  name: "Nest Starter",
  description: "A free starter website with seven pages. Swap the words, pick a colour and put it online.",
  /** Vercel fills this in by itself. Hosting somewhere else? Put your own address here. */
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",

  /** Where people can get the code. */
  repo: "https://github.com/vaxantis/nest-starter",

  contact: {
    email: "hello@example.com",
    phone: "+00 000 00 00 00",
    address: ["Your street 1", "0000 Your city"],
  },

  nav: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/pricing" },
    { label: "Journal", href: "/journal" },
    { label: "About", href: "/about" },
  ],

  home: {
    title: "Your own little heaven online",
    intro: "Seven pages, any colour you like and not a cent to pay. Swap the words and it’s yours.",
    services: { title: "What you do", intro: "Three things you’re good at, each in a line or two." },
    colours: { title: "Pick your colour", intro: "Try one. The whole site changes with it, clouds and all." },
    work: { title: "Things you’ve made", intro: "Show your best work first. Two good projects beat ten average ones." },
  },

  services: {
    title: "How you can help",
    intro: "Lead with what people get out of it. How you do it comes second.",
    items: [
      {
        title: "Your first service",
        text: "Say what people get, in the words they would use themselves.",
        points: ["What’s included", "What they get at the end", "How long it usually takes"],
      },
      {
        title: "Your second service",
        text: "Two lines is plenty. The details can wait for a conversation.",
        points: ["Who it’s for", "What you need from them", "What happens afterwards"],
      },
      {
        title: "Your third service",
        text: "Three is usually enough. Only do one thing? Say that instead.",
        points: ["What makes it different", "What it goes well with", "How to get started"],
      },
    ],
    steps: {
      title: "How it goes",
      items: [
        { title: "Talk", text: "Say what the first conversation is like and what it costs, even if that’s nothing." },
        { title: "Make", text: "Tell people what happens while you work, and when they hear from you." },
        { title: "Deliver", text: "End with what they have in their hands, and who to call later." },
      ],
    },
  },

  work: { title: "Things you’ve made", intro: "Every project here has its own page. Add as many as you like." },

  pricing: {
    title: "Simple, honest prices",
    intro: "People look for this page first. A clear price, even a rough one, earns trust.",
    plans: [
      { name: "Small", price: "€00", unit: "per project", text: "For people who want to try you out.", points: ["One clear result", "One round of changes", "Ready in a set time"] },
      { name: "Medium", price: "€00", unit: "per project", text: "What most people end up choosing.", points: ["Everything in Small", "More room to explore", "Two rounds of changes"], highlight: true },
      { name: "Large", price: "€00", unit: "per project", text: "For the bigger plans.", points: ["Everything in Medium", "Help after delivery", "Priority when it’s busy"] },
    ],
    questions: {
      title: "Questions people ask",
      items: [
        { question: "What does it cost exactly?", answer: "Give a starting price or a range. It saves both of you a phone call." },
        { question: "How long does it take?", answer: "Name a typical timeline, and what can make it longer." },
        { question: "Where do you work?", answer: "Your city, your region or everywhere. Mention it if you visit people." },
        { question: "How do we start?", answer: "Describe the first step. A short call or an email is a good one." },
      ],
    },
  },

  journal: { title: "Notes and stories", intro: "Short pieces on what you’re learning. These three help you set up the site." },

  about: {
    title: "The people behind the name",
    intro: "Open with the story in two or three sentences. How it started, what you do now and who you do it for.",
    values: [
      { title: "Something you believe", text: "A choice you make in your work, even when it takes longer." },
      { title: "Something you promise", text: "What every customer can count on, every single time." },
      { title: "Something you don’t do", text: "Saying no to a few things makes the rest easier to trust." },
    ],
  },

  contactPage: { title: "Say hello", intro: "Tell people here how quickly they can expect an answer." },

  closing: { title: "Got something in mind?", text: "Tell us about it. We’d love to hear from you." },
};
