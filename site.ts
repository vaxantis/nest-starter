/**
 * Everything you need to change is in this file: the name, the contact
 * details and every word on the site. The colours are in app/globals.css.
 */
export const site = {
  name: "Nest Starter",
  description: "A simple starter website. Swap the words and the colours, and put it online.",
  /** Vercel fills this in by itself. Hosting somewhere else? Put your own address here. */
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",

  contact: {
    email: "hello@example.com",
    phone: "+00 000 00 00 00",
    address: ["Your street 1", "0000 Your city"],
  },

  nav: [
    { label: "Services", href: "/#services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  home: {
    title: "A good-looking start for whatever you make",
    intro: "This is a starter website. Swap the words, pick your colour and put it online.",
    services: {
      title: "What you do",
      items: [
        { title: "Your first service", text: "Say what people get, in the words they would use themselves." },
        { title: "Your second service", text: "Two lines is plenty. The details can wait for a conversation." },
        { title: "Your third service", text: "Three is usually enough. Only do one thing? Say that instead." },
      ],
    },
    about: {
      title: "Who you are",
      text: "People like to know who they’re dealing with. Tell them who started this, where you work and why you care about it.",
    },
    questions: {
      title: "Questions people ask",
      items: [
        { question: "What does it cost?", answer: "Give a starting price or a range. It saves both of you a phone call." },
        { question: "How long does it take?", answer: "Name a typical timeline, and what can make it longer." },
        { question: "Where do you work?", answer: "Your city, your region or everywhere. Mention it if you visit people." },
        { question: "How do we start?", answer: "Describe the first step. A short call or an email is a good one." },
      ],
    },
    closing: { title: "Got something in mind?", text: "Tell us about it. We’d love to hear from you." },
  },

  about: {
    title: "The people behind the name",
    intro: "Open with the story in two or three sentences. How it started, what you do now and who you do it for.",
    values: [
      { title: "Something you believe", text: "A choice you make in your work, even when it takes longer." },
      { title: "Something you promise", text: "What every customer can count on, every single time." },
      { title: "Something you don’t do", text: "Saying no to a few things makes the rest easier to trust." },
    ],
  },

  contactPage: {
    title: "Say hello",
    intro: "Write or call. Tell people here how quickly they can expect an answer.",
  },
};
