"use client";

import React, { useState } from "react";
import Image from "next/image";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
  const [publishNow, setPublishNow] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-[800px] bg-[#0A0A0A] border border-[#222] rounded-3xl p-6 shadow-2xl relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-white">Create New Post</h2>
            <p className="text-xs text-gray-500 mt-1">
              Draft and schedule your content across all platforms
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Image
              src="/assets/dashboard/close_gray.svg"
              alt="Close"
              width={14}
              height={14}
            />
          </button>
        </div>

        {/* Connected Platforms */}
        <div className="mb-6">
          <h3 className="text-xs text-gray-400 mb-3">Connected Platforms</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {/* Active (Instagram) */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[#0A2616] border border-primary rounded-lg cursor-pointer min-w-max">
              <Image src="/assets/applogos/instagram.svg" alt="IG" width={16} height={16} />
              <span className="text-xs font-medium text-white">Instagram</span>
            </div>

            {/* Inactive (X) */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[#111] border border-[#222] rounded-lg cursor-pointer min-w-max hover:bg-[#1a1a1a]">
              <Image src="/assets/applogos/x.svg" alt="X" width={14} height={14} className="text-white bg-white rounded-full p-[1px]" />
               <span className="text-xs font-medium text-gray-300">X (Twitter)</span>
            </div>

            {/* Inactive (LinkedIn) */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[#111] border border-[#222] rounded-lg cursor-pointer min-w-max hover:bg-[#1a1a1a]">
              <Image src="/assets/applogos/linkedin.svg" alt="LI" width={16} height={16} />
              <span className="text-xs font-medium text-gray-300">LinkedIn</span>
            </div>

            {/* Inactive (Facebook) */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[#111] border border-[#222] rounded-lg cursor-pointer min-w-max hover:bg-[#1a1a1a]">
               <Image src="/assets/applogos/facebook.svg" alt="FB" width={16} height={16} />
               <span className="text-xs font-medium text-gray-300">Facebook</span>
            </div>
            
            {/* Repeat for visual completeness */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[#111] border border-[#222] rounded-lg cursor-pointer min-w-max hover:bg-[#1a1a1a]">
               <Image src="/assets/applogos/linkedin.svg" alt="LI" width={16} height={16} />
               <span className="text-xs font-medium text-gray-300">LinkedIn</span>
            </div>
          </div>
        </div>

        {/* Content Area Grid */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Media Content - Dropzone */}
          <div>
            <h3 className="text-xs text-gray-400 mb-2">Media Content</h3>
            <div className="border border-dashed border-[#333] bg-[#0F0F0F] rounded-2xl h-[220px] flex flex-col items-center justify-center text-center p-6 hover:border-primary/50 transition-colors cursor-pointer group">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(0,213,101,0.3)]">
                <Image src="/assets/dashboard/upload.svg" alt="Upload" width={18} height={18} />
              </div>
              <p className="text-sm text-gray-400 mb-1 group-hover:text-white transition-colors">
                Drop your files here or browse
              </p>
              <p className="text-[10px] text-gray-600">
                jpeg, mp4n, png - Up to 500 MB
              </p>
            </div>
          </div>

          {/* Post Content - Text Area */}
          <div className="flex flex-col h-full">
            <h3 className="text-xs text-gray-400 mb-2">Post Content</h3>
            <div className="flex-1 bg-[#0F0F0F] border border-[#222] rounded-2xl p-4 flex flex-col">
              <textarea
                placeholder="What's on your mind?"
                className="w-full h-full bg-transparent resize-none outline-none text-xs text-white placeholder:text-gray-600 leading-relaxed"
                defaultValue="This week we'll be exploring another side of Kyoto and doing day trips to lesser-known areas of Kyoto! We'll be visiting Miyama's thatched village, Kayabuki no Sato & Japan's matcha city, Uji!"
              />
            </div>
          </div>
        </div>

        {/* AI Studio & Actions */}
        <div className="flex items-center justify-between mb-6">
          {/* AI Button */}
          <button className="flex-1 max-w-[48%] bg-primary hover:bg-green-500 text-black font-semibold h-12 rounded-xl flex items-center justify-between px-4 transition-all">
            <div className="flex items-center gap-2">
              <Image src="/assets/dashboard/aiGen_black.svg" alt="AI" width={18} height={18} />
              <div className="text-left">
                <div className="text-xs font-bold">Generate with AI Studio</div>
                <div className="text-[9px] font-medium opacity-80">Prompt to post feature</div>
              </div>
            </div>
            <Image src="/assets/dashboard/arrow.svg" alt="Go" width={12} height={12} className="-rotate-90" />
          </button>
          
          {/* Editor Toolbar */}
          <div className="flex-1 max-w-[48%] bg-[#0F0F0F] border border-[#222] h-12 rounded-xl flex items-center px-4 justify-between">
            <div className="flex items-center gap-4">
               <button className="opacity-60 hover:opacity-100 transition-opacity">
                 <Image src="/assets/dashboard/emojis.svg" alt="Emoji" width={16} height={16} />
               </button>
               <button className="opacity-60 hover:opacity-100 transition-opacity">
                 <Image src="/assets/dashboard/@.svg" alt="Mention" width={16} height={16} />
               </button>
               <button className="opacity-60 hover:opacity-100 transition-opacity">
                 <Image src="/assets/dashboard/hashtag.svg" alt="Hash" width={14} height={14} />
               </button>
            </div>
            <button className="text-[10px] text-primary hover:text-green-400 flex items-center gap-1.5 font-medium">
               <Image src="/assets/dashboard/aiGen_green.svg" alt="AI" width={12} height={12} />
               Apply Hashtag Suggestions
            </button>
          </div>
        </div>

        {/* Footer actions */}
        <div className="bg-[#111] rounded-2xl p-2.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
             {/* Publish Toggle */}
             <div 
               className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-white/5"
               onClick={() => setPublishNow(!publishNow)}
             >
                <div className={`w-10 h-6 rounded-full p-1 transition-colors ${publishNow ? 'bg-primary' : 'bg-[#333]'}`}>
                   <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform ${publishNow ? 'translate-x-4' : ''}`} />
                </div>
                <span className={`text-xs font-medium ${publishNow ? 'text-white' : 'text-gray-400'}`}>Publish Now</span>
             </div>
             
             {/* Date Picker */}
             <div className="flex items-center gap-2 bg-[#1A1A1A] px-3 py-2 rounded-lg border border-[#333]">
                <Image src="/assets/dashboard/calender.svg" alt="Date" width={14} height={14} className="opacity-70" />
                <span className="text-xs text-gray-300 font-medium">Feb 08 ,2026</span>
             </div>

             {/* Time Picker */}
             <div className="flex items-center gap-2 bg-[#1A1A1A] px-3 py-2 rounded-lg border border-[#333]">
                <Image src="/assets/dashboard/clock.svg" alt="Time" width={14} height={14} className="opacity-70" />
                <span className="text-xs text-gray-300 font-medium">10:30 AM</span>
             </div>
          </div>

          <button className="bg-primary hover:bg-green-500 text-black px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all">
             <Image src="/assets/dashboard/send.svg" alt="Send" width={14} height={14} />
             Schedule Post
          </button>
        </div>

      </div>
    </div>
  );
}
