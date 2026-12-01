import type { Block } from "./englishSqp2627Types";

const Q1_PASSAGE = `(1) Have you ever really looked at a toy store shelf and wondered what you're actually looking at? Rows upon rows of plastic products - bright, shiny, and visually appealing. We barely question them anymore. But here's a question worth asking: does the type of toy we choose really matter?

(2) Let's be honest - plastic toys are everywhere. They've been the default choice for generations, and there's a reason: they're affordable, they're designed to grab attention, and they work. However, what exactly are we getting when we buy a mass-produced plastic toy? Often, we're getting something made with chemicals like BPA* and lead, substances that make manufacturing cheaper.

(3) This is precisely why eco-friendly toys matter so much. Crafted from organic cotton, sustainable wood, and recycled materials, they ask a fundamental question: what if toys could be safe, engaging, and environmentally responsible all at once?

(4) Ever noticed how a wooden block can keep a child entertained for hours, while some plastic gadget loses its appeal in minutes? Eco-friendly toys often engage children's minds differently. Natural materials offer rich textures and a kind of sensory richness that engages the brain in deeper ways. A wooden building set doesn't just entertain; it challenges children to think, problem-solve, and create.

(5) Think about the typical lifespan of a plastic toy. It breaks, it ends up in landfills, and it's replaced. Eco-friendly toys, however, are designed to survive. They're built to last years, to be passed along, to become keepsakes rather than waste.

(6) Ultimately, the choice between conventional and eco-friendly toys reflects something deeper: how we think about consumption itself. Do we want a world where toys are disposable trinkets, or do we want objects that matter - that are safe, engaging, and kind to the planet?

*BPA: Bisphenol A, a chemical used primarily in the production of plastic items. (435 words)`;

const Q2_PASSAGE = `(1) A 2023 report found that 'audio routines' have become a mainstay in people's daily lives. Unlike traditional content, audio-based experiences offer a hands-free and eyes-free experience, allowing individuals to stay entertained or absorb information outside the confines of a screen or paper book. The audiobooks market in India is also witnessing intense growth, fuelled by the rapid adoption of smartphones and a rising preference for convenient, on-the-go content consumption.

(2) A survey found that half of audiobook listeners spend between 1-4 hours per week listening to audiobooks and 33% spend 5-10 hours a week. When asked in which scenarios they're most likely to hit play on an audiobook, commute was the most popular choice. 63% said they listen to audiobooks while on the go, 54% while completing household chores and 44% while relaxing or falling asleep. 56% of the listeners generally prefer to listen to fiction over non-fiction books.

(3) 67% of audiobook listeners say they read more with audiobooks compared to books in traditional text format. When integrated into daily routines, audiobooks serve as a channel for more people to enjoy literature, accommodating those with the busiest of schedules.

(4) The audiobook format also offers a user-friendly format that enables a diverse population, including individuals with physical or neurological limitations to have access to literature. Additionally, it serves as a valuable resource for individuals with attention span difficulties, allowing them to engage with books despite the challenges of sitting down and maintaining a focus on reading. (253 words)`;

