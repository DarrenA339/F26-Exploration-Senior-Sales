"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  function logIn(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the page from reloading
    router.push("/congrats"); // go to the congrats page
  }

  const box = "w-full rounded-lg bg-gray-200 px-4 py-2 mb-3 text-center";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#c9a7ae]">
      <form onSubmit={logIn} className="w-96 rounded-xl bg-white p-8">
        <h1 className="mb-6 text-center text-3xl font-bold text-[#8b1a2e]">
          Senior Sales
        </h1>

        <input className={box} placeholder="Email or Phone Number" required />
        <input className={box} placeholder="Password" type="password" required />

        <button className="w-full rounded-lg bg-[#8b1a2e] py-3 text-xl font-bold text-white">
          Log In
        </button>

        <p className="mt-3 text-center text-xs font-semibold text-[#8b1a2e]">
          Don&apos;t have an account with us?{" "}
          <Link href="/signup" className="underline">
            Make an account here!
          </Link>
        </p>
      </form>
    </div>
  );
}
