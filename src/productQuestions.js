// The questions for the product checker.
// Each option has a "points" number, higher = more risky.

export const productQuestions = [
  {
    id: "price",
    label: "How is the price compared to other shops?",
    warning: "The price is lower than other shops. Very cheap prices are a common trick.",
    options: [
      { text: "About the same", points: 0 },
      { text: "A bit lower", points: 15 },
      { text: "Way too low", points: 35 }
    ]
  },
  {
    id: "seller",
    label: "Who is the seller?",
    warning: "The seller is new or unknown.",
    options: [
      { text: "Known / trusted shop", points: 0 },
      { text: "New page, few followers", points: 15 },
      { text: "I can't find anything about them", points: 30 }
    ]
  },
  {
    id: "reviews",
    label: "Reviews",
    warning: "The reviews are missing, very few, or look fake.",
    options: [
      { text: "Many different and real looking", points: 0 },
      { text: "Very few reviews", points: 10 },
      { text: "No reviews, or all of them look the same", points: 20 }
    ]
  },
  {
    id: "returns",
    label: "Return policy",
    warning: "The return policy is missing or not clear.",
    options: [
      { text: "Clear return policy", points: 0 },
      { text: "Not clear", points: 10 },
      { text: "No returns at all", points: 20 }
    ]
  },
  {
    id: "contact",
    label: "Contact information",
    warning: "The seller gives little or no contact information.",
    options: [
      { text: "Address, phone and email", points: 0 },
      { text: "Only one way to contact", points: 10 },
      { text: "Nothing", points: 20 }
    ]
  },
  {
    id: "payment",
    label: "How do they want you to pay?",
    warning: "The payment method is risky (money before you get the product).",
    options: [
      { text: "Cash on delivery / trusted checkout", points: 0 },
      { text: "Online card on a page I don't know", points: 15 },
      { text: "Only bank transfer or wallet, before delivery", points: 30 }
    ]
  }
];
