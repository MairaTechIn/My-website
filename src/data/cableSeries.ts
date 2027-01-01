import RazorpayButton from "../components/RazorpayButton.astro";

export const cableSeries = [


{
    slug: "golf-premium",

    title: "Golf Premium Series",

    heroImage: "/images/products/golfdesign.webp",

    description:
        "Premium golf design cables engineered for faster charging, reliable data transfer, and enhanced durability.",

    startingPrice: 61,

    variants: [

    {
        id: "usb-c-to-type-c",
        name: "USB-C to USB-C",
        sku: "MTI3A5CC2CWG",
        connector: "Type-C",
        design: "Golf",
        lengths: [
            "1 Meter", 
            ],
        current: ["3.1A"],
        dataTransferSpeed: "480 mbps",
        colors: [
                {
                name: "White",
                value: "#ffffff"
                }
            ],
        
        razorpayButtonId: "pl_UDoxppuPmuHvhk",
        buynow: "https://amzn.in/d/07sRbHmy",
        image: [
            "/images/products/ctoc1.webp",
            "/images/products/ctoc2.webp",
            "/images/products/ctoc3.webp"
        ],       
        price: 299
    },

    {
        id: "usb-c-to-lightning",
        name: "USB-C to Lightning (iPhone)",
        sku: "MTI3A5CC2LWG",
        design: "Golf",
        connector: "Lighning",
        lengths: [
        "1 Meter"
        ],
        current: "3A",
        dataTransferSpeed: "480 mbps",
        colors: [
            {
                name: "White",
                value: "#ffffff"
            }
        ],
        razorpayButtonId: "pl_UDptbe3cM0F0bc",
        buynow: "https://amzn.in/d/0feQKFu5",
        image: [
            "/images/products/ctoiphone1.webp",
            "/images/products/ctoiphone2.webp",
            "/images/products/ctoiphone3.webp"
        ],
        price: 299
    }

],

    pricing: [

        { qty: "1–5", price: 69 },

        { qty: "6–20", price: 66 },

        { qty: "21–50", price: 64 },

        { qty: "51-200", price: 61 }

    ],

    specifications: [
                    {
                        property: "Connector",
                        value: "USB-C to Type-C or Lightning (iPhone)"
                    },
                    {
                        property: "Charging Specs",
                        value: [
                        {
                            voltage: "5V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["15W", " / ", "15.5W", " / ", "25W"],
                            useCase: "Standard Phone Charging"
                        },
                        {
                            voltage: "9V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["27W", " / ", "27.9W", " / ", "45W"],
                            useCase: "Quick Charging"
                        },
                        {
                            voltage: "12V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["36W", " / ", "37.2W", " / ", "60W"],
                            useCase: "Fast Charging tablets / routers"
                        },

                        {
                            voltage: "15V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["45W", " / ", "46.5W", " / ", "75W"],
                            useCase: "Tablets / Laptops"
                        },
                        {
                            voltage: "20V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["60W", " / ", "62W", " / ", "100W"],
                            useCase: "Macbooks / Laptops"
                        }
                        ]
                    },
                    {
                        property: "Warranty",
                        value: "6 Months"
                    },
                    {
                        property: "Material",
                        value: "PVC"
                    }
                    ]

}, 

{
    slug: "golf-series",

    title: "Golf Series",

    heroImage: "/images/products/golfdesign.webp",

    description:
        "Premium golf design cables engineered for faster charging, reliable data transfer, and enhanced durability.",

    startingPrice: 57,
    
    

    variants: [

    {
        id: "usb-a-to-type-c",
        name: "USB-A to Type-C",
        design: "Golf",
        sku: "MTI5A4CU2CWG",
        connector: "Type-C",
        lengths: [
            "1 Meter"
            ],
        current: ["5A"],
        dataTransferSpeed: "480 mbps",
        colors: [
                {
                name: "White",
                value: "#ffffff"
                },
                
            ],
        price: 249,
        razorpayButtonId: "pl_UDpzKVXDUc7MEe",
        buynow: "https://amzn.in/d/08AckXDr",
        image: [
            "/images/products/usbtoc1.webp",
            "/images/products/usbtoc2.webp",
            "/images/products/usbtoc3.webp"
        ],       
    
    },

    {
        id: "usb-a-to-lightning",
        name: "USB-A to Lightning (iPhone)",
        sku: "MTI3A4CU2LWG",
        design: "Golf",
        connector: "Lighning",
        lengths: [
        "1 Meter"
        ],
        current: "3A",
        dataTransferSpeed: "480 mbps",
        colors: [
            {
                name: "White",
                value: "#ffffff"
            },
            
        ],
        price: 249,
        razorpayButtonId: "pl_UDq10yJP9dJYhP",
        buynow: "https://amzn.in/d/0f1deeU3",
        image: [
            "/images/products/usbtoiphone1.webp",
            "/images/products/usbtoiphone2.webp",
            "/images/products/usbtoiphone3.webp"
        ],
        
    }

],

    pricing: [

        { qty: "1–5", price: 66 },

        { qty: "6–20", price: 63 },

        { qty: "21–50", price: 60 },

        { qty: "51-200", price: 57 }

    ],

    specifications: [
                    {
                        property: "Connector",
                        value: "USB-A to Type-C or Micro USB"
                    },
                    {
                        property: "Charging Specs",
                        value: [
                        {
                            voltage: "5V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["15W", " / ", "15.5W", " / ", "25W"],
                            useCase: "Standard Phone Charging"
                        },
                        {
                            voltage: "9V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["27W", " / ", "27.9W", " / ", "45W"],
                            useCase: "Quick Charging"
                        },
                        {
                            voltage: "12V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["36W", " / ", "37.2W", " / ", "60W"],
                            useCase: "Fast Charging tablets / routers"
                        },

                        {
                            voltage: "15V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["45W", " / ", "46.5W", " / ", "75W"],
                            useCase: "Tablets / Laptops"
                        },
                        {
                            voltage: "20V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["60W", " / ", "62W", " / ", "100W"],
                            useCase: "Macbooks / Laptops"
                        }
                        ]
                    },
                    {
                        property: "Warranty",
                        value: "6 Months"
                    },
                    {
                        property: "Material",
                        value: "PVC"
                    }
                    ]

},


{
    slug: "plain-series",

    title: "plain Series",

    heroImage: "/images/products/coffeedesign.webp",

    description:
        "Reliable charging and data transfer cables for everyday use.",

    startingPrice: 20,

    variants: [

    {
        id: "usb-a-to-type-c-white",
        name: "USB-A to USB-C",
        design: "Plain",
        sku: "MTI3A4CU2CWP",
        connector: "Type-C",
        lengths: [
            "1 Meter"
            ],
        current: "3A",
        dataTransferSpeed: "480 mbps",
        colors: [
                {
                name: "White",
                value: "#ffffff"
                }
            ],
        image: [
            "/images/products/usbtocwhiteplain.webp",
            "/images/products/packaging.webp"
        ],       
        price: 199,
        razorpayButtonId: "pl_UJ0sHlWcJZVfnO",
    },

    {
        id: "usb-a-to-type-c-red",
        name: "USB-A to USB-C",
        design: "Plain",
        sku: "MTI3A4CU2CRP",
        connector: "Type-C",
        lengths: [
            "1 Meter"
            ],
        current: "3A",
        dataTransferSpeed: "480 mbps",
        colors: [
                {
                name: "Red",
                value: "#ff0000"
                }
            ],
        image: [
            "/images/products/usbtocredplain.webp",
            "/images/products/packaging.webp"
        ],       
        price: 199,
        razorpayButtonId: "pl_UJ0wlAZ3YlZKXR",
    },

    {
        id: "usb-a-to-type-c-black",
        name: "USB-A to USB-C",
        design: "Plain",
        sku: "MTI3A4CU2CBP",
        connector: "Type-C",
        lengths: [
            "1 Meter"
            ],
        current: "3A",
        dataTransferSpeed: "480 mbps",
        colors: [
                {
                name: "Black",
                value: "#000000"
                }
            ],
        image: [
            "/images/products/usbtocblackplain.webp",
            "/images/products/packaging.webp"
        ],       
        price: 199,
        razorpayButtonId: "pl_UJ0zbHpRXw763p",
    },

    {
        id: "usb-a-to-micro-usb",
        name: "USB-A to Micro USB",
        design: "Lining",
        sku: "MTI3A4CU2MSSM",
        connector: "Micro USB",
        lengths: [
        "1 Meter"
        ],
        current: "2.1A",
        dataTransferSpeed: "480 mbps",
        colors: [
            {
                name: "White",
                value: "#ffffff"
            }
        ],
        image: [
            "/images/products/standardmicrousb.webp", 
            
        ],
        razorpayButtonId: "pl_UJ1Ah6WzNeDAqz",
        price: 149
    }

],

    pricing: [

        { qty: "1–5", price: 25 },

        { qty: "6–20", price: 23 },

        { qty: "21–50", price: 21 },

        { qty: "51-200", price: 20 }

    ],

    specifications: [
                    {
                        property: "Connector",
                        value: "USB-A to Type-C or Micro USB"
                    },
                    {
                        property: "Charging Specs",
                        value: [
                        {
                            voltage: "5V",
                            current: "2.1A",
                            wattage: "10.5W",
                            useCase: "Standard Phone Charging"
                        },
                        {
                            voltage: "9V",
                            current: "2.1A",
                            wattage: "18.9W",
                            useCase: "Quick Charge 2.0 / 3.0"
                        },
                        {
                            voltage: "12V",
                            current: "2.1A",
                            wattage: "25.2W",
                            useCase: "Fast Charging tablets / routers"
                        },
                        {
                            voltage: "20V",
                            current: "2.1A",
                            wattage: "42W",
                            useCase: "USB PD Laptop charging limit"
                        }
                        ]
                    },
                    {
                        property: "Warranty",
                        value: "6 Months"
                    },
                    {
                        property: "Material",
                        value: "PVC"
                    }
                    ]

},

{
    slug: "standard-series",

    title: "standard Series",

    heroImage: "/images/products/coffeedesign.webp",

    description:
    "Premium plain design cables engineered for faster charging, reliable data transfer, and enhanced durability. Multiple color options available.",

    startingPrice: 44,

    variants: [

    {
    id: "usb-a-to-type-c",
    name: "USB-A to Type-C",
    connector: "Type-C",
    lengths: [
        "1 Meter", 
        ],
    current: ["3.1A", [" or "], ["5A"]],
    colors: [
            {
            name: "White",
            value: "#ffffff"
            },
            {name: "Coffee Tint",
            value: "#E8E1D3"
            },
            {name: "Red",
            value: "#ff0000"
            }
        ],
    image: [
        "/images/products/coffeeplainusbtoc.webp",
        "/images/products/whiteplainusbtoc.webp",
        "/images/products/redplainusbtoc.webp"
    ],       
    price: 44
    },

    {
        id: "usb-a-to-lightning",
        name: "USB-A to Lightning (iPhone)",
        connector: "Lighning",
        lengths: [
        "1 Meter"
        ],
        current: "3A",
        colors: [
            {
                name: "White",
                value: "#ffffff"
            },
            {name: "Coffee Tint",
            value: "#E8E1D3"
            },
            {name: "Red",
            value: "#ff0000"
            }
        ],
        image: [
            "/images/products/coffeeplainusbtoip.webp",
            "/images/products/whiteplainusbtoip.webp",
            "/images/products/redplainusbtoip.webp"
        ],
        price: 44
    }

],

    pricing: [

        { qty: "1–5", price: 52 },

        { qty: "6–20", price: 49 },

        { qty: "21–50", price: 47 },

        { qty: "51-200", price: 44 }

    ],

    specifications: [
                    {
                        property: "Connector",
                        value: "USB-A to Type-C or Lightning (iPhone)"
                    },
                    {
                        property: "Charging Specs",
                        value: [
                        {
                            voltage: "5V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["15W", " / ", "15.5W", " / ", "25W"],
                            useCase: "Standard Phone Charging"
                        },
                        {
                            voltage: "9V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["27W", " / ", "27.9W", " / ", "45W"],
                            useCase: "Quick Charging"
                        },
                        {
                            voltage: "12V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["36W", " / ", "37.2W", " / ", "60W"],
                            useCase: "Fast Charging tablets / routers"
                        },

                        {
                            voltage: "15V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["45W", " / ", "46.5W", " / ", "75W"],
                            useCase: "Tablets / Laptops"
                        },
                        {
                            voltage: "20V",
                            current: ["3.0A", " / ", "3.1A"," / ", "5A"],
                            wattage: ["60W", " / ", "62W", " / ", "100W"],
                            useCase: "Macbooks / Laptops"
                        }
                        ]
                    },
                    {
                        property: "Warranty",
                        value: "6 Months"
                    },
                    {
                        property: "Material",
                        value: "PVC"
                    }
                    ]

}

]