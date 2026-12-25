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
        colors: ["White", "Black"],
        image: [
            "/images/products/battery-pack-1.jpg",
            "/images/products/battery-pack-2.jpg",
            "/images/products/battery-pack-3.jpg"
            ], // e.g. "/images/products/battery-pack.png"
        price: 0, // add selling price
        razorpayButtonId: "pl_UGAUMSew7NuY4L",
      },
      {
        id: "3-in-one",
        name: "3-in-1 Battery Pack",
        sku: "MTI5KMAHWWPB",
        battery: "10000 mAh",
        batteryType: "Lithium-ion",
        input: ["Type-C", "Lightning"],
        output: ["Type-C", "USB-A", "Magsafe"],
        magsafeOutput: "15W",
        typeCOutput: "22.5W",
        usbAOutput: "20W",
        colors: ["Black"],
        image: [
            "/images/products/3in1-1.jpg"],
        price: 0,
        razorpayButtonId: "pl_UGAWmg3DbW8ZDk",
      },
    ],
  },
];