export default function CampusTicker() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none select-none border-t border-[#CECCC4]/90 shadow-[0_-6px_24px_rgba(20,20,19,0.06)]"
      aria-hidden="true"
    >
      <div
        className="campus-scene !h-[104px] sm:!h-[132px]"
        style={{ marginBottom: 0, borderBottom: 'none' }}
      >
        {/* Drifting Clouds */}
        <div className="campus-cloud hidden sm:block" style={{ top: '12px' }}>
          <svg width="68" height="24" viewBox="0 0 78 28" fill="none">
            <path d="M16 24H64C70 24 74 20 74 15C74 10.5 70.5 7 66 7C64.5 3 60.5 0 55.5 0C49.5 0 44.5 4.5 44 10C42 8.5 39.5 7.5 36.5 7.5C30 7.5 25 12 24.5 18C22 16.5 19 16 16 16C10.5 16 6 19.5 6 23.5C6 23.8 11 24 16 24Z" fill="#FFFFFF" opacity="0.85" />
          </svg>
        </div>
        <div className="campus-cloud c2 hidden sm:block" style={{ top: '20px' }}>
          <svg width="52" height="20" viewBox="0 0 78 28" fill="none">
            <path d="M16 24H64C70 24 74 20 74 15C74 10.5 70.5 7 66 7C64.5 3 60.5 0 55.5 0C49.5 0 44.5 4.5 44 10C42 8.5 39.5 7.5 36.5 7.5C30 7.5 25 12 24.5 18C22 16.5 19 16 16 16C10.5 16 6 19.5 6 23.5C6 23.8 11 24 16 24Z" fill="#FFFFFF" opacity="0.7" />
          </svg>
        </div>

        <div className="campus-grass" style={{ bottom: '32px', height: '14px' }} />

        {/* 3D Isometric School Building (Left) */}
        <div className="school-building" style={{ bottom: '24px', left: '16px' }}>
          <svg className="w-[108px] h-[82px] sm:w-[136px] sm:h-[104px]" viewBox="0 0 185 140" fill="none">
            <defs>
              <linearGradient id="wallFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#ECEAE2" />
              </linearGradient>
              <linearGradient id="wallSide" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D7D3C7" />
                <stop offset="100%" stopColor="#BEB9AA" />
              </linearGradient>
              <linearGradient id="roofGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D4743B" />
                <stop offset="100%" stopColor="#9A481B" />
              </linearGradient>
              <radialGradient id="treeGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#40916C" />
                <stop offset="100%" stopColor="#1B4332" />
              </radialGradient>
            </defs>
            <ellipse cx="22" cy="134" rx="14" ry="4" fill="rgba(0,0,0,0.18)" />
            <rect x="20" y="106" width="5" height="28" rx="2" fill="#5C4033" />
            <circle cx="22" cy="94" r="17" fill="url(#treeGrad)" />
            <circle cx="15" cy="99" r="10" fill="#2D6A4F" opacity="0.6" />
            <polygon points="142,48 168,60 168,136 142,136" fill="url(#wallSide)" stroke="#141413" strokeWidth="1.4" strokeLinejoin="round" />
            <polygon points="90,20 148,48 168,60 112,31" fill="#7C3813" stroke="#141413" strokeWidth="1.4" strokeLinejoin="round" />
            <rect x="38" y="48" width="104" height="88" fill="url(#wallFront)" stroke="#141413" strokeWidth="1.6" />
            <polygon points="30,48 90,20 150,48" fill="url(#roofGrad)" stroke="#141413" strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="74" y="6" width="32" height="24" rx="2" fill="#FFFFFF" stroke="#141413" strokeWidth="1.4" />
            <polygon points="106,6 116,12 116,32 106,30" fill="#CFCBC0" stroke="#141413" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="90" cy="18" r="7" fill="#FAFAF7" stroke="#141413" strokeWidth="1.3" />
            <path d="M90 18V14M90 18L93 19.5" stroke="#141413" strokeWidth="1.3" strokeLinecap="round" />
            <rect x="53" y="54" width="74" height="15" rx="3" fill="#14453D" />
            <text x="90" y="64.5" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="8" fontWeight="600">SCHOOL</text>
            <rect x="49" y="78" width="17" height="20" rx="2" fill="#14453D" opacity="0.2" stroke="#141413" strokeWidth="1.3" />
            <rect x="114" y="78" width="17" height="20" rx="2" fill="#14453D" opacity="0.2" stroke="#141413" strokeWidth="1.3" />
            <rect x="150" y="78" width="10" height="18" rx="1.5" fill="#14453D" opacity="0.25" stroke="#141413" strokeWidth="1.2" />
            <path d="M77 136V98C77 90.8203 82.8203 85 90 85C97.1797 85 103 90.8203 103 98V136H77Z" fill="#1D1D1B" />
            <rect x="72" y="132" width="36" height="5" rx="1" fill="#D7D3C7" stroke="#141413" strokeWidth="1.2" />
          </svg>
        </div>

        {/* 3D Curriculum Milestones */}
        <div className="milestones hidden md:flex" style={{ bottom: '36px', left: '185px', right: '155px' }}>
          <div className="milestone-post">
            <div className="milestone-sign">01 · Free Workshop</div>
            <div className="milestone-pole" style={{ height: '16px' }} />
          </div>
          <div className="milestone-post">
            <div className="milestone-sign">02 · Python &amp; Logic</div>
            <div className="milestone-pole" style={{ height: '16px' }} />
          </div>
          <div className="milestone-post">
            <div className="milestone-sign">03 · Computer Vision</div>
            <div className="milestone-pole" style={{ height: '16px' }} />
          </div>
          <div className="milestone-post">
            <div className="milestone-sign">04 · AI Projects</div>
            <div className="milestone-pole" style={{ height: '16px' }} />
          </div>
        </div>

        {/* 3D Isometric Future AI Lab Pavilion (Right) */}
        <div className="future-arch" style={{ bottom: '24px', right: '16px' }}>
          <svg className="w-[82px] h-[74px] sm:w-[100px] sm:h-[92px]" viewBox="0 0 132 122" fill="none">
            <defs>
              <linearGradient id="labFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E5F54" />
                <stop offset="100%" stopColor="#0F352E" />
              </linearGradient>
              <linearGradient id="labSide" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0D2E28" />
                <stop offset="100%" stopColor="#071C18" />
              </linearGradient>
            </defs>
            <polygon points="104,36 122,46 122,118 104,118" fill="url(#labSide)" stroke="#141413" strokeWidth="1.4" />
            <rect x="14" y="36" width="90" height="82" rx="5" fill="url(#labFront)" stroke="#141413" strokeWidth="1.6" />
            <path d="M36 118V74C36 61.2975 46.2975 51 59 51C71.7025 51 82 61.2975 82 74V118H36Z" fill="#FAFAF7" stroke="#141413" strokeWidth="1.6" />
            <path d="M41 118V75C41 65.0589 49.0589 57 59 57C68.9411 57 77 65.0589 77 75V118" stroke="#14453D" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
            <rect x="24" y="16" width="70" height="18" rx="4" fill="#B85D28" stroke="#141413" strokeWidth="1.5" />
            <text x="59" y="28" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="8" fontWeight="600">AI FUTURE</text>
          </svg>
        </div>

        {/* 3D Volumetric Running Students */}
        <div className="runner-track" style={{ bottom: '12px', height: '62px' }}>
          <svg width="0" height="0" style={{ position: 'absolute' }}>
            <defs>
              <radialGradient id="skin3d" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFE0C4" />
                <stop offset="100%" stopColor="#D99B6C" />
              </radialGradient>
              <linearGradient id="shirtGreen" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#246B5E" />
                <stop offset="100%" stopColor="#0E332C" />
              </linearGradient>
              <linearGradient id="shirtOchre" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DE7B42" />
                <stop offset="100%" stopColor="#9A4517" />
              </linearGradient>
              <linearGradient id="shirtWhite" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#D4D1C7" />
              </linearGradient>
              <linearGradient id="bag3d" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3A3A37" />
                <stop offset="100%" stopColor="#141413" />
              </linearGradient>
            </defs>
          </svg>

          <div className="student-runner r1" style={{ left: '100px' }}>
            <svg width="38" height="48" viewBox="0 0 46 58" fill="none">
              <rect x="7" y="21" width="9" height="15" rx="3.5" fill="url(#shirtOchre)" stroke="#141413" strokeWidth="1.4" />
              <g className="leg-back"><path d="M20 36L13 51" stroke="#1F2937" strokeWidth="4.2" strokeLinecap="round" /><ellipse cx="13" cy="52" rx="4" ry="2" fill="#141413" /></g>
              <path d="M15 20C15 18 26 18 26 21L25 37H15V20Z" fill="url(#shirtGreen)" stroke="#141413" strokeWidth="1.5" />
              <g className="leg-front"><path d="M22 36L31 49" stroke="#111827" strokeWidth="4.2" strokeLinecap="round" /><ellipse cx="32" cy="50" rx="4" ry="2" fill="#B85D28" /></g>
              <path d="M23 23L33 28" stroke="#14453D" strokeWidth="3.6" strokeLinecap="round" />
              <circle cx="22" cy="11" r="6.8" fill="url(#skin3d)" stroke="#141413" strokeWidth="1.4" />
              <path d="M16 9C16 4 27 3 28 9C24 7 19 8 16 9Z" fill="#141413" />
            </svg>
            <div className="runner-shadow" />
          </div>

          <div className="student-runner r2" style={{ left: '100px' }}>
            <svg width="38" height="48" viewBox="0 0 46 58" fill="none">
              <rect x="7" y="21" width="9" height="15" rx="3.5" fill="url(#shirtGreen)" stroke="#141413" strokeWidth="1.4" />
              <g className="leg-back"><path d="M20 36L13 51" stroke="#1F2937" strokeWidth="4.2" strokeLinecap="round" /><ellipse cx="13" cy="52" rx="4" ry="2" fill="#141413" /></g>
              <path d="M15 20C15 18 26 18 26 21L25 37H15V20Z" fill="url(#shirtOchre)" stroke="#141413" strokeWidth="1.5" />
              <g className="leg-front"><path d="M22 36L31 49" stroke="#111827" strokeWidth="4.2" strokeLinecap="round" /><ellipse cx="32" cy="50" rx="4" ry="2" fill="#14453D" /></g>
              <path d="M23 23L33 26" stroke="#B85D28" strokeWidth="3.6" strokeLinecap="round" />
              <circle cx="22" cy="11" r="6.8" fill="url(#skin3d)" stroke="#141413" strokeWidth="1.4" />
              <path d="M15 10C15 4 28 4 28 10C24 8 19 8 15 10Z" fill="#232321" />
            </svg>
            <div className="runner-shadow" />
          </div>

          <div className="student-runner r3" style={{ left: '100px' }}>
            <svg width="38" height="48" viewBox="0 0 46 58" fill="none">
              <rect x="7" y="21" width="9" height="15" rx="3.5" fill="url(#bag3d)" stroke="#141413" strokeWidth="1.4" />
              <g className="leg-back"><path d="M20 36L13 51" stroke="#374151" strokeWidth="4.2" strokeLinecap="round" /><ellipse cx="13" cy="52" rx="4" ry="2" fill="#141413" /></g>
              <path d="M15 20C15 18 26 18 26 21L25 37H15V20Z" fill="url(#shirtWhite)" stroke="#141413" strokeWidth="1.5" />
              <g className="leg-front"><path d="M22 36L31 49" stroke="#1F2937" strokeWidth="4.2" strokeLinecap="round" /><ellipse cx="32" cy="50" rx="4" ry="2" fill="#141413" /></g>
              <path d="M23 23L32 28" stroke="#D4D1C7" strokeWidth="3.6" strokeLinecap="round" />
              <circle cx="22" cy="11" r="6.8" fill="url(#skin3d)" stroke="#141413" strokeWidth="1.4" />
              <path d="M16 9C17 4 27 4 28 9" fill="#141413" />
            </svg>
            <div className="runner-shadow" />
          </div>

          <div className="student-runner r4" style={{ left: '100px' }}>
            <svg width="38" height="48" viewBox="0 0 46 58" fill="none">
              <path d="M14 10C9 11 7 15 9 19" stroke="#141413" strokeWidth="3.5" strokeLinecap="round" />
              <rect x="7" y="21" width="9" height="15" rx="3.5" fill="url(#shirtOchre)" stroke="#141413" strokeWidth="1.4" />
              <g className="leg-back"><path d="M20 36L13 51" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" /><ellipse cx="13" cy="52" rx="4" ry="2" fill="#141413" /></g>
              <path d="M15 20H26L28 38H13L15 20Z" fill="url(#shirtGreen)" stroke="#141413" strokeWidth="1.5" />
              <g className="leg-front"><path d="M22 36L31 49" stroke="#111827" strokeWidth="4" strokeLinecap="round" /><ellipse cx="32" cy="50" rx="4" ry="2" fill="#B85D28" /></g>
              <path d="M23 23L33 27" stroke="#14453D" strokeWidth="3.4" strokeLinecap="round" />
              <circle cx="22" cy="11" r="6.8" fill="url(#skin3d)" stroke="#141413" strokeWidth="1.4" />
              <path d="M15 10C15 4 28 4 28 10C24 8 19 8 15 10Z" fill="#141413" />
            </svg>
            <div className="runner-shadow" />
          </div>

          <div className="student-runner r5" style={{ left: '100px' }}>
            <svg width="38" height="48" viewBox="0 0 46 58" fill="none">
              <rect x="7" y="21" width="9" height="15" rx="3.5" fill="url(#bag3d)" stroke="#141413" strokeWidth="1.4" />
              <g className="leg-back"><path d="M20 36L13 51" stroke="#1F2937" strokeWidth="4.2" strokeLinecap="round" /><ellipse cx="13" cy="52" rx="4" ry="2" fill="#141413" /></g>
              <path d="M15 20C15 18 26 18 26 21L25 37H15V20Z" fill="url(#shirtOchre)" stroke="#141413" strokeWidth="1.5" />
              <g className="leg-front"><path d="M22 36L31 49" stroke="#111827" strokeWidth="4.2" strokeLinecap="round" /><ellipse cx="32" cy="50" rx="4" ry="2" fill="#14453D" /></g>
              <path d="M23 23L32 28" stroke="#B85D28" strokeWidth="3.6" strokeLinecap="round" />
              <circle cx="22" cy="11" r="6.8" fill="url(#skin3d)" stroke="#141413" strokeWidth="1.4" />
              <path d="M16 9C16 4 27 3 28 9" fill="#141413" />
            </svg>
            <div className="runner-shadow" />
          </div>
        </div>

        {/* Animated 3D Road */}
        <div className="campus-road" style={{ height: '32px' }}>
          <div className="road-dashes" />
        </div>
      </div>
    </div>
  )
}