export const SQP2627_READING: Block[] = [
  {
    kind: "reading", q: 1, title: "Plastic Toys vs Eco-Friendly Toys", totalMarks: 10,
    passage: Q1_PASSAGE,
    subs: [
      { no: "I", marks: 1, q: "In Paragraph 1, what does the phrase 'rows upon rows of plastic products' emphasise?",
        ans: "It shows that plastic toys are everywhere in <u>huge numbers</u>. Shops are full of the same kind of plastic toys, so people buy them by habit without even thinking.",
        tip: "Plastic toys bahut zyada quantity mein hain aur log bina soche kharid lete hain." },
      { no: "II", marks: 1, q: "Complete with the correct option: When the writer says, 'These aren't just abstract risks floating in the background', he refers to ______. (Paragraph 2)\n(a) the potential health hazards present in mass-produced plastic toys that consumers often ignore or are unaware of.\n(b) the general concerns about toy safety that exist in society but don't directly affect individual purchasing decisions.",
        ans: "<b>(a)</b> the potential health hazards present in mass-produced plastic toys that consumers often ignore or are unaware of. <u>BPA and lead are real, present dangers</u> affecting children daily - not vague background concerns." },
      { no: "III", marks: 1, q: "Which of the following is an example of 'recycled material'?\nA. Hand spun clothes certified by environmental organisations\nB. Cotton grown without pesticides or synthetic fertilisers\nC. Plastic bottles processed and converted into shoes\nD. Wood treated with chemical preservatives to extend lifespan",
        ans: "<b>C.</b> Plastic bottles processed and converted into shoes. Recycled material means <u>waste material processed and reused</u> - hand-spun cloth, pesticide-free cotton and chemically treated wood are not recycled materials." },
      { no: "IV", marks: 2, q: "In Paragraphs 2 and 3, the writer contrasts plastic toys with eco-friendly toys. What does this comparison reveal about the writer's perspective on consumer responsibility?",
        ans: "The writer wants to show that buyers should be <u>careful and responsible about what they buy</u>. We should not just buy cheap and shiny plastic toys that have harmful chemicals. Instead, we should choose eco-friendly toys because they are safe for children and good for the environment.",
        tip: "Sasta aur shiny dekh kar nahi, safe aur environment-friendly toys choose karna buyers ki responsibility hai." },
      { no: "V", marks: 1, q: "True or False (Paragraph 4): 'The sensory richness of eco-friendly toys primarily enhances children's entertainment value rather than their cognitive development.'",
        ans: "<u><b>False.</b></u> Paragraph 4 says natural materials engage the brain in deeper ways - wooden toys challenge children to think, problem-solve and create. Their sensory richness supports <u>cognitive development</u>, not merely entertainment." },
      { no: "VI", marks: 1, q: "Complete the analogy: Disposable trinkets : landfills :: ______ : ______\n(a) eco-friendly toys : environmental responsibility\n(b) meaningful keepsakes : future generations",
        ans: "<b>(b)</b> meaningful keepsakes : future generations. Just as disposable trinkets end up in landfills, <u>meaningful keepsakes are preserved and passed on to future generations</u>." },
      { no: "VII", marks: 2, q: "Classify statements (i-v) as Facts (F) or Opinions (O), then select the correct option.\nA. (i) O (ii) O (iii) F (iv) F (v) O\nB. (i) F (ii) F (iii) O (iv) O (v) F\nC. (i) O (ii) F (iii) F (iv) O (v) O\nD. (i) F (ii) O (iii) F (iv) O (v) O",
        ans: "<b>D.</b> (i) F (ii) O (iii) F (iv) O (v) O - <u>(i) F</u>: BPA and lead are verifiable chemicals used in production. <u>(ii) O</u>: calling them \"attractive\" and \"popular\" is a subjective judgement. <u>(iii) F</u>: eco-friendly toys are factually designed to last and be kept. <u>(iv) O</u>: that wooden toys engage minds \"deeper\" is the writer's opinion. <u>(v) O</u>: that the choice is \"about mindful consumption\" is the writer's interpretation." },
      { no: "VIII", marks: 1, q: "What might be the author's purpose of asking rhetorical questions throughout the passage?",
        ans: "The author asks questions to make the reader <u>stop and think about their own choices</u>. It makes the passage more interesting and convinces the reader to choose better, eco-friendly toys.",
        tip: "Reader ko sochne par majboor karne aur unka dhyan kheenchne ke liye." },
    ],
  },
  {
    kind: "reading", q: 2, title: "Rise of Audiobooks: Transforming Reading", totalMarks: 10,
    passage: Q2_PASSAGE,
    subs: [
      { no: "I", marks: 1, q: "The word 'mainstay' as used in Paragraph 1 suggests that audiobooks have ______. (overpowered people's lives / become a support in people's lives)",
        ans: "<u><b>Become a support in people's lives.</b></u> \"Mainstay\" means a main, regular part of daily life - audiobooks have become a dependable part of people's routines." },
      { no: "II", marks: 1, q: "What does the relationship between smartphone adoption and audiobook growth suggest about consumer preferences? (Paragraph 1)",
        ans: "It shows that people want <u>easy and convenient entertainment</u>. Because everyone has a smartphone, people prefer listening to books while travelling or doing other work instead of sitting down with a paper book.",
        tip: "Log convenience chahte hain - smartphone par chalte-firte sunna aasaan hai." },
      { no: "III", marks: 1, q: "Assertion: The most preferred scenario for listening to audiobooks is when travelling. Reason: During travel, listeners struggle with short attention span problems. Select the correct option.\nA. Both true, reason is the correct explanation\nB. Both true, reason is not the correct explanation\nC. Assertion is true, reason is false\nD. Assertion is false, reason is true",
        ans: "<b>C.</b> The assertion is true, but the reason is false. Commute is indeed the most popular scenario (<u>63%</u>), but the passage does not link travel to attention-span problems; those difficulties are discussed separately in Paragraph 4." },
      { no: "IV", marks: 1, q: "All of the following are mentioned in Paragraph 2 EXCEPT -\nA. 50% of listeners spend 1-4 hours weekly listening\nB. A little more than half prefer fiction over non-fiction\nC. Approximately 30% spend less than one hour weekly listening\nD. Audiobooks have made it possible for people to appreciate literature",
        ans: "<b>C.</b> Approximately 30% of listeners spend less than one hour weekly listening to audiobooks. <u>No such figure appears anywhere in the passage</u>; A, B and D are all supported by the passage." },
      { no: "V", marks: 2, q: "Compare the preference for fiction (56%) versus non-fiction in audiobooks. What might this suggest about listener expectations? (Paragraph 2)",
        ans: "People prefer fiction because they listen to audiobooks mainly for <u>fun, relaxation, and good stories</u>. While travelling or doing housework, people want to enjoy an interesting story rather than study serious facts.",
        tip: "Log audiobooks entertainment aur time-pass stories ke liye sunte hain, padhai ya facts ke liye nahi." },
      { no: "VI", marks: 1, q: "Complete the sentence suitably (Paragraph 3): Audiobook adoption has worked well for people with busy lifestyles because ______.",
        ans: "...they can listen to books <u>hands-free while travelling, doing chores, or relaxing</u>, without needing extra free time to sit and read." },
      { no: "VII", marks: 1, q: "Identify the phrase from Paragraph 4 that indicates that everyone would find audiobooks easy and comfortable.",
        ans: "<u><b>\"User-friendly format\"</b></u> - \"The audiobook format also offers a user-friendly format that enables a diverse population...\"" },
      { no: "VIII", marks: 1, q: "A student with reading difficulties wants to complete his reading assignments in school. Why would an audiobook option be an advantage? (Paragraph 4)",
        ans: "Audiobooks help such students because they do not have to struggle to read printed words or sit still for a long time. They can simply <u>listen and understand the lesson easily</u>.",
        tip: "Padhne aur focus karne ki dikkat khatam ho jaati hai, sun kar samajh sakte hain." },
      { no: "IX", marks: 1, q: "Suggest one reason why the title, 'Rise of Audiobooks: Transforming Reading' is a suitable title for the passage.",
        ans: "This title is suitable because the passage explains how audiobooks are <u>becoming very popular and changing the way people read</u> by making books easy for everyone to enjoy." },
    ],
  },
];
