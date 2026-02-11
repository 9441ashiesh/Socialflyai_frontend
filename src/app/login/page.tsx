"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just navigate to dashboard without validation
    router.push('/dashboard');
  };

  return (
    <main className="min-h-screen w-full flex bg-background text-foreground font-sans relative overflow-hidden">
      {/* Left Section - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center relative z-10 min-h-screen">
        {/* Logo + Form Container Aligned */}
        <div className="max-w-md w-full mx-auto flex flex-col justify-center">
          {/* Logo */}
          <div className="mb-12">
            <Image
              src="/assets/socialflyai_logo/logo_allwhite.svg"
              alt="Socialfly Logo"
              width={150}
              height={40}
              className="w-auto h-8"
              priority
            />
          </div>

          {/* Form Container */}
          <h1 className="text-4xl font-semibold mb-2 text-white">Log in</h1>
          <p className="text-gray-400 mb-8 text-sm">
            Welcome back! Please enter your email
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-200">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="eg. walterwhite@gmail.com"
                className="w-full px-4 py-3 bg-[#131313] border border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-xl outline-none transition-all text-sm placeholder:text-gray-600"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-200">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 bg-[#131313] border border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-xl outline-none transition-all text-sm placeholder:text-gray-600 pr-10"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  <Image 
                    src="/assets/onboarding/password_hide.svg" 
                    alt="Hide password" 
                    width={20} 
                    height={20} 
                  />
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-xs text-gray-400 hover:text-white transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-primary hover:bg-green-500 text-black font-semibold py-3 px-4 rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(0,213,101,0.2)]"
            >
              Log in
            </button>

            {/* Divider */}
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-800"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-4 text-gray-500">Or Continue with</span>
              </div>
            </div>

            {/* Google Button */}
            <button
              type="button"
              onClick={() => router.push('/dashboard')}
              className="w-full bg-[#131313] hover:bg-[#1a1a1a] border border-transparent hover:border-gray-800 text-white font-medium py-3 px-4 rounded-full flex items-center justify-center gap-3 transition-all duration-200"
            >
              <Image
                src="/assets/onboarding/google_icon.svg"
                alt="Google"
                width={20}
                height={20}
              />
              <span className="text-sm">Continue with Google</span>
            </button>

            {/* Signup Link */}
            <div className="text-center text-sm text-gray-400 mt-6">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary hover:underline font-medium">
                Signup
              </Link>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-12 text-xs text-gray-600 max-w-md w-full mx-auto">
          © 2026 Socialfly
        </div>
      </div>

      {/* Green Glow Gradient - Absolutely positioned behind right section */}
      <div
        className="hidden lg:block pointer-events-none select-none absolute"
        style={{
          width: '531px',
          height: '531px',
          left: '982px',
          top: '30px',
          background: '#0BE27D',
          filter: 'blur(350px)',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Right Section - Image & Slider */}
      <div className="hidden lg:block lg:w-1/2 relative p-4 pl-0 z-10">
        <div className="relative h-full w-full rounded-3xl overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/onboarding/onboardingBG.svg"
              alt="Onboarding Background"
              fill
              className="object-contain mx-auto h-full w-auto"
              priority
            />
          </div>

          {/* Content Overlay */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center p-12">
            <div className="flex-1 flex justify-center items-center">
              <Image
                src="/assets/socialflyai_logo/socialflyai.svg"
                alt="Socialfly AI"
                width={280}
                height={80}
                className="w-auto h-16 drop-shadow-2xl"
              />
            </div>

            {/* Slider Indicators */}
            <div className="flex gap-2 w-full max-w-md mb-8">
              <div className="h-1.5 flex-1 bg-white rounded-full"></div>
              <div className="h-1.5 flex-1 bg-white/30 rounded-full"></div>
              <div className="h-1.5 flex-1 bg-white/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
