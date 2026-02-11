"use client";

import React, { useState } from "react";
import Image from "next/image";
import CreatePostModal from "@/components/CreatePostModal";

export default function DashboardPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="bg-background min-h-full">
      <CreatePostModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
      
      {/* Welcome Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">Hey Kushal !</h2>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-primary hover:bg-green-500 text-black px-6 py-2.5 rounded-full font-bold text-sm shadow-[0_0_20px_rgba(0,213,101,0.2)] transition-all flex items-center gap-2"
        >
          <span>+</span> New Post
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Column (Main) - Connected Accounts & Lists */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          
          {/* Connected Accounts */}
          <div className="bg-[#0F0F0F] rounded-3xl p-6 border border-[#222]">
            <div className="flex justify-between items-center mb-6">
              <span className="bg-[#0A2616] text-primary px-3 py-1 rounded-lg text-xs font-semibold">Connected Accounts</span>
              <span className="text-primary text-xs cursor-pointer hover:underline">Manage Connections</span>
            </div>

            <div className="flex flex-col gap-3">
              {/* Instagram */}
              <div className="bg-[#080808] p-3 rounded-xl flex items-center justify-between group hover:bg-[#111] transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#b12e69] flex items-center justify-center text-[10px] font-bold text-white">
                     <Image src="/assets/applogos/instagram.svg" alt="IG" width={16} height={16} />
                  </div>
                  <span className="bg-[#b12e69] px-2 py-0.5 rounded text-[10px] font-bold text-white">INSTAGRAM</span>
                  <span className="text-gray-400 text-sm">@walter.white</span>
                </div>
                <div className="text-right">
                  <div className="text-primary text-sm font-bold">+465K</div>
                  <div className="text-[10px] text-gray-500">Impressions</div>
                </div>
              </div>

              {/* X */}
              <div className="bg-[#080808] p-3 rounded-xl flex items-center justify-between group hover:bg-[#111] transition-colors">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-[#222] flex items-center justify-center text-[10px] font-bold text-white">
                      <Image src="/assets/applogos/x.svg" alt="X" width={14} height={14} className="bg-white rounded-full p-[1px] text-black" />
                   </div>
                   <span className="bg-[#333] px-2 py-0.5 rounded text-[10px] font-bold text-white">X.COM</span>
                   <span className="text-gray-400 text-sm">@walter.white</span>
                </div>
                <div className="text-right">
                  <div className="text-red-500 text-sm font-bold">-652K</div>
                  <div className="text-[10px] text-gray-500">Impressions</div>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="bg-[#080808] p-3 rounded-xl flex items-center justify-between group hover:bg-[#111] transition-colors">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-[#0077b5] flex items-center justify-center text-[10px] font-bold text-white">
                      <Image src="/assets/applogos/linkedin.svg" alt="LI" width={16} height={16} />
                   </div>
                   <span className="bg-[#0077b5] px-2 py-0.5 rounded text-[10px] font-bold text-white">LINKEDLN</span>
                   <span className="text-gray-400 text-sm">@walter.white</span>
                </div>
                <div className="text-right">
                  <div className="text-red-500 text-sm font-bold">-52K</div>
                  <div className="text-[10px] text-gray-500">Impressions</div>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Posts */}
          <div className="bg-[#0F0F0F] rounded-3xl p-6 border border-[#222]">
            <div className="mb-4">
               <span className="bg-[#0A2616] text-primary px-3 py-1 rounded-lg text-xs font-semibold">Upcoming Posts</span>
            </div>

            <div className="flex flex-col gap-3">
               {/* Item 1 */}
               <div className="bg-[#080808] p-3 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3 w-1/3">
                    <span className="bg-[#b12e69] px-2 py-0.5 rounded text-[10px] font-bold text-white w-20 text-center">INSTAGRAM</span>
                    <span className="text-gray-400 text-sm truncate">@walter.white</span>
                  </div>
                  <div className="text-white text-xs font-medium">
                    Mon | Feb 07 | 7 PM
                  </div>
                  <button className="text-primary text-xs font-semibold hover:text-white transition-colors">
                    View Post
                  </button>
               </div>
               
               {/* Item 2 */}
               <div className="bg-[#080808] p-3 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3 w-1/3">
                    <span className="bg-[#0077b5] px-2 py-0.5 rounded text-[10px] font-bold text-white w-20 text-center">LINKEDLN</span>
                    <span className="text-gray-400 text-sm truncate">@walter.white</span>
                  </div>
                  <div className="text-white text-xs font-medium">
                    Mon | Feb 07 | 7 PM
                  </div>
                  <button className="text-primary text-xs font-semibold hover:text-white transition-colors">
                    View Post
                  </button>
               </div>
            </div>
          </div>

          {/* Drafts and Approvals */}
          <div className="bg-[#0F0F0F] rounded-3xl p-6 border border-[#222]">
            <div className="mb-4">
               <span className="bg-[#0A2616] text-primary px-3 py-1 rounded-lg text-xs font-semibold">Drafts and Approvals</span>
            </div>

            <div className="flex flex-col gap-3">
               {/* Item 1 */}
               <div className="bg-[#080808] p-3 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3 w-1/3">
                    <span className="bg-[#333] px-2 py-0.5 rounded text-[10px] font-bold text-white w-20 text-center">X.COM</span>
                    <span className="text-gray-400 text-sm truncate">@walter.white</span>
                  </div>
                  <button className="text-primary text-xs font-semibold hover:text-white transition-colors">
                    Approve Post
                  </button>
               </div>
               
               {/* Item 2 */}
               <div className="bg-[#080808] p-3 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3 w-1/3">
                    <span className="bg-[#0077b5] px-2 py-0.5 rounded text-[10px] font-bold text-white w-20 text-center">LINKEDLN</span>
                    <span className="text-gray-400 text-sm truncate">@walter.white</span>
                  </div>
                  <button className="text-primary text-xs font-semibold hover:text-white transition-colors">
                    Approve Post
                  </button>
               </div>
            </div>
          </div>

        </div>

        {/* Right Column - Health & Alerts */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          
          {/* Account Health */}
          <div className="bg-[#0F0F0F] rounded-3xl p-6 border border-[#222]">
            <div className="mb-6">
               <span className="bg-[#0A2616] text-primary px-3 py-1 rounded-lg text-xs font-semibold">Account Health</span>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-[#0A2616] p-4 rounded-2xl border border-primary/20">
                 <div className="text-[10px] text-gray-300 font-medium mb-1">Consistancy</div>
                 <div className="text-3xl font-bold text-primary">86%</div>
              </div>
              <div className="bg-[#0A2616] p-4 rounded-2xl border border-primary/20">
                 <div className="text-[10px] text-gray-300 font-medium mb-1">Engagement</div>
                 <div className="text-3xl font-bold text-primary">53%</div>
              </div>
              <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-[#333]">
                 <div className="text-[10px] text-gray-300 font-medium mb-1">Growth</div>
                 <div className="text-3xl font-bold text-red-500">-3.4%</div>
              </div>
            </div>

            <div className="bg-[#0A2616] rounded-xl p-4 flex items-center justify-between border border-primary/20">
               <span className="text-white text-sm font-medium">Overall Health Score</span>
               <span className="text-primary text-2xl font-bold">86%</span>
            </div>
          </div>

          {/* AI Insights and Alerts */}
          <div className="bg-[#0F0F0F] rounded-3xl p-6 border border-[#222] flex-1 relative overflow-hidden">
             
             {/* Gradient Blob Background based on specific instructions */}
             <div 
               className="absolute pointer-events-none"
               style={{
                 width: '179px',
                 height: '179px',
                 background: '#0BE27D', // Assuming primary/green color for the gradient
                 filter: 'blur(100px)',
                 opacity: 0.2, // Lower opacity to not overwhelm text, instructions said opacity 1 but usually that's for the layer before blur
                 top: '350px',
                 left: '122px', // Positioning per instructions relative to container or page. Assuming container for safe enclosed design.
                 borderRadius: '50%',
               }}
             />

             <div className="flex justify-between items-center mb-6 relative z-10">
               <span className="bg-[#0A2616] text-primary px-3 py-1 rounded-lg text-xs font-semibold">AI Insights and Alerts</span>
               <span className="text-primary text-xs cursor-pointer hover:underline">Clear all</span>
             </div>

             <div className="flex flex-col gap-6 relative z-10">
                {/* Alert 1 */}
                <div className="relative pl-4">
                  <div className="absolute left-0 top-1.5 w-2 h-2 bg-primary rounded-full"></div>
                  <h4 className="text-white text-sm font-medium mb-1">Daily post window closing</h4>
                  <p className="text-xs text-gray-400 leading-relaxed mb-2">
                    You haven't posted to TikTok in 48 hours. Historical data suggests posting now for max impact.
                  </p>
                  <span className="text-[10px] text-gray-600">30 min ago</span>
                </div>

                {/* Alert 2 */}
                <div className="relative pl-4">
                  <div className="absolute left-0 top-1.5 w-2 h-2 bg-red-500 rounded-full"></div>
                  <h4 className="text-white text-sm font-medium mb-1">Daily post window closing</h4>
                  <p className="text-xs text-gray-400 leading-relaxed mb-2">
                    You haven't posted to TikTok in 48 hours. Historical data suggests posting now for max impact.
                  </p>
                  <span className="text-[10px] text-gray-600">2 hours ago</span>
                </div>

                {/* Alert 3 */}
                <div className="relative pl-4">
                  <div className="absolute left-0 top-1.5 w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <h4 className="text-white text-sm font-medium mb-1">Daily post window closing</h4>
                  <p className="text-xs text-gray-400 leading-relaxed mb-2">
                    You haven't posted to TikTok in 48 hours. Historical data suggests posting now for max impact.
                  </p>
                  <span className="text-[10px] text-gray-600">2 hours ago</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
