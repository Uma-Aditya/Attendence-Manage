import React, { useState } from 'react';
import * as Doodles from './doodles';
import { RippleButton } from './multi-type-ripple-buttons';
import { GlowCard } from './spotlight-card';
import { ProductHighlightCard } from './product-card';
import { Bell, Calendar, Search, ChevronDown, CircuitBoard } from 'lucide-react';

export default function AttendXDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showSignOut, setShowSignOut] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-[#F2EDE4] text-[#1C2820] font-sans flex m-0 overflow-x-hidden select-none">
      
      {/* Dynamic Background Dotted Grid Texture (Covers the whole screen) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.14] z-0">
        <Doodles.DottedGridDoodle size="100%" strokeColor="#1C2820" />
      </div>

      {/* =========================================================================
          SIDEBAR
          ========================================================================= */}
      <aside className="w-[224px] bg-[#2C3E35] border-r border-[rgba(255,255,255,0.07)] flex flex-col shrink-0 relative z-30">
        {/* Sidebar Header */}
        <div className="h-[58px] px-6 border-b border-[rgba(255,255,255,0.07)] flex flex-col justify-center">
          <div className="flex items-center gap-2">
            <svg className="w-[20px] h-[20px] text-[#D9AE5C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
            </svg>
            <span className="text-[15px] font-semibold text-[#F2EDE4]">AttendX</span>
          </div>
          <span className="text-[8.5px] uppercase tracking-wider text-[rgba(242,237,228,0.4)] mt-0.5">Campus Intelligence</span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: 'M3 3h7v7H3zm11 0h7v7h-7zm0 11h7v7h-7zM3 14h7v7H3z', doodle: <Doodles.PaperPlaneDoodle size={14} className="opacity-40" /> },
            { id: 'mark-attendance', label: 'Mark Attendance', icon: 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 8v8 M8 12h8' },
            { id: 'view-records', label: 'View Records', icon: 'M3 3h18v18H3z M3 9h18 M3 15h18 M12 3v18' },
            { id: 'students', label: 'Students', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87' },
            { id: 'manage-classes', label: 'Manage Classes', icon: 'M3 3h18v18H3z M3 9h18 M9 21V9' },
            { id: 'reports', label: 'Reports', icon: 'M18 20V10 M12 20V4 M6 20v-6' },
            { id: 'alerts', label: 'Alerts', icon: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0' },
            { id: 'calendar', label: 'Calendar', icon: 'M3 4h18v18H3z M16 2v4 M8 2v4 M3 10h18' },
            { id: 'communications', label: 'Communications', icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
            { id: 'settings', label: 'Settings', icon: 'M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' },
          ].map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-[12.5px] font-medium flex items-center gap-2.5 transition-all relative overflow-hidden group ${
                  isActive 
                    ? 'text-[#D9AE5C] bg-[rgba(217,174,92,0.15)]' 
                    : 'text-[rgba(242,237,228,0.55)] hover:text-[#F2EDE4] hover:bg-[rgba(255,255,255,0.03)]'
                }`}
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={item.icon} />
                </svg>
                <span>{item.label}</span>
                {/* 3. Sidebar active menu plane icon */}
                {isActive && item.doodle && (
                  <span className="ml-auto animate-pulse text-[#D9AE5C]">{item.doodle}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer with Admin Profile and Background Doodles */}
        <div className="p-4 border-t border-[rgba(255,255,255,0.07)] flex flex-col gap-3 relative overflow-hidden">
          
          {/* 17. Sidebar Bottom Paper Plane Trail */}
          <div className="absolute -bottom-2 -left-2 rotate-[-12deg] text-[#D9AE5C]">
            <Doodles.PaperPlaneDoodle size={54} opacity={0.35} />
          </div>

          {/* 18. Sidebar Lightbulb Doodle */}
          <div className="absolute -bottom-1 -right-1 rotate-[18deg] text-[#D9AE5C]">
            <Doodles.LightbulbDoodle size={36} opacity={0.35} />
          </div>

          {/* HOD Profile Row */}
          <div 
            className="flex items-center justify-between cursor-pointer relative z-10" 
            onClick={() => setShowSignOut(!showSignOut)}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-[30px] h-[30px] rounded-full border border-[rgba(255,255,255,0.15)] flex items-center justify-center bg-[rgba(255,255,255,0.05)] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=60" 
                  alt="Dr. Arjun Sharma" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11.5px] font-semibold text-[#F2EDE4] truncate leading-tight">Dr. Arjun Sharma</span>
                <span className="text-[9px] text-[rgba(242,237,228,0.4)] leading-tight truncate">HOD - CSE Department</span>
              </div>
            </div>
            <ChevronDown className="w-3 h-3 text-[#F2EDE4] opacity-50 shrink-0 ml-1" />
          </div>

          {showSignOut && (
            <button className="relative z-10 w-full h-[32px] text-[11px] rounded-lg bg-[rgba(255,255,255,0.05)] border-none text-[#F2EDE4] hover:bg-[rgba(255,255,255,0.1)] transition-colors">
              Sign Out
            </button>
          )}
        </div>
      </aside>

      {/* =========================================================================
          MAIN CONTENT AREA
          ========================================================================= */}
      <main className="flex-1 flex flex-col min-w-0 relative z-20">
        
        {/* TOP BAR */}
        <header className="h-[58px] border-b border-[#DDD8CE] px-8 flex items-center justify-between bg-[#F2EDE4]/95 backdrop-blur-md sticky top-0 z-30">
          {/* Search bar */}
          <div className="flex items-center gap-2 bg-[#EDE8DD] border border-[#DDD8CE] rounded-lg px-3 py-1.5 w-[320px]">
            <Search className="w-4 h-4 text-[#8A8070]" />
            <input 
              type="text" 
              placeholder="Search students, classes, reports..." 
              className="bg-transparent border-none text-xs focus:outline-none w-full placeholder-[#B0A898] text-[#1C2820]"
            />
          </div>

          {/* Actions & Calendar widgets */}
          <div className="flex items-center gap-4">
            <button className="w-8 h-8 rounded-full border border-[#DDD8CE] bg-[#EDE8DD] hover:bg-[#F7F4ED] flex items-center justify-center text-[#1C2820] relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#B04040] text-[#F2EDE4] text-[9px] font-bold flex items-center justify-center">3</span>
            </button>

            <div className="flex items-center gap-2 border border-[#DDD8CE] bg-[#EDE8DD] rounded-lg px-3 py-1.5 text-xs font-medium">
              <Calendar className="w-4 h-4 text-[#C79B4A]" />
              <span className="font-mono text-[#1C2820]">Sat, 20 Jun 2026</span>
            </div>
          </div>
        </header>

        {/* CORE SCROLLABLE PANEL */}
        <div className="flex-1 p-8 overflow-y-auto relative">
          
          {/* =========================================================================
              HERO / HEADER SECTION
              ========================================================================= */}
          <div className="relative mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-[32px] font-normal text-[#1C2820] leading-tight">
                Good morning, <span className="font-serif italic font-normal text-[#C79B4A]">Admin</span> 👋
              </h1>
              <p className="text-[#8A8070] mt-1 text-[13px]">Here's what's happening across campus today</p>
            </div>

            {/* 1. Paper Plane Trail (Top Hero Area) */}
            <div className="absolute -top-2 left-64 rotate-[5deg] text-[#C79B4A]">
              <Doodles.PaperPlaneDoodle size={48} opacity={0.4} />
            </div>

            {/* 2. Graduation Cap Doodle (Top Right Corner) */}
            <div className="text-[#C79B4A] rotate-[10deg] shrink-0">
              <Doodles.GraduationCapDoodle size={56} opacity={0.45} />
            </div>
          </div>

          {/* =========================================================================
              KPI STATS ROW
              ========================================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            
            {/* 4. Students KPI Card */}
            <GlowCard glowColor="blue" customSize className="bg-[#EDE8DD] h-[135px] border border-[#DDD8CE] flex flex-col justify-between p-4 relative overflow-hidden group">
              <div className="flex justify-between items-start">
                <Doodles.StudentsDoodle size={38} className="text-[#C79B4A]" opacity={0.45} />
                {/* 8. Sparkles corner doodle */}
                <Doodles.SparklesDoodle size={16} className="text-[#C79B4A]" opacity={0.35} />
              </div>
              <div className="mt-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8A8070]">Students</span>
                <div className="font-mono text-[28px] font-bold text-[#1C2820] mt-0.5">70</div>
              </div>
              <span className="text-[10.5px] text-[#2E6B42] font-semibold flex items-center gap-1">
                <span>↗ 3.2% from last week</span>
              </span>
            </GlowCard>

            {/* 5. Sections KPI Card */}
            <GlowCard glowColor="green" customSize className="bg-[#EDE8DD] h-[135px] border border-[#DDD8CE] flex flex-col justify-between p-4 relative overflow-hidden group">
              <div className="flex justify-between items-start">
                <Doodles.BooksStackDoodle size={38} className="text-[#C79B4A]" opacity={0.45} />
                <Doodles.SparklesDoodle size={16} className="text-[#C79B4A]" opacity={0.3} />
              </div>
              <div className="mt-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8A8070]">Sections</span>
                <div className="font-mono text-[28px] font-bold text-[#1C2820] mt-0.5">3</div>
              </div>
              <span className="text-[10.5px] text-[#8A8070] font-medium">Active sections</span>
              
              {/* Campus outline doodle in bottom right */}
              <div className="absolute -bottom-1 -right-1 text-[#C79B4A] rotate-[-5deg]">
                <Doodles.CampusBuildingDoodle size={34} opacity={0.38} />
              </div>
            </GlowCard>

            {/* 6. Sessions Today KPI Card */}
            <GlowCard glowColor="orange" customSize className="bg-[#EDE8DD] h-[135px] border border-[#DDD8CE] flex flex-col justify-between p-4 relative overflow-hidden group">
              <div className="flex justify-between items-start">
                <Doodles.ClockDoodle size={34} className="text-[#C79B4A]" opacity={0.45} />
              </div>
              <div className="mt-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8A8070]">Sessions Today</span>
                <div className="font-mono text-[28px] font-bold text-[#1C2820] mt-0.5">0</div>
              </div>
              <span className="text-[10.5px] text-[#8A8070] font-medium">No sessions yet</span>

              {/* 9. Decorative Swirl clock doodle in bottom-right */}
              <div className="absolute bottom-2 right-2 text-[#C79B4A] opacity-40">
                <Doodles.ClockDoodle size={20} strokeWidth={1} opacity={0.4} />
              </div>
            </GlowCard>

            {/* 7. Overall Average KPI Card */}
            <GlowCard glowColor="blue" customSize className="bg-[#EDE8DD] h-[135px] border border-[#DDD8CE] flex flex-col justify-between p-4 relative overflow-hidden group">
              <div className="flex justify-between items-start">
                <Doodles.GoalTargetDoodle size={34} className="text-[#C79B4A]" opacity={0.45} />
                {/* Sparkles on the right */}
                <div className="text-[#C79B4A] animate-pulse">
                  <Doodles.SparklesDoodle size={20} opacity={0.45} />
                </div>
              </div>
              <div className="mt-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8A8070]">Overall Avg</span>
                <div className="font-mono text-[28px] font-bold text-[#C79B4A] mt-0.5">89.2%</div>
              </div>
              <span className="text-[10.5px] text-[#2E6B42] font-semibold">↗ 3.2% from last week</span>
            </GlowCard>
            
          </div>

          {/* =========================================================================
              MIDDLE THREE-COLUMN GRID
              ========================================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            
            {/* Column 1: Quick Actions */}
            <div className="bg-[#EDE8DD] border border-[#DDD8CE] rounded-xl p-5 relative overflow-hidden flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[12px] font-semibold text-[#1C2820] uppercase tracking-wider">Quick Actions</span>
                  <Doodles.SparklesDoodle size={14} className="text-[#C79B4A]" opacity={0.25} />
                </div>
                
                <div className="flex flex-col gap-2.5 mt-2">
                  {/* Mark Attendance (Active Green/Deep Forest) */}
                  <RippleButton variant="default" className="w-full h-[38px] flex justify-between items-center px-3.5 rounded-lg text-[#F2EDE4] bg-[#2C3E35] hover:opacity-95 transition-opacity">
                    <span className="flex items-center gap-2 text-[12.5px] font-medium">
                      <Doodles.ChecklistDoodle size={16} opacity={0.9} />
                      Mark Attendance
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#D9AE5C] animate-ping" />
                  </RippleButton>

                  {/* View Records */}
                  <RippleButton variant="hover" hoverBaseColor="#F7F4ED" className="w-full h-[38px] border border-[#DDD8CE] flex justify-between items-center px-3.5 rounded-lg text-[#1C2820] bg-[#F7F4ED] hover:bg-[#EDE8DD]">
                    <span className="flex items-center gap-2 text-[12.5px] font-medium">
                      <Doodles.OpenBookDoodle size={16} opacity={0.6} />
                      View Records
                    </span>
                    <Doodles.SparklesDoodle size={14} className="text-[#C79B4A]" opacity={0.4} />
                  </RippleButton>

                  {/* Generate Report */}
                  <RippleButton variant="hover" hoverBaseColor="#F7F4ED" className="w-full h-[38px] border border-[#DDD8CE] flex justify-between items-center px-3.5 rounded-lg text-[#1C2820] bg-[#F7F4ED] hover:bg-[#EDE8DD]">
                    <span className="flex items-center gap-2 text-[12.5px] font-medium">
                      <Doodles.DocumentDoodle size={16} opacity={0.6} />
                      Generate Report
                    </span>
                    <Doodles.SparklesDoodle size={14} className="text-[#C79B4A]" opacity={0.4} />
                  </RippleButton>

                  {/* Export Data */}
                  <RippleButton variant="hover" hoverBaseColor="#F7F4ED" className="w-full h-[38px] border border-[#DDD8CE] flex justify-between items-center px-3.5 rounded-lg text-[#1C2820] bg-[#F7F4ED] hover:bg-[#EDE8DD]">
                    <span className="flex items-center gap-2 text-[12.5px] font-medium">
                      <Doodles.FolderDoodle size={16} opacity={0.6} />
                      Export Data
                    </span>
                    <Doodles.SparklesDoodle size={14} className="text-[#C79B4A]" opacity={0.4} />
                  </RippleButton>

                  {/* Review Alerts */}
                  <RippleButton variant="hover" hoverBaseColor="#F7F4ED" className="w-full h-[38px] border border-[#DDD8CE] flex justify-between items-center px-3.5 rounded-lg text-[#1C2820] bg-[#F7F4ED] hover:bg-[#EDE8DD]">
                    <span className="flex items-center gap-2 text-[12.5px] font-medium">
                      <Doodles.BellDoodle size={16} opacity={0.6} />
                      Review Alerts
                    </span>
                    <Doodles.SparklesDoodle size={14} className="text-[#C79B4A]" opacity={0.4} />
                  </RippleButton>

                  {/* Add New Class */}
                  <RippleButton variant="hoverborder" hoverBorderEffectColor="#2C3E35" className="w-full h-[38px] border border-dashed border-[#8A8070]/40 rounded-lg text-[#8A8070] bg-transparent flex items-center justify-center gap-2 text-[12.5px] font-medium hover:border-[#1C2820] hover:text-[#1C2820]">
                    <span>+ Add New Class</span>
                  </RippleButton>
                </div>
              </div>

              {/* 11. Paper Plane Near Quick Actions */}
              <div className="absolute bottom-2 right-2 text-[#C79B4A] rotate-[10deg] pointer-events-none">
                <Doodles.PaperPlaneDoodle size={32} opacity={0.35} />
              </div>
            </div>

            {/* Column 2: Today's Classes */}
            <div className="bg-[#EDE8DD] border border-[#DDD8CE] rounded-xl p-5 relative overflow-hidden flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-1.5">
                    <Doodles.ClockDoodle size={16} className="text-[#C79B4A]" opacity={0.6} />
                    <span className="text-[12px] font-semibold text-[#1C2820] uppercase tracking-wider">Today's Classes</span>
                  </div>
                  <span className="text-[10px] text-[#8A8070] font-bold cursor-pointer hover:text-[#C79B4A]">View All</span>
                </div>

                <div className="flex flex-col">
                  {[
                    { time: '09:00 AM', name: 'Data Structures', detail: 'CSE-A · Room 201', tag: 'Ongoing', color: 'green' },
                    { time: '10:30 AM', name: 'Database Systems', detail: 'CSE-B · Room 202', tag: 'Ongoing', color: 'green' },
                    { time: '12:00 PM', name: 'Discrete Mathematics', detail: 'IT-A · Room 203', tag: 'Upcoming', color: 'yellow' },
                    { time: '01:30 PM', name: 'Operating Systems', detail: 'ECE-A · Room 204', tag: 'Upcoming', color: 'yellow' },
                    { time: '03:00 PM', name: 'Digital Electronics', detail: 'ECE-B · Room 205', tag: 'Upcoming', color: 'yellow' },
                  ].map((cls, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 border-b border-[#DDD8CE] last:border-b-0">
                      <span className="font-mono text-[10px] text-[#8A8070] w-[64px] shrink-0">{cls.time}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11.5px] font-semibold text-[#1C2820] truncate">{cls.name}</div>
                        <div className="text-[9.5px] text-[#8A8070] mt-0.5">{cls.detail}</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[8.5px] font-bold uppercase ${
                        cls.color === 'green' ? 'bg-[#2E6B42]/10 text-[#2E6B42]' : 'bg-[#C79B4A]/10 text-[#C79B4A]'
                      }`}>{cls.tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 13. Alarm Clock Doodle in bottom-right */}
              <div className="absolute -bottom-2.5 -right-2.5 text-[#C79B4A] rotate-[-5deg] pointer-events-none">
                <Doodles.ClockDoodle size={48} opacity={0.35} />
              </div>
            </div>

            {/* Column 3: Recent Alerts */}
            <div className="bg-[#EDE8DD] border border-[#DDD8CE] rounded-xl p-5 relative overflow-hidden flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-1.5">
                    <Doodles.BellDoodle size={16} className="text-[#C79B4A]" opacity={0.6} />
                    <span className="text-[12px] font-semibold text-[#1C2820] uppercase tracking-wider">Recent Alerts</span>
                  </div>
                  <span className="text-[10px] text-[#8A8070] font-bold cursor-pointer hover:text-[#C79B4A]">View All</span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-start gap-3 py-2.5 border-b border-[#DDD8CE]">
                    <div className="w-6 h-6 rounded-full bg-[#C75C3D]/10 text-[#C75C3D] flex items-center justify-center text-[10px] shrink-0 font-bold border border-[#C75C3D]/25">⚠</div>
                    <div>
                      <h4 className="text-[12px] font-medium text-[#1C2820] leading-tight">15 students have attendance below 75%</h4>
                      <p class="text-[9.5px] text-[#8A8070] mt-0.5">CSE-A &bull; 2 min ago</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 py-2.5 border-b border-[#DDD8CE]">
                    <div className="w-6 h-6 rounded-full bg-[#B04040]/10 text-[#B04040] flex items-center justify-center text-[10px] shrink-0 font-bold border border-[#B04040]/25">👤</div>
                    <div>
                      <h4 className="text-[12px] font-medium text-[#1C2820] leading-tight">3 consecutive absences detected</h4>
                      <p class="text-[9.5px] text-[#8A8070] mt-0.5">ECE-B &bull; 15 min ago</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 py-2.5">
                    <div className="w-6 h-6 rounded-full bg-[rgba(199,155,74,0.12)] text-[#C79B4A] flex items-center justify-center text-[10px] shrink-0 font-bold border border-[#C79B4A]/25">i</div>
                    <div>
                      <h4 className="text-[12px] font-medium text-[#1C2820] leading-tight">Attendance dropped in IT-B by 6%</h4>
                      <p class="text-[9.5px] text-[#8A8070] mt-0.5">1 hr ago</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 12. Lightbulb Doodle in bottom-right */}
              <div className="absolute -bottom-2 -right-2 text-[#C79B4A] rotate-[20deg] pointer-events-none">
                <Doodles.LightbulbDoodle size={48} opacity={0.35} />
              </div>
            </div>
            
          </div>

          {/* =========================================================================
              BOTTOM CHARTS ROW
              ========================================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            
            {/* Chart 1: Attendance Overview */}
            <div className="bg-[#EDE8DD] border border-[#DDD8CE] rounded-xl p-5 relative overflow-hidden flex flex-col justify-between h-[245px] shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 class="text-[13.5px] font-semibold text-[#1C2820]">Attendance Overview</h3>
                  {/* 14. Analytics Sparkle */}
                  <Doodles.SparklesDoodle size={16} className="text-[#C79B4A]" opacity={0.45} />
                </div>

                <div className="w-full h-[155px] relative">
                  <svg viewBox="0 0 460 170" className="w-full h-full">
                    {/* Gridlines */}
                    {[10, 38, 66, 94, 122, 150].map((yVal) => (
                      <line key={yVal} x1="45" y1={yVal} x2="445" y2={yVal} stroke="#DDD8CE" strokeWidth="0.8" />
                    ))}
                    
                    {/* Y-Axis Labels */}
                    {['100%', '80%', '60%', '40%', '20%', '0%'].map((lbl, idx) => (
                      <text key={idx} x="35" y={14 + idx * 28} className="text-[9.5px] font-semibold fill-[#8A8070] font-mono" textAnchor="end">{lbl}</text>
                    ))}
                    
                    {/* X-Axis Labels */}
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                      <text key={idx} x={50 + idx * 60} y="167" className="text-[10px] font-semibold fill-[#8A8070]" textAnchor="middle">{day}</text>
                    ))}
                    
                    {/* Last Week (Gold Dashed Line) */}
                    <path d="M 50 66 L 110 59 L 170 61.8 L 230 63.2 L 290 66 L 350 59 L 410 68.8" fill="none" stroke="#C79B4A" strokeWidth="1.8" strokeDasharray="4,4" strokeLinecap="round" strokeLinejoin="round"/>
                    {[
                      { cx: 50, cy: 66 }, { cx: 110, cy: 59 }, { cx: 170, cy: 61.8 },
                      { cx: 230, cy: 63.2 }, { cx: 290, cy: 66 }, { cx: 350, cy: 59 }, { cx: 410, cy: 68.8 }
                    ].map((pt, i) => (
                      <circle key={i} cx={pt.cx} cy={pt.cy} r="3.5" fill="#F7F4ED" stroke="#C79B4A" strokeWidth="1.8" />
                    ))}
                    
                    {/* This Week (Forest Green Solid Line) */}
                    <path d="M 50 52 L 110 63.2 L 170 31 L 230 32.4 L 290 38 L 350 59 L 410 38" fill="none" stroke="#2E6B42" strokeWidth="2.2" strokeLinecap="round" stroke-linejoin="round" />
                    {[
                      { cx: 50, cy: 52 }, { cx: 110, cy: 63.2 }, { cx: 170, cy: 31 },
                      { cx: 230, cy: 32.4 }, { cx: 290, cy: 38 }, { cx: 350, cy: 59 }, { cx: 410, cy: 38 }
                    ].map((pt, i) => (
                      <circle key={i} cx={pt.cx} cy={pt.cy} r="3.5" fill="#2E6B42" stroke="#F7F4ED" strokeWidth="1.5" />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-4 text-[10.5px] text-[#8A8070] font-semibold">
                <span className="flex items-center gap-1.5"><span className="w-3.5 h-[2.5px] rounded bg-[#2E6B42] inline-block"></span> This Week</span>
                <span className="flex items-center gap-1.5"><span className="w-3.5 h-[2.5px] rounded border-t-2 border-dashed border-[#C79B4A] inline-block"></span> Last Week</span>
              </div>
            </div>

            {/* Chart 2: Top Sections */}
            <div className="bg-[#EDE8DD] border border-[#DDD8CE] rounded-xl p-5 relative overflow-hidden flex flex-col justify-between h-[245px] shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-[13.5px] font-semibold text-[#1C2820]">Top Sections</h3>
                  {/* 15. Paper Plane Near Top Sections */}
                  <div className="text-[#C79B4A] rotate-[-5deg]">
                    <Doodles.PaperPlaneDoodle size={18} opacity={0.75} />
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 mt-2">
                  {[
                    { name: 'CSE-A', value: 92, progressWidth: '92%', colorBg: 'bg-[#2C3E35]' },
                    { name: 'ECE-A', value: 89, progressWidth: '89%', colorBg: 'bg-[#2E6B42]' },
                    { name: 'IT-A', value: 85, progressWidth: '85%', colorBg: 'bg-[#D9AE5C]' },
                    { name: 'CSE-B', value: 82, progressWidth: '82%', colorBg: 'bg-[#D9AE5C]' },
                    { name: 'ECE-B', value: 78, progressWidth: '78%', colorBg: 'bg-[#C75C3D]' },
                  ].map((sec, i) => (
                    <div key={i} className="flex items-center justify-between text-[11.5px] font-semibold">
                      <span className="w-[45px] text-[#1C2820]">{sec.name}</span>
                      <div className="flex-1 mx-3 h-1.5 rounded bg-[#DDD8CE]/40 overflow-hidden">
                        <div className={`h-full rounded ${sec.colorBg}`} style={{ width: sec.progressWidth }}></div>
                      </div>
                      <span className="w-[30px] text-right text-[#1C2820]">{sec.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chart 3: Average by Year */}
            <div className="bg-[#EDE8DD] border border-[#DDD8CE] rounded-xl p-5 relative overflow-hidden flex flex-col justify-between h-[245px] shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-[13.5px] font-semibold text-[#1C2820]">Average by Year</h3>
                  {/* 16. Graduation Cap Near Average By Year */}
                  <div className="text-[#C79B4A] rotate-[10deg] relative z-10">
                    <Doodles.GraduationCapDoodle size={24} opacity={0.75} />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 gap-2">
                  {/* Donut Chart */}
                  <div className="relative w-[110px] h-[110px] shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 160 160" className="w-full h-full">
                      <g transform="rotate(-90 80 80)">
                        {/* 1st Year (Teal) */}
                        <circle cx="80" cy="80" r="50" fill="none" stroke="#2C3E35" strokeWidth="15" strokeDasharray="74.5 239.66" strokeDashoffset="0" strokeLinecap="round"/>
                        {/* 2nd Year (Success Green) */}
                        <circle cx="80" cy="80" r="50" fill="none" stroke="#2E6B42" strokeWidth="15" strokeDasharray="74.5 239.66" strokeDashoffset="-78.54" strokeLinecap="round"/>
                        {/* 3rd Year (Gold) */}
                        <circle cx="80" cy="80" r="50" fill="none" stroke="#D9AE5C" strokeWidth="15" strokeDasharray="74.5 239.66" strokeDashoffset="-157.08" strokeLinecap="round"/>
                        {/* 4th Year (Coral) */}
                        <circle cx="80" cy="80" r="50" fill="none" stroke="#C75C3D" strokeWidth="15" strokeDasharray="74.5 239.66" strokeDashoffset="-235.62" strokeLinecap="round"/>
                      </g>
                    </svg>
                    
                    {/* Inside Text */}
                    <div className="absolute text-center flex flex-col justify-center">
                      <span className="font-mono text-[16px] font-bold text-[#1C2820] leading-none">89.2%</span>
                      <span className="text-[8px] text-[#8A8070] mt-0.5 leading-none">Overall Avg</span>
                    </div>
                  </div>
                  
                  {/* Donut Legend */}
                  <div className="flex flex-col gap-1.5 text-[11px] font-semibold text-[#1C2820] shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#2C3E35] inline-block"></span>
                      <span className="text-[#8A8070] font-medium">1st Year</span>
                      <span className="font-mono ml-auto text-xs">88.1%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#2E6B42] inline-block"></span>
                      <span className="text-[#8A8070] font-medium">2nd Year</span>
                      <span className="font-mono ml-auto text-xs">89.2%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#D9AE5C] inline-block"></span>
                      <span className="text-[#8A8070] font-medium">3rd Year</span>
                      <span className="font-mono ml-auto text-xs">90.5%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#C75C3D] inline-block"></span>
                      <span className="text-[#8A8070] font-medium">4th Year</span>
                      <span className="font-mono ml-auto text-xs">87.3%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>

          {/* =========================================================================
              HARDWARE DEMO AREA (Shows the ProductHighlightCard component usage)
              ========================================================================= */}
          <div className="bg-[#EDE8DD] border border-[#DDD8CE] rounded-xl p-6 mb-8 flex flex-col md:flex-row gap-8 items-center justify-between shadow-sm relative overflow-hidden">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#C79B4A]">Hardware Integration</span>
              <h2 className="text-xl font-bold text-[#1C2820]">Campus IoT Coordinator Node</h2>
              <p className="text-xs text-[#8A8070] leading-relaxed">
                Interact with the 3D-tilt enabled device card below to register class terminal coordinates. The device runs on low-frequency active bands to broadcast presence logs directly to the Supabase endpoint.
              </p>
            </div>
            <div className="shrink-0 relative z-10">
              <ProductHighlightCard
                category="Electronic"
                categoryIcon={<CircuitBoard className="h-4 w-4" />}
                title="Connectors"
                description="Fast charging and reliable connection for all your devices. Compact, durable, and ready for everyday use."
                imageSrc="https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-b3aKXmNboBC5A2lhRgyEeUYJMuII0v.png&w=320&q=75"
                imageAlt="White USB-C cable"
                className="bg-[#F7F4ED] border border-[#DDD8CE]"
              />
            </div>
          </div>

          {/* =========================================================================
              FOOTER
              ========================================================================= */}
          <footer className="mt-8 pt-4 border-t border-[#DDD8CE] flex items-center justify-between text-[11px] text-[#8A8070] font-medium w-full relative z-10">
            <span>&copy; 2026 AttendX. All rights reserved.</span>
            
            {/* 19. Footer Heart Doodle */}
            <div className="text-[#C75C3D] scale-110">
              <Doodles.SparklesDoodle size={14} opacity={0.75} />
            </div>

            <div className="flex gap-3">
              <span className="cursor-pointer hover:text-[#C79B4A]">Privacy Policy</span>
              <span className="opacity-30">|</span>
              <span className="cursor-pointer hover:text-[#C79B4A]">Terms of Service</span>
              <span className="opacity-30">|</span>
              <span className="cursor-pointer hover:text-[#C79B4A]">Help & Support</span>
            </div>
          </footer>
          
        </div>
      </main>
    </div>
  );
}
