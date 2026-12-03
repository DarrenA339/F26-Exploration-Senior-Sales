"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignUpPage() {
  const router = useRouter();

  function signUp(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the page from reloading
    router.push("/congrats"); // go to the congrats page
  }

  const box = "w-full rounded-lg bg-gray-200 px-4 py-2 mb-3";
  const label = "block text-sm font-bold text-[#8b1a2e] mb-1";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#c9a7ae]">
      <form onSubmit={signUp} className="w-[28rem] rounded-xl bg-white p-8">
        <h1 className="mb-4 text-center text-3xl font-bold text-[#8b1a2e]">
          Senior Sales
        </h1>

        <label className={label}>Name</label>
        <div className="flex gap-2">
          <input className={box} placeholder="First Name" required />
          <input className={box} placeholder="Last Name" required />
        </div>

        <label className={label}>Birthday</label>
        <div className="flex gap-2">
          <input className={box} placeholder="Month" required />
          <input className={box} placeholder="Date" required />
          <input className={box} placeholder="Year" required />
        </div>

        <label className={label}>Email</label>
        <input className={box} placeholder="Email" type="email" required />

        <label className={label}>Mobile Number</label>
        <input className={box} placeholder="Mobile Number" type="tel" required />

        <label className={label}>Password</label>
        <input className={box} placeholder="Password" type="password" required />

        <button className="mt-2 w-full rounded-lg bg-[#8b1a2e] py-3 text-xl font-bold text-white">
          Sign Up
        </button>

        <p className="mt-2 text-xs font-semibold text-[#8b1a2e]">
          Signing up does mean that you agree with our terms and policies
        </p>

        <p className="mt-3 text-center text-xs font-semibold text-[#8b1a2e]">
          Got an account already?{" "}
          <Link href="/login" className="underline">
            Click here!
          </Link>
        </p>
      </form>
    </div>
  );
}
