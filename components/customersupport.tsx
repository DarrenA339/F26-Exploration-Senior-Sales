import Link from "next/link";

export default function CustomerSupport() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-8">
      <section className="rounded-xl bg-white px-6 py-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-black sm:text-3xl">
          Have A Question?
          <br />
          Click Here For Frequently Asked Questions!
        </h1>
        <Link
          href="/faq"
          className="mx-auto mt-6 block w-full max-w-md rounded-lg bg-[#8c1230] py-3 text-2xl font-bold text-white hover:bg-[#6e0e26]"
        >
          FAQ
        </Link>
      </section>

      <section className="rounded-xl bg-[#8c1230] px-6 py-8 text-center text-white shadow-sm">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Still Have Unanswered Questions?
        </h2>
        <p className="mt-3 text-2xl font-bold sm:text-3xl">Contact us!</p>
        <p className="mt-3 text-xl font-bold sm:text-3xl">
          <a href="tel:000-000-0000" className="hover:underline">
            000-000-0000
          </a>{" "}
          |{" "}
          <a
            href="mailto:seniorsales@mail.sales.net"
            className="break-all hover:underline"
          >
            seniorsales@mail.sales.net
          </a>
        </p>
      </section>
    </div>
  );
}
