import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 pb-20 gap-16 sm:p-20 font-sans bg-background text-foreground">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start max-w-4xl w-full">
        <Image
          className=""
          src="/assets/socialflyai_logo/socialflyai.svg"
          alt="Socialfly logo"
          width={180}
          height={38}
          priority
        />
        <h1 className="text-4xl font-bold text-center sm:text-left">
          Welcome to Socialflyai
        </h1>
        <p className="text-lg text-center sm:text-left max-w-2xl text-gray-400">
          The one-stop application for all social media application management.
        </p>

        <div className="flex gap-4 items-center flex-col sm:flex-row w-full sm:w-auto">
          <Link
            className="rounded-full border border-solid border-transparent transition-all flex items-center justify-center bg-primary text-black gap-2 hover:bg-green-500 text-sm sm:text-base h-10 sm:h-12 px-8 font-bold w-full sm:w-auto shadow-[0_0_20px_rgba(0,213,101,0.2)]"
            href="/login"
          >
            Go to Login
          </Link>
          <Link
            className="rounded-full border border-solid border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-8 w-full sm:w-auto"
            href="/signup"
          >
            Sign up
          </Link>
        </div>
      </main>
    </div>
  );
}
