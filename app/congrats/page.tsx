import Link from "next/link";

export default function CongratsPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#c9a7ae] p-4">
      <div className="w-full max-w-md rounded-xl bg-white px-8 py-10 text-center shadow-md">
        <div className="mb-4 text-5xl">🎉</div>
        <h1 className="mb-2 text-3xl font-bold text-[#8b1a2e]">Congrats!</h1>
        <p className="mb-6 text-gray-700">You&apos;re logged in to Senior Sales.</p>
        <Link
          href="/"
          className="inline-block w-full rounded-lg bg-[#8b1a2e] py-3 text-lg font-bold text-white hover:bg-[#6e1424]"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}
