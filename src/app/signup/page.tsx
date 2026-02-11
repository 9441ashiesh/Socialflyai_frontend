"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [accountType, setAccountType] = useState("");
  const [workspaceName, setWorkspaceName] = useState("");
  const [workspaceType, setWorkspaceType] = useState("multi-client");
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [touchedPassword, setTouchedPassword] = useState(false);


  // Password strength validation: min 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special char
  function validatePassword(pw: string) {
    return (
      pw.length >= 8 &&
      /[A-Z]/.test(pw) &&
      /[a-z]/.test(pw) &&
      /[0-9]/.test(pw) &&
      /[^A-Za-z0-9]/.test(pw)
    );
  }
  const isPasswordValid = validatePassword(formData.password);
  const showPasswordError = touchedPassword && !isPasswordValid;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedPassword(true);
    
    if (step === 1 && isPasswordValid) {
        setStep(2);
    } else if (step === 2) {
        setStep(3);
    } else if (step === 3) {
        // Handle final signup logic and navigate to dashboard
        console.log("Signup with:", { ...formData, accountType, workspaceName, workspaceType });
        router.push('/dashboard');
    }
  };

  return (
    <main className="h-screen w-full flex bg-background text-foreground font-sans relative overflow-hidden lg:p-4">
      {/* Green Gradient - Added at root level as per design request */}
      <div
        className="hidden lg:block absolute pointer-events-none select-none"
        style={{
          width: '531px',
          height: '531px',
          left: '982px',
          top: '30px',
          background: '#0BE27D',
          filter: 'blur(350px)',
          borderRadius: '50%',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Left Section - Image/Info Card */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10">
        {/* Background image */}
        <div className="relative h-full w-full rounded-[30px] overflow-hidden flex flex-col justify-end p-0">
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/onboarding/onboardingBG.svg"
              alt="Onboarding Background"
              fill
              className="object-cover w-full h-full"
              priority
            />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full w-full justify-center items-center">
            {/* Centered Logo */}
            <div className="absolute top-[30%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Image
                src="/assets/socialflyai_logo/socialflyai.svg"
                alt="Socialfly Logo"
                width={180}
                height={48}
                className="h-10 w-auto"
              />
            </div>

            {/* Bottom Text and Stepper */}
            <div className="absolute bottom-12 w-full px-12">
              <div className="w-full max-w-2xl mx-auto">
                <h2 className="text-4xl xl:text-5xl font-medium text-white leading-[1.15] text-left mb-8">
                  Get Started with <br />
                  <span className="font-semibold">Socialflyai</span>
                </h2>

                {/* Stepper */}
                <div className="flex gap-4 w-full">
                  {/* Step 1 */}
                  <div 
                    className={`flex-1 p-5 rounded-2xl flex flex-col gap-3 transition-all h-[140px] justify-between ${
                      step === 1 
                        ? "bg-white text-black shadow-xl opacity-100" 
                        : "bg-white/5 backdrop-blur-md border border-white/10 text-white opacity-60"
                    }`}
                  >
                    <div 
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        step === 1 ? "bg-black text-white" : "bg-white/20 text-white"
                      }`}
                    >
                      1
                    </div>
                    <span className={`text-sm xl:text-base leading-tight ${step === 1 ? "font-bold" : "font-medium"}`}>
                      Sign up your <br /> account
                    </span>
                  </div>

                  {/* Step 2 */}
                  <div 
                     className={`flex-1 p-5 rounded-2xl flex flex-col gap-3 transition-all h-[140px] justify-between ${
                      step === 2 
                        ? "bg-white text-black shadow-xl opacity-100" 
                        : "bg-white/5 backdrop-blur-md border border-white/10 text-white opacity-60"
                    }`}
                  >
                    <div 
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        step === 2 ? "bg-black text-white" : "bg-white/20 text-white"
                      }`}
                    >
                      2
                    </div>
                    <span className={`text-sm xl:text-base leading-tight ${step === 2 ? "font-bold" : "font-medium"}`}>
                      Choose a <br /> account type
                    </span>
                  </div>

                  {/* Step 3 */}
                  <div 
                    className={`flex-1 p-5 rounded-2xl flex flex-col gap-3 transition-all h-[140px] justify-between ${
                      step === 3 
                        ? "bg-white text-black shadow-xl opacity-100" 
                        : "bg-white/5 backdrop-blur-md border border-white/10 text-white opacity-60"
                    }`}
                  >
                    <div 
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        step === 3 ? "bg-black text-white" : "bg-white/20 text-white"
                      }`}
                    >
                      3
                    </div>
                    <span className={`text-sm xl:text-base leading-tight ${step === 3 ? "font-bold" : "font-medium"}`}>
                      Create your <br /> workspace
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center relative z-10 h-full px-6 py-8 lg:px-24">
        <div className="max-w-md w-full mx-auto overflow-y-auto no-scrollbar">
          {step === 1 ? (
            <>
              <h1 className="text-3xl font-semibold mb-2 text-white">Sign Up Account</h1>
              <p className="text-gray-400 mb-10 text-sm">
                Enter your personal data to create your account
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-300">
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="eg. Walter"
                      className="w-full px-4 py-3.5 bg-[#131313] border border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-xl outline-none transition-all text-sm placeholder:text-gray-600 text-white"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-300">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="eg. White"
                      className="w-full px-4 py-3.5 bg-[#131313] border border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-xl outline-none transition-all text-sm placeholder:text-gray-600 text-white"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="eg. walterwhite@gmail.com"
                    className="w-full px-4 py-3.5 bg-[#131313] border border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-xl outline-none transition-all text-sm placeholder:text-gray-600 text-white"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your Password"
                      // Conditionally apply border-red-500 if error, else standard focus ring
                      className={`w-full px-4 py-3.5 bg-[#131313] border rounded-xl outline-none transition-all text-sm placeholder:text-gray-600 text-white pr-12 ${
                        showPasswordError 
                          ? "border-red-500" 
                          : "border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50"
                      }`}
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      onBlur={() => setTouchedPassword(true)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                    >
                      <Image 
                        src="/assets/onboarding/password_hide.svg" 
                        alt="Toggle password" 
                        width={20} 
                        height={20} 
                        className={`transition-opacity ${showPassword ? "opacity-100" : "opacity-60"}`}
                      />
                    </button>
                  </div>
                  
                  {/* Error Message */}
                  {showPasswordError && (
                    <p className="text-xs text-red-500 mt-2 font-medium">
                      Password must be at least 8 characters and include uppercase, lowercase, number, and special character.
                    </p>
                  )}
                  {!showPasswordError && !isPasswordValid && !touchedPassword && (
                    <p className="text-xs text-gray-500 mt-2">
                      Password must be at least 8 characters long.
                    </p>
                  )}
                </div>

                {/* Sign Up Button */}
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-green-500 text-black font-semibold py-3.5 px-4 rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(0,213,101,0.2)] mt-4"
                >
                  Sign Up
                </button>

                {/* Divider */}
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-800"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-4  text-gray-500">Or Continue with</span>
                  </div>
                </div>

                {/* Google Button */}
                <button
                  type="button"
                  onClick={() => router.push('/dashboard')}
                  className="w-full bg-[#131313] hover:bg-[#1a1a1a] border border-transparent hover:border-gray-800 text-white font-medium py-3.5 px-4 rounded-full flex items-center justify-center gap-3 transition-all duration-200"
                >
                  <Image
                    src="/assets/onboarding/google_icon.svg"
                    alt="Google"
                    width={20}
                    height={20}
                  />
                  <span className="text-sm">Continue with Google</span>
                </button>

                {/* Login Link */}
                <div className="text-center text-sm text-gray-400 mt-6">
                  Already have an account?{" "}
                  <Link href="/login" className="text-primary hover:underline font-medium">
                    Login
                  </Link>
                </div>
              </form>
            </>
          ) : step === 2 ? (
            <>
              {/* Step 2 Content */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h1 className="text-3xl font-semibold mb-2 text-white">Choose your account type</h1>
                  <p className="text-gray-400 text-sm">Choose how you'll use Socialfly</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: 'brand', label: 'Brand / Business', icon: '/assets/onboarding/brand.svg' },
                  { id: 'agency', label: 'Agency', icon: '/assets/onboarding/agency.svg' },
                  { id: 'creator', label: 'Creator', icon: '/assets/onboarding/creator.svg' }
                ].map((type) => (
                  <div 
                    key={type.id}
                    onClick={() => setAccountType(type.id)}
                    className={`cursor-pointer w-full p-4 rounded-xl flex items-center gap-4 border transition-all duration-200 group ${
                      accountType === type.id 
                        ? "bg-[#0A2616] border-primary" 
                        : "bg-[#131313] border-transparent hover:bg-[#1a1a1a]"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0">
                      <Image src={type.icon} alt={type.label} width={20} height={20} className="w-5 h-5 text-black" />
                    </div>
                    <span className="text-white font-medium">{type.label}</span>
                  </div>
                ))}
                
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-green-500 text-black font-semibold py-3.5 px-4 rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(0,213,101,0.2)] mt-8"
                >
                  Next Step
                </button>
              </form>
            </>
          ) : step === 3 ? (
            <>
              {/* Step 3 Content - Workspace Setup */}
              <h1 className="text-3xl font-semibold mb-2 text-white">Workspace Setup</h1>
              <p className="text-gray-400 mb-8 text-sm">
                Create the space where you'll manage everything.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Workspace Name Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Choose your Workspace name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Workspace name"
                    className="w-full px-4 py-3.5 bg-[#131313] border border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-xl outline-none transition-all text-sm placeholder:text-gray-600 text-white"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                  />
                </div>

                {/* Workspace Type Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-300">
                    Workspace type
                  </label>
                  <div className="flex gap-4">
                    {[
                      { id: 'single-brand', label: 'Single brand' },
                      { id: 'multi-client', label: 'Multi-Client' }
                    ].map((type) => (
                      <div
                        key={type.id}
                        onClick={() => setWorkspaceType(type.id)}
                        className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all relative ${
                          workspaceType === type.id
                            ? 'border-primary bg-[#0A2616]'
                            : 'border-transparent bg-[#131313] hover:bg-[#1a1a1a]'
                        }`}
                      >
                        <span className="text-white font-medium">{type.label}</span>
                        {workspaceType === type.id && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Continue Button */}
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-green-500 text-black font-semibold py-3.5 px-4 rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(0,213,101,0.2)] mt-8"
                >
                  Continue
                </button>
              </form>
            </>
          ) : null}
        </div>

        {/* Top-right Skip Button */}
          <button 
            type="button" 
            onClick={() => router.push('/dashboard')} 
            className="absolute top-6 right-6 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Skip Setup
          </button>

          {/* Bottom-right Copyright */}
          <div className="absolute right-6 bottom-6 text-xs text-gray-600">
            © 2026 Socialflyai
          </div>
      </div>
    </main>
  );
}
