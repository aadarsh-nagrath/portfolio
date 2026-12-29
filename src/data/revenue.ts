/** Month labels for every series below. */
export const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** The month still in progress; drawn dimmed. */
export const currentMonth = 11;

/** Revenue of all startups together, by month. */
export const totalRevenue = [
  97111, 77410, 80252, 68677, 91814, 86309, 108173, 93035, 220825, 105185, 107436, 67736,
];

/** Investment gains and losses, by month. */
export const investments = [
  7952, -9256, -72019, 118338, 63733, -21790, -20408, 65887, -7356, -32900, -37954, 45239,
];

/** Rolling 12-month totals shown above the chart. */
export const yearTotals = { revenue: 1211355, investments: 97122 };

export type RevenueSeries = { slug: string; name: string; values: number[]; last365: number };

/** Startups that can be picked in the chart. */
export const revenueSeries: RevenueSeries[] = [
  {
    slug: "trustmrr",
    name: "TrustMRR",
    values: [33202, 31339, 36190, 28578, 29078, 30990, 46837, 46125, 54462, 42689, 41266, 34452],
    last365: 456804,
  },
  {
    slug: "datafast",
    name: "DataFast",
    values: [17948, 19822, 21306, 20969, 20607, 21487, 27158, 27523, 31455, 31191, 26672, 21705],
    last365: 289174,
  },
  {
    slug: "sponsor-my-body",
    name: "Sponsor My Body",
    values: [0, 0, 0, 0, 0, 0, 0, 0, 115572, 0, 0, 0],
    last365: 115572,
  },
  {
    slug: "ship-or-die",
    name: "Ship or Die",
    values: [0, 0, 0, 0, 21574, 15158, 16726, 2793, 1796, 16995, 25823, 1123],
    last365: 101987,
  },
  {
    slug: "codefast",
    name: "CodeFast",
    values: [23516, 14274, 8268, 3107, 8359, 9788, 6682, 4849, 7748, 4134, 2639, 468],
    last365: 96432,
  },
  {
    slug: "shipfast",
    name: "ShipFast",
    values: [17185, 8169, 9463, 6325, 6576, 3338, 4832, 3039, 1743, 1694, 548, 598],
    last365: 65303,
  },
  {
    slug: "mailcheap",
    name: "MailCheap",
    values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 2051, 3804, 4962],
    last365: 10818,
  },
  {
    slug: "indie-page",
    name: "Indie Page",
    values: [640, 620, 550, 1305, 760, 845, 875, 595, 730, 205, 300, 425],
    last365: 7875,
  },
  {
    slug: "supershrimp",
    name: "SuperShrimp",
    values: [0, 0, 0, 5512, 1078, 204, 221, 170, 238, 51, 34, 63],
    last365: 7571,
  },
  {
    slug: "byedispute",
    name: "ByeDispute",
    values: [201, 285, 97, 249, 214, 222, 132, 117, 97, 202, 48, 152],
    last365: 2015,
  },
  {
    slug: "zenvoice",
    name: "Zenvoice",
    values: [552, 325, 69, 256, 0, 138, 69, 0, 138, 118, 256, 0],
    last365: 1921,
  },
  {
    slug: "launchviral",
    name: "LaunchViral",
    values: [129, 129, 129, 387, 0, 258, 258, 129, 129, 0, 0, 0],
    last365: 1548,
  },
  {
    slug: "habits-garden",
    name: "Habits Garden",
    values: [479, 77, 17, 163, 96, 94, 56, 185, 37, 43, 45, 50],
    last365: 1341,
  },
  {
    slug: "stalkr",
    name: "Stalkr",
    values: [0, 0, 0, 0, 0, 0, 0, 29, 319, 290, 145, 116],
    last365: 899,
  },
  {
    slug: "workbookpdf",
    name: "WorkbookPDF",
    values: [96, 57, 57, 19, 0, 77, 38, 0, 67, 19, 0, 0],
    last365: 430,
  },
  { slug: "bioage", name: "BioAge", values: [49, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 49], last365: 196 },
];
