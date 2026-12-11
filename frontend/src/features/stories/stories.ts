export type Story = {
  slug: string;
  title: string;
  publishedOn: string;
  paragraphs: readonly string[];
};

const catalog: Story[] = [
  {
    slug: "start-with-one-purchase",
    title: "Start with one purchase",
    publishedOn: "2026-12-11",
    paragraphs: [
      "To start a footprint record, pick a purchase you have a footprint estimate for, such as a bicycle, a winter coat, or a kitchen appliance. Look for its name and price on a receipt or in your order history.",
      "In Greenr, open Items and add the purchase. Give it a use case, such as Transport for the bicycle, and enter the footprint in kilograms of carbon dioxide equivalent. Add the purchase date if you know it.",
      "When you add another item, reuse the same use case if it serves the same purpose. The breakdown on the Items page will then group those entries together, making it easier to find them and review their recorded footprint.",
    ],
  },
  {
    slug: "group-purchases-by-use-case",
    title: "Group purchases by use case",
    publishedOn: "2026-12-09",
    paragraphs: [
      "A use case describes what you bought something for. A bicycle and a helmet might both go under Transport, while a saucepan and a kettle might both go under Cooking. Choose labels you will remember the next time you add an item.",
      "The Items page lets you filter the list by use case. If similar purchases show up under several labels, edit their entries to use the same label. The summary will group them together once you save the changes.",
    ],
  },
  {
    slug: "read-your-footprint-summary",
    title: "Read your footprint summary",
    publishedOn: "2026-12-07",
    paragraphs: [
      "The footprint total on the Items page adds up the kilogram values you entered for your purchases. The breakdown shows how much each use case contributes to that sum.",
      "Before comparing two groups, check which purchases you have recorded in each one. A group with a smaller total may simply have fewer entries so far. You can edit an item when you find a better estimate.",
    ],
  },
  {
    slug: "revisit-your-questionnaire-responses",
    title: "Revisit your questionnaire responses",
    publishedOn: "2026-12-05",
    paragraphs: [
      "After submitting a Greenr questionnaire, open Questionnaires and select Your responses to see which questionnaires you completed and when.",
      "Each entry includes the questionnaire version. Check that version when you revisit a topic so you can tell which set of questions you answered.",
    ],
  },
];

export const stories: readonly Story[] = catalog.sort((first, second) =>
  second.publishedOn.localeCompare(first.publishedOn),
);
