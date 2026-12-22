import type { CoverLook } from "@/components/cover";

type Project = {
  slug: string;
  title: string;
  summary: string;
  cover: { word: string; look: CoverLook };
  story: string[];
};

/** Your projects. Copy a block to add one. The slug is the end of its web address. */
export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project one",
    summary: "One line about what it is and who it was for.",
    cover: { word: "One", look: "accent" },
    story: [
      "Start with the situation. Who came to you, and what did they need? Keep names out of it if you didn’t ask permission.",
      "Then the interesting part: the choice you made that someone else might not have. One good decision, explained well, says more than a list of everything you did.",
      "Finish with how it turned out. A real result or a real quote is worth waiting for, so leave this out until you have one.",
    ],
  },
  {
    slug: "project-two",
    title: "Project two",
    summary: "Mention the result, if you can back it up.",
    cover: { word: "Two", look: "ink" },
    story: [
      "Not every project needs a long story. Two short paragraphs and good pictures are often enough.",
      "Replace the cover above with a photo of the finished work, and people understand it in a second.",
    ],
  },
  {
    slug: "project-three",
    title: "Project three",
    summary: "Something small you’re proud of works too.",
    cover: { word: "Three", look: "tint" },
    story: [
      "Side projects and experiments belong here as well. They show what you do when nobody asks you to.",
      "Say why you made it and what you learned.",
    ],
  },
  {
    slug: "project-four",
    title: "Project four",
    summary: "Just starting out? Show a concept, and say it is one.",
    cover: { word: "Four", look: "paper" },
    story: [
      "Everyone starts without a portfolio. Pick something you would love to work on and show how you’d approach it.",
      "Be open that it’s your own idea and not a job for a client.",
    ],
  },
];
