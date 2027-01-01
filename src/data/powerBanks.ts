export const powerBanks = [
  {
    slug: "magsafe-series",
    title: "Magsafe Series",
    description: "Battery backup for your MagSafe-supported devices.",
    variants: [
      {
        id: "battery-pack",
        name: "5000 mAh Battery Pack",
        sku: "MTI5KMAHWOWPB",
        battery: "5000 mAh",
        batteryType: "Lithium-ion",
        input: ["Type-C"],
        output: ["Type-C", "Magsafe"],
        magsafeOutput: "15W",
        typeCOutput: "22.5W",
        usbAOutput: "n/a",
        colors: ["White", "Black"],
        image: [
            "/images/products/battery-pack-1.webp",
            "/images/products/battery-pack-2.webp",
            "/images/products/battery-pack-3.webp"
            ], // e.g. "/images/products/battery-pack.webp"
        price: 1499, // add selling price
        razorpayButtonId: "pl_UGAUMSew7NuY4L",
        warranty: "6 months",
        description: "Compact, lightweight and stylish, this 5000mAh power bank features magnetic wireless charging for convenient on-the-go power. Its sleek white finish and premium design make it a perfect everyday charging companion"
      },
      {
        id: "3-in-one",
        name: "3-in-1 Battery Pack",
        sku: "MTI10KMAHWWPB",
        battery: "10000 mAh",
        batteryType: "Lithium-ion",
        input: ["Type-C", "Lightning"],
        output: ["Type-C", "USB-A", "Magsafe"],
        magsafeOutput: "15W",
        typeCOutput: "22.5W",
        usbAOutput: "20W",
        colors: ["Black"],
        image: [
            "/images/products/3in1-1.webp"],
        price: 1599,
        razorpayButtonId: "pl_UGAWmg3DbW8ZDk",
        warranty: "6 months",
        description: "Powerful, versatile and travel-ready, this 10000mAh power bank combines magnetic wireless charging with built-in charging cables for added convenience. Featuring multiple connectivity options and a sleek black finish, it's designed to keep your devices powered throughout the day."
      },
    ],
  },
];