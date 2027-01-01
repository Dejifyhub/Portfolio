import type { Project } from "@/types/project";

export function ProjectArtwork({
  project,
  active,
}: {
  project: Project;
  active: boolean;
}) {
  const accent = project.accent;
  const gradientId = `artwork-glow-${project.slug}`;

  return (
    <svg
      className="project-artwork"
      viewBox="0 0 720 440"
      role={active ? "img" : undefined}
      aria-label={active ? `Illustrative UI preview for ${project.name}; not an actual screenshot` : undefined}
      aria-hidden={!active}
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={accent} stopOpacity=".42" />
          <stop offset="1" stopColor="#11111d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${gradientId}-panel`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#26233a" />
          <stop offset="1" stopColor="#11111d" />
        </linearGradient>
        <linearGradient id={`${gradientId}-art`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={accent} />
          <stop offset="1" stopColor="#211a3d" />
        </linearGradient>
      </defs>

      <rect width="720" height="440" fill="#090a14" />
      <rect width="720" height="440" fill={`url(#${gradientId})`} />
      <circle cx="610" cy="80" r="180" fill={accent} opacity=".07" />
      <rect x="34" y="28" width="652" height="384" rx="20" fill="#0e0e19" stroke="#ffffff" strokeOpacity=".13" />
      <path d="M34 82h652" stroke="#ffffff" strokeOpacity=".1" />
      <circle cx="59" cy="55" r="5" fill="#ff727c" opacity=".8" />
      <circle cx="77" cy="55" r="5" fill="#e8bd67" opacity=".8" />
      <circle cx="95" cy="55" r="5" fill="#69caa7" opacity=".8" />
      <text x="120" y="59" fill="#868497" fontSize="10" fontFamily="Arial, sans-serif" letterSpacing="2">INTERFACE STUDY</text>

      {project.previewStyle === "network" && (
        <g>
          <rect x="58" y="105" width="398" height="276" rx="14" fill={`url(#${gradientId}-panel)`} />
          <path d="M160 226 247 160l104 71-83 83-108-16 104-67 87 71" fill="none" stroke={accent} strokeOpacity=".6" strokeWidth="2" />
          <circle cx="160" cy="226" r="27" fill={accent} opacity=".85" />
          <circle cx="247" cy="160" r="20" fill="#d9cbff" />
          <circle cx="351" cy="231" r="24" fill="#7374d9" />
          <circle cx="268" cy="314" r="23" fill="#b277d7" />
          <circle cx="160" cy="301" r="17" fill="#6c9bbb" />
          <circle cx="247" cy="227" r="12" fill="#f4f2fb" />
          <rect x="482" y="105" width="178" height="125" rx="14" fill="#171625" stroke="#ffffff" strokeOpacity=".08" />
          <rect x="503" y="128" width="76" height="8" rx="4" fill="#f5f4fb" opacity=".8" />
          <rect x="503" y="148" width="132" height="6" rx="3" fill="#aaa7ba" opacity=".5" />
          <rect x="503" y="166" width="111" height="6" rx="3" fill="#aaa7ba" opacity=".3" />
          <rect x="482" y="248" width="178" height="133" rx="14" fill="#171625" stroke="#ffffff" strokeOpacity=".08" />
          <circle cx="514" cy="283" r="13" fill={accent} />
          <circle cx="553" cy="283" r="13" fill="#6c9bbb" />
          <circle cx="592" cy="283" r="13" fill="#b277d7" />
          <rect x="503" y="316" width="132" height="7" rx="4" fill="#c9c5d8" opacity=".65" />
          <rect x="503" y="336" width="96" height="6" rx="3" fill="#aaa7ba" opacity=".35" />
        </g>
      )}

      {project.previewStyle === "streaming" && (
        <g>
          <rect x="55" y="103" width="610" height="183" rx="15" fill="#151322" />
          <path d="M55 259c90-94 148 14 236-61 75-65 132 11 217-51 57-42 101-30 157-8v147H55Z" fill={`url(#${gradientId}-art)`} opacity=".9" />
          <circle cx="497" cy="171" r="52" fill="#f5b96c" opacity=".72" />
          <path d="M55 264c114-58 176-1 265-30 92-30 190-5 345-62v114H55Z" fill="#12101f" opacity=".8" />
          <rect x="80" y="128" width="128" height="7" rx="4" fill="#f5f4fb" opacity=".78" />
          <rect x="80" y="146" width="192" height="6" rx="3" fill="#d0cada" opacity=".48" />
          <rect x="80" y="165" width="126" height="6" rx="3" fill="#d0cada" opacity=".28" />
          <rect x="80" y="197" width="90" height="25" rx="13" fill="#f5f4fb" opacity=".92" />
          {[0, 1, 2, 3].map((item) => (
            <g key={item} transform={`translate(${58 + item * 151} 307)`}>
              <rect width="132" height="62" rx="9" fill={["#423060", "#293c5a", "#593c48", "#304b47"][item]} />
              <path d="M0 45 47 13l34 33 26-22 25 24v14H0Z" fill={accent} opacity=".55" />
            </g>
          ))}
        </g>
      )}

      {project.previewStyle === "short-video" && (
        <g>
          <rect x="202" y="100" width="185" height="284" rx="22" fill="#171522" stroke="#ffffff" strokeOpacity=".2" />
          <rect x="211" y="112" width="167" height="259" rx="15" fill={`url(#${gradientId}-art)`} />
          <circle cx="293" cy="216" r="58" fill="#fa8aaa" opacity=".8" />
          <path d="M211 319c37-74 71 21 106-47 20-40 44-28 61-47v146H211Z" fill="#25203c" opacity=".9" />
          <path d="m281 191 46 25-46 26Z" fill="#fff" opacity=".9" />
          <rect x="231" y="329" width="100" height="6" rx="3" fill="#fff" opacity=".75" />
          <rect x="231" y="344" width="74" height="5" rx="2.5" fill="#fff" opacity=".4" />
          <circle cx="350" cy="252" r="12" fill="#fff" opacity=".8" />
          <circle cx="350" cy="284" r="12" fill="#fff" opacity=".55" />
          <rect x="72" y="152" width="82" height="7" rx="4" fill="#f5f4fb" opacity=".65" />
          <rect x="72" y="171" width="102" height="6" rx="3" fill="#aaa7ba" opacity=".38" />
          <rect x="425" y="153" width="198" height="10" rx="5" fill={accent} opacity=".72" />
          <rect x="425" y="177" width="155" height="7" rx="4" fill="#aaa7ba" opacity=".45" />
          <rect x="425" y="213" width="177" height="7" rx="4" fill="#aaa7ba" opacity=".35" />
          <rect x="425" y="238" width="142" height="7" rx="4" fill="#aaa7ba" opacity=".28" />
        </g>
      )}

      {project.previewStyle === "banking" && (
        <g>
          <rect x="60" y="104" width="600" height="275" rx="16" fill="#12121f" />
          <rect x="82" y="124" width="264" height="232" rx="14" fill="#1b1a2d" />
          <rect x="105" y="148" width="104" height="6" rx="3" fill="#bcb8ce" opacity=".55" />
          <rect x="105" y="172" width="186" height="20" rx="7" fill="#f3f1fa" opacity=".82" />
          <rect x="105" y="211" width="216" height="91" rx="13" fill={`url(#${gradientId}-art)`} />
          <path d="M128 271c32-43 50 12 83-22 31-32 56-3 88-35" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="3" />
          <circle cx="128" cy="271" r="4" fill="#fff" />
          <circle cx="299" cy="214" r="4" fill="#fff" />
          <rect x="105" y="319" width="82" height="20" rx="10" fill={accent} opacity=".7" />
          <rect x="369" y="124" width="267" height="105" rx="14" fill="#1b1a2d" />
          <rect x="391" y="146" width="79" height="7" rx="4" fill="#bcb8ce" opacity=".5" />
          <rect x="391" y="165" width="198" height="8" rx="4" fill="#f3f1fa" opacity=".78" />
          <rect x="391" y="190" width="216" height="22" rx="11" fill={accent} opacity=".42" />
          {[0, 1, 2].map((item) => (
            <g key={item} transform={`translate(${369 + item * 91} 250)`}>
              <rect width="82" height="106" rx="12" fill="#1b1a2d" />
              <circle cx="41" cy="39" r="15" fill={["#9a81ef", "#54bba5", "#e4b769"][item]} opacity=".8" />
              <rect x="16" y="69" width="50" height="5" rx="3" fill="#d1cede" opacity=".56" />
              <rect x="16" y="82" width="37" height="5" rx="3" fill="#d1cede" opacity=".3" />
            </g>
          ))}
        </g>
      )}

      {project.previewStyle === "point-of-sale" && (
        <g>
          <rect x="57" y="105" width="606" height="274" rx="14" fill="#12121d" />
          <rect x="76" y="125" width="406" height="232" rx="11" fill="#191925" />
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <g key={item} transform={`translate(${93 + (item % 3) * 121} ${143 + Math.floor(item / 3) * 101})`}>
              <rect width="105" height="84" rx="10" fill={["#303243", "#41313b", "#2b3a3e", "#3a3450", "#3a3930", "#2f3b32"][item]} />
              <circle cx="52" cy="34" r="19" fill={accent} opacity=".62" />
              <rect x="14" y="66" width="78" height="5" rx="3" fill="#f3f1fa" opacity=".65" />
            </g>
          ))}
          <rect x="502" y="125" width="141" height="232" rx="11" fill="#1b1a29" />
          <rect x="520" y="148" width="104" height="7" rx="4" fill="#f2eff8" opacity=".7" />
          {[0, 1, 2].map((item) => (
            <g key={item} transform={`translate(520 ${174 + item * 31})`}>
              <rect width="104" height="6" rx="3" fill="#aaa7ba" opacity=".35" />
              <rect x="75" y="-2" width="28" height="9" rx="4" fill={accent} opacity=".55" />
            </g>
          ))}
          <rect x="520" y="282" width="104" height="52" rx="10" fill={accent} opacity=".7" />
          <rect x="537" y="303" width="70" height="7" rx="4" fill="#fff" opacity=".8" />
        </g>
      )}

      {project.previewStyle === "shopping" && (
        <g>
          <rect x="58" y="105" width="604" height="274" rx="14" fill="#11111c" />
          <rect x="81" y="129" width="242" height="220" rx="12" fill="#222031" />
          <path d="M81 282c51-33 77-99 130-90s76 77 112 16v141H81Z" fill={accent} opacity=".45" />
          <path d="M148 240h105l-12 86h-80Z" fill="#ddd1c0" opacity=".78" />
          <path d="M169 238c1-36 63-36 65 0" fill="none" stroke="#ddd1c0" strokeWidth="8" opacity=".75" />
          <rect x="347" y="129" width="291" height="37" rx="9" fill="#1b1a28" />
          <rect x="364" y="143" width="150" height="7" rx="4" fill="#d6d2df" opacity=".54" />
          {[0, 1, 2].map((item) => (
            <g key={item} transform={`translate(${347 + item * 98} 182)`}>
              <rect width="87" height="167" rx="10" fill="#1b1a28" />
              <rect x="8" y="8" width="71" height="99" rx="7" fill={["#59627a", "#80624f", "#536a62"][item]} />
              <circle cx="44" cy="55" r="25" fill={["#c4a8a1", "#d0b695", "#b8c8b6"][item]} opacity=".7" />
              <rect x="11" y="120" width="64" height="5" rx="3" fill="#f3f1fa" opacity=".65" />
              <rect x="11" y="135" width="43" height="5" rx="3" fill="#aaa7ba" opacity=".38" />
              <rect x="11" y="149" width="56" height="5" rx="3" fill={accent} opacity=".75" />
            </g>
          ))}
        </g>
      )}

      {project.previewStyle === "wellness" && (
        <g>
          <rect x="58" y="105" width="604" height="274" rx="14" fill="#12121e" />
          <rect x="80" y="126" width="264" height="231" rx="12" fill="#1c1b2a" />
          <rect x="101" y="148" width="110" height="7" rx="4" fill="#d7d3e0" opacity=".55" />
          <rect x="101" y="173" width="190" height="18" rx="6" fill="#f4f1f8" opacity=".8" />
          <rect x="101" y="218" width="222" height="109" rx="10" fill="#151522" />
          <path d="M117 298c22-15 37-9 55-42s39 18 57-4 37-15 77-51" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          {[0, 1, 2, 3].map((item) => <circle key={item} cx={117 + item * 62} cy={[298, 256, 252, 201][item]} r="4" fill="#fff" />)}
          <rect x="368" y="126" width="270" height="103" rx="12" fill={`url(#${gradientId}-panel)`} />
          <circle cx="413" cy="177" r="27" fill={accent} opacity=".74" />
          <path d="M413 159v18l13 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <rect x="455" y="158" width="149" height="7" rx="4" fill="#e8e4ef" opacity=".65" />
          <rect x="455" y="178" width="110" height="6" rx="3" fill="#aaa7ba" opacity=".34" />
          {[0, 1].map((item) => (
            <g key={item} transform={`translate(${368 + item * 139} 249)`}>
              <rect width="130" height="108" rx="12" fill="#1c1b2a" />
              <rect x="16" y="20" width="97" height="6" rx="3" fill="#d7d3e0" opacity=".48" />
              <rect x="16" y="43" width={item === 0 ? 74 : 98} height="15" rx="7" fill={accent} opacity=".58" />
              <rect x="16" y="73" width="97" height="6" rx="3" fill="#aaa7ba" opacity=".32" />
            </g>
          ))}
        </g>
      )}

      {project.previewStyle === "fitness" && (
        <g>
          <rect x="58" y="105" width="604" height="274" rx="14" fill="#11111c" />
          <rect x="80" y="126" width="237" height="231" rx="12" fill={`url(#${gradientId}-art)`} />
          <circle cx="199" cy="212" r="58" fill="#f3c49e" opacity=".77" />
          <path d="M120 293c23-51 53-40 79-70 28 33 56 28 83 70v36H120Z" fill="#181725" opacity=".86" />
          <rect x="101" y="337" width="196" height="5" rx="3" fill="#fff" opacity=".55" />
          <rect x="341" y="126" width="297" height="107" rx="12" fill="#1c1b2a" />
          <circle cx="389" cy="179" r="29" fill={accent} opacity=".65" />
          <path d="m378 179 8 8 16-18" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="433" y="158" width="173" height="7" rx="4" fill="#ebe8f1" opacity=".72" />
          <rect x="433" y="179" width="133" height="6" rx="3" fill="#aaa7ba" opacity=".36" />
          <rect x="341" y="251" width="297" height="106" rx="12" fill="#1c1b2a" />
          <path d="M371 327h237" stroke="#aaa7ba" strokeOpacity=".2" />
          <path d="M371 321c25-35 49-15 69-45s43 23 66-4 44-12 71-36" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {project.previewStyle === "events" && (
        <g>
          <rect x="58" y="105" width="604" height="274" rx="14" fill="#12111e" />
          <rect x="80" y="126" width="286" height="231" rx="12" fill="#28213b" />
          <circle cx="225" cy="225" r="70" fill={accent} opacity=".72" />
          <path d="M80 297c48-44 67 6 113-29 45-35 92 7 173-66v155H80Z" fill="#201c32" />
          <path d="M166 264 225 163l59 101Z" fill="#f2c46f" opacity=".75" />
          <rect x="101" y="319" width="171" height="6" rx="3" fill="#fff" opacity=".7" />
          <rect x="101" y="336" width="121" height="5" rx="3" fill="#fff" opacity=".37" />
          <rect x="391" y="126" width="247" height="105" rx="12" fill="#1b1a28" />
          <rect x="413" y="148" width="111" height="7" rx="4" fill="#f2eff8" opacity=".72" />
          <rect x="413" y="170" width="194" height="6" rx="3" fill="#aaa7ba" opacity=".37" />
          <rect x="413" y="192" width="97" height="20" rx="10" fill={accent} opacity=".68" />
          <rect x="391" y="249" width="247" height="108" rx="12" fill="#1b1a28" />
          <path d="M416 272h197v61H416Z" fill="#242236" stroke={accent} strokeOpacity=".5" strokeDasharray="5 5" />
          {[0, 1, 2, 3, 4, 5, 6].map((item) => <circle key={item} cx={416 + item * 32.8} cy="302" r="3" fill="#0e0e19" />)}
          <rect x="439" y="289" width="151" height="7" rx="4" fill="#f4f0f8" opacity=".65" />
          <rect x="439" y="308" width="100" height="5" rx="3" fill="#aaa7ba" opacity=".38" />
        </g>
      )}

      {project.previewStyle === "food" && (
        <g>
          <rect x="58" y="105" width="604" height="274" rx="14" fill="#11111c" />
          <rect x="80" y="126" width="294" height="231" rx="12" fill="#28202b" />
          <circle cx="226" cy="244" r="87" fill="#211c27" stroke="#f1d5a1" strokeOpacity=".82" strokeWidth="5" />
          <ellipse cx="226" cy="243" rx="69" ry="57" fill="#e3a85f" />
          <circle cx="197" cy="227" r="17" fill="#79965c" />
          <circle cx="247" cy="214" r="15" fill="#c85845" />
          <circle cx="258" cy="258" r="18" fill="#e6cf81" />
          <path d="M177 266c27-27 63-34 99-12" fill="none" stroke="#f1f0df" strokeWidth="8" strokeLinecap="round" opacity=".75" />
          <rect x="104" y="324" width="157" height="7" rx="4" fill="#f4f0e9" opacity=".68" />
          <rect x="396" y="126" width="242" height="105" rx="12" fill="#1c1b27" />
          <circle cx="436" cy="178" r="23" fill={accent} opacity=".8" />
          <rect x="473" y="157" width="142" height="7" rx="4" fill="#f3eff5" opacity=".68" />
          <rect x="473" y="178" width="108" height="6" rx="3" fill="#aaa7ba" opacity=".36" />
          {[0, 1].map((item) => (
            <g key={item} transform={`translate(${396 + item * 125} 249)`}>
              <rect width="116" height="108" rx="11" fill="#1c1b27" />
              <circle cx="58" cy="40" r="25" fill={item === 0 ? "#dc8c59" : "#77975e"} opacity=".78" />
              <rect x="14" y="76" width="88" height="5" rx="3" fill="#eeeaf3" opacity=".62" />
              <rect x="14" y="90" width="53" height="5" rx="3" fill={accent} opacity=".72" />
            </g>
          ))}
        </g>
      )}

      {project.previewStyle === "packaging" && (
        <g>
          <rect x="58" y="105" width="604" height="274" rx="14" fill="#15131d" />
          <path d="m113 199 114-61 114 61v131l-114 49-114-49Z" fill="#c69d79" />
          <path d="m113 199 114 54 114-54-114-61Z" fill="#e1c6a5" />
          <path d="M227 253v126" stroke="#aa805e" strokeWidth="3" opacity=".7" />
          <path d="m113 199 114 54 114-54" fill="none" stroke="#f1dfc4" strokeWidth="3" opacity=".6" />
          <rect x="174" y="257" width="107" height="37" rx="3" fill="#4e3b37" opacity=".8" />
          <circle cx="227" cy="276" r="10" fill="#e9d5b6" opacity=".78" />
          <rect x="374" y="145" width="223" height="185" rx="12" fill="#211e29" />
          <rect x="398" y="168" width="91" height="7" rx="4" fill="#f1e8dd" opacity=".7" />
          <rect x="398" y="189" width="151" height="6" rx="3" fill="#aaa7ba" opacity=".36" />
          <rect x="398" y="223" width="170" height="80" rx="8" fill={`url(#${gradientId}-art)`} opacity=".75" />
          <path d="M415 285c27-41 50-18 76-42 24-23 48-10 62-28" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
        </g>
      )}

      {project.previewStyle === "community" && (
        <g>
          <rect x="58" y="105" width="604" height="274" rx="14" fill="#101019" />
          <rect x="79" y="126" width="139" height="232" rx="10" fill="#191824" />
          <circle cx="105" cy="153" r="9" fill={accent} />
          {[0, 1, 2, 3, 4].map((item) => (
            <g key={item} transform={`translate(99 ${185 + item * 31})`}>
              <rect width={item === 0 ? 96 : 78} height="6" rx="3" fill={item === 0 ? "#e8e4f0" : "#aaa7ba"} opacity={item === 0 ? ".7" : ".31"} />
            </g>
          ))}
          <rect x="237" y="126" width="401" height="232" rx="10" fill="#171622" />
          <rect x="256" y="147" width="178" height="7" rx="4" fill="#ddd9e7" opacity=".72" />
          <rect x="256" y="175" width="121" height="5" rx="3" fill={accent} opacity=".8" />
          <rect x="256" y="192" width="237" height="5" rx="3" fill="#adb6d8" opacity=".55" />
          <rect x="275" y="209" width="195" height="5" rx="3" fill="#aaa7ba" opacity=".37" />
          <rect x="256" y="226" width="214" height="5" rx="3" fill="#adb6d8" opacity=".48" />
          <rect x="256" y="243" width="167" height="5" rx="3" fill="#aaa7ba" opacity=".3" />
          <rect x="256" y="273" width="351" height="1" fill="#ffffff" opacity=".11" />
          <circle cx="274" cy="306" r="13" fill={accent} opacity=".7" />
          <rect x="299" y="297" width="148" height="6" rx="3" fill="#e6e1ee" opacity=".58" />
          <rect x="299" y="313" width="223" height="5" rx="3" fill="#aaa7ba" opacity=".3" />
        </g>
      )}
    </svg>
  );
}
