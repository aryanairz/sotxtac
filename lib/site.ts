export const site = {
  name: "South Texas Tactical",
  shortName: "STX Tactical",
  phone: "(956) 627-2625",
  phoneHref: "tel:+19566272625",
  email: "lmorales@sotxtac.com",
  emailHref: "mailto:lmorales@sotxtac.com",
  address: {
    line1: "6100 N 10th St, Suite F",
    line2: "McAllen, TX 78504",
    full: "6100 N 10th St, Suite F, McAllen, TX 78504",
    mapsQuery: "6100 N 10th St Suite F McAllen TX 78504",
  },
  hours: [
    { day: "Mon – Sat", hours: "10:00 AM – 5:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  social: {
    facebook: "https://www.facebook.com/SoTxTac/",
    instagram:
      "https://www.instagram.com/explore/locations/351221478573991/south-texas-tactical/",
  },
} as const;
