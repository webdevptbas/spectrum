import { AiFillAppstore, AiFillCreditCard } from "react-icons/ai";
import { FaShippingFast } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { HiReceiptRefund } from "react-icons/hi2";

export const faqData = [
  {
    category: "General Information",
    icon: <AiFillAppstore />,
    questions: [
      {
        q: "What is Spectrum?",
        a: "Spectrum is a performance-driven eyewear brand designed for those who live actively, from athletes to weekend adventurers. We combine advanced lens technology with lightweight, durable materials to help you see clearly and perform confidently in any condition.",
      },
      {
        q: "Where is Spectrum based?",
        a: "Our headquarters are located in Tangerang, Indonesia. All orders are processed from our central warehouse to ensure quality and fast delivery, whether you’re in Southeast Asia or anywhere else in the world.",
      },
      {
        q: "Do you have any physical stores?",
        a: "Currently, we focus on online sales through our website and trusted partners. However, keep an eye on our social media for future pop-up stores and retail collaborations!",
      },
      {
        q: "How can I reach your customer service?",
        a: "You can contact us via WhatsApp or email for any inquiries, product advice, or order-related issues. Our friendly support team will get back to you as soon as possible.",
      },
    ],
  },
  {
    category: "Order",
    icon: <FaCartShopping />,
    questions: [
      {
        q: "How do I place an order?",
        a: "You can easily reach us on WhatsApp or visit our partner stores.",
      },
    ],
  },
  {
    category: "Shipping",
    icon: <FaShippingFast />,
    questions: [
      {
        q: "Do you ship internationally?",
        a: "Yes, we do! We provide worldwide shipping so you can enjoy Spectrum eyewear wherever you are. Shipping times may vary depending on your location.",
      },
      {
        q: "How can I track my shipment?",
        a: "Once your order is shipped, we will send a tracking link to your email or WhatsApp so you can follow your package every step of the way.",
      },
      {
        q: "Do you offer same-day or express delivery?",
        a: "Same-day delivery is available in selected areas around Jakarta & Tangerang. For other regions, express options are available during checkout.",
      },
    ],
  },
  // {
  //   category: "Payment",
  //   icon: <AiFillCreditCard />,
  //   questions: [
  //     {
  //       q: "What payment methods do you accept?",
  //       a: "We accept various payment options including credit cards, bank transfers, and popular e-wallets. Just choose the one that’s most convenient for you during checkout.",
  //     },
  //     {
  //       q: "Is it safe to pay online?",
  //       a: "Absolutely. All transactions are encrypted and processed through secure payment gateways to keep your data protected at all times.",
  //     },
  //   ],
  // },
  // {
  //   category: "Return & Refund",
  //   icon: <HiReceiptRefund />,
  //   questions: [
  //     {
  //       q: "How can I return a product?",
  //       a: "If you receive a damaged or incorrect item, please contact us within 7 days of delivery. Our team will guide you through the return process and help you arrange the exchange or refund.",
  //     },
  //     {
  //       q: "When will I receive my refund?",
  //       a: "Once we’ve received and inspected your returned item, your refund will be processed within 7 business days to your original payment method.",
  //     },
  //   ],
  // },
];
