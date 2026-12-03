import Link from "next/link";
import Header from "@/components/header";

// Edit these to change what shows up on the FAQ page.
const faqs = [
  {
    question: "What is Senior Sales?",
    answer:
      "Senior Sales is a marketplace where graduating seniors can sell furniture, electronics, books, and other items to students who need them.",
  },
  {
    question: "How do I list an item for sale?",
    answer:
      "Go to the Add Listing page, upload a photo, fill in the item name, price, category, and details, then click Publish.",
  },
  {
    question: "How do I buy an item?",
    answer:
      "Open a listing and make an offer. The seller will be notified and can accept or decline. Once accepted, message each other to set up a pickup.",
  },
  {
    question: "How does payment work?",
    answer:
      "Buyers and sellers arrange payment between themselves (for example cash or a payment app) when they meet for pickup.",
  },
  {
    question: "Where do I pick up items?",
    answer:
      "Each listing shows the seller's dorm or location. Coordinate the exact pickup time and place with the seller through messages.",
  },
  {
    question: "Can I give items away for free?",
    answer:
      'Yes! Choose the "Free Items" category when creating your listing.',
  },
  {
    question: "How do I save an item for later?",
    answer:
      "Click the save icon on any listing. You can find your saved items from your account page.",
  },
];

export default function FAQPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#c9a7ae]">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 p-4 sm:p-8">
        <Link
          href="/support"
          className="text-sm font-semibold text-[#8c1230] hover:underline"
        >
          ← Back to Customer Support
        </Link>

        <section className="mt-4 rounded-xl bg-white px-6 py-8 shadow-sm">
          <h1 className="text-center text-2xl font-bold text-black">
            Frequently Asked Questions
          </h1>

          <div className="mt-6 flex flex-col gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-lg border border-gray-200"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg bg-[#8c1230] px-4 py-3 font-bold text-white">
                  {faq.question}
                  <span className="ml-4 text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-4 py-3 text-gray-800">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-xl bg-[#8c1230] px-6 py-6 text-center text-white shadow-sm">
          <p className="text-lg font-bold">Didn&apos;t find your answer?</p>
          <Link href="/support" className="mt-1 inline-block underline">
            Contact us
          </Link>
        </section>
      </main>
    </div>
  );
}
