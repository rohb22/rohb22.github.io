export function FeaturedProjectArtwork() {
  return (
    <svg className="hero__artwork" viewBox="0 0 480 350" fill="none" role="img" aria-label="Concept mockup of Project Manager, a mobile app for capturing and organizing project ideas" fontFamily="system-ui, sans-serif">
      <rect width="480" height="350" fill="#202a3d" />
      <path d="M24 34V24h10m412 0h10v10M24 316v10h10m412 0h10v-10" stroke="#8998b4" />
      <rect x="43" y="62" width="175" height="235" rx="20" fill="#303b54" stroke="#50607c" />
      <g transform="translate(-147 5) scale(1.07)">{artwork['project-manager'].scene}</g>
      <path d="M267 112h24" stroke="#b9abe5" />
      <text x="267" y="103" fill="#c2b6e9" fontSize="14" fontFamily="monospace">MOBILE APP</text>
      <text x="267" y="151" fill="#f6f7fc" fontSize="30" fontWeight="600" letterSpacing="-1">Project</text>
      <text x="267" y="186" fill="#f6f7fc" fontSize="30" fontWeight="600" letterSpacing="-1">Manager</text>
      <text x="267" y="221" fill="#c0cbe0" fontSize="15">React Native / Expo</text>
    </svg>
  );
}

const artwork = {
  'project-manager': {
    label: 'Concept illustration of the Project Manager mobile app',
    paper: '#e5e2f2',
    scene: (
      <>
        <rect x="214" y="39" width="153" height="252" rx="18" fill="#a689bf" opacity=".45" />
        <rect x="202" y="30" width="153" height="252" rx="18" fill="#faf8fd" stroke="#573873" strokeWidth="2" />
        <rect x="253" y="40" width="50" height="6" rx="3" fill="#573873" />
        <text x="217" y="75" fontSize="15" fontWeight="700" fill="#2c2137">Project ideas</text>
        <text x="217" y="92" fontSize="9" fill="#604c73">A place for work in progress</text>
        {['Campus map', 'Reading tracker', 'Study planner'].map((name, i) => (
          <g key={name} transform={`translate(217 ${106 + i * 43})`}>
            <rect width="123" height="35" rx="5" fill={i === 0 ? '#eadcf7' : '#f1edf5'} />
            <circle cx="12" cy="13" r="3" fill="#69408b" />
            <text x="22" y="16" fontSize="9" fontWeight="700" fill="#372548">{name}</text>
            <path d="M22 24h55" stroke="#a58ab9" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
        <rect x="217" y="239" width="123" height="25" rx="5" fill="#5b2e99" />
        <text x="278" y="255" textAnchor="middle" fontSize="9" fill="white">+ New idea</text>
      </>
    ),
  },
  'thermal-expansion-simulator': {
    label: 'Concept illustration of an interactive thermal expansion simulation',
    paper: '#e2ebe9',
    scene: (
      <>
        <rect x="63" y="42" width="434" height="236" rx="11" fill="#98a496" opacity=".45" />
        <rect x="55" y="32" width="434" height="236" rx="11" fill="#f8faf6" stroke="#5d705f" />
        <path d="M55 61h434" stroke="#b8c2b7" />
        <circle cx="71" cy="47" r="2.4" fill="#637c68" /><circle cx="80" cy="47" r="2.4" fill="#637c68" /><circle cx="89" cy="47" r="2.4" fill="#637c68" />
        <text x="105" y="51" fontSize="9" fontWeight="700" fill="#354b3a">THERMAL EXPANSION LAB</text>
        <rect x="70" y="76" width="281" height="176" rx="4" fill="#e9eee6" />
        <path d="M88 119h244m-244 25h244m-244 25h244m-244 25h244m-244 25h244" stroke="#c8d4c7" strokeWidth="1" />
        <path d="M104 173h210m-210-8v16m210-16v16" stroke="#5b705e" strokeWidth="1" />
        <rect x="118" y="151" width="184" height="13" rx="2" fill="#668a70" />
        <rect x="105" y="186" width="207" height="13" rx="2" fill="#b57257" />
        <text x="363" y="98" fontWeight="700" fontSize="11" fill="#2c4532">Controls</text>
        <text x="363" y="126" fontSize="9" fill="#3d5341">Temperature</text>
        <path d="M365 138h105" stroke="#a2b0a2" strokeWidth="3" strokeLinecap="round" />
        <circle cx="442" cy="138" r="5" fill="#3f654a" />
        <text x="363" y="167" fontSize="9" fill="#3d5341">Material</text>
        <rect x="363" y="174" width="109" height="20" rx="3" fill="#e5ebe2" />
        <text x="370" y="187" fontSize="9" fill="#3d5341">Aluminum</text>
      </>
    ),
  },
  'ayanon-timer': {
    label: 'Concept illustration of Ayanon Timer showing a study session',
    paper: '#e1e8f3',
    scene: (
      <>
        <rect x="106" y="42" width="355" height="237" rx="10" fill="#9baec9" opacity=".5" />
        <rect x="99" y="33" width="355" height="237" rx="10" fill="#f8faff" stroke="#7187a7" />
        <text x="124" y="60" fontSize="12" fontWeight="700" fill="#324768">Ayanon</text>
        <path d="M99 74h355" stroke="#cbd6e8" />
        <circle cx="276" cy="154" r="61" fill="#edf2fa" stroke="#c8d5ea" strokeWidth="4" />
        <path d="M276 93a61 61 0 0 1 54 90" stroke="#546f9a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <text x="276" y="143" textAnchor="middle" fontSize="9" fill="#41577a">FOCUS SESSION</text>
        <text x="276" y="170" textAnchor="middle" fontSize="28" fill="#233451">25:00</text>
        <rect x="233" y="229" width="86" height="23" rx="5" fill="#3f5880" />
        <text x="276" y="244" textAnchor="middle" fontSize="9" fill="#fff">Start session</text>
      </>
    ),
  },
  bookmark: {
    label: 'Concept illustration of a PDF reader with a saved page',
    paper: '#e5e8ef',
    scene: (
      <>
        <rect x="81" y="44" width="402" height="228" rx="9" fill="#9da8bf" opacity=".48" />
        <rect x="72" y="35" width="402" height="228" rx="9" fill="#f9faff" stroke="#67738b" />
        <path d="M72 63h402m-287 0v200" stroke="#bbc3d2" />
        <text x="87" y="53" fontSize="10" fontWeight="700" fill="#39445b">Bookmark</text>
        <text x="87" y="88" fontSize="9" fill="#39445b">SAVED PAGES</text>
        <rect x="83" y="99" width="94" height="22" rx="4" fill="#e1e6f2" />
        <text x="92" y="113" fontSize="9" fill="#39445b">Chapter 03</text>
        <rect x="231" y="79" width="197" height="169" rx="2" fill="white" stroke="#c0c8da" />
        <path d="M391 79v36l11-7 11 7V79" fill="#566586" />
        <text x="253" y="109" fontSize="15" fontWeight="700" fill="#35405a">Chapter 03</text>
        <path d="M253 131h146m-146 11h146m-146 11h120m-120 23h146m-146 11h146m-146 11h138m-138 11h89" stroke="#a8b1c5" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
};

export function ProjectArtwork({ projectId }: { projectId: string }) {
  const preview = artwork[projectId as keyof typeof artwork];
  if (!preview) return <p className="project-placeholder">Project preview unavailable</p>;

  return (
    <svg viewBox="0 0 550 310" role="img" aria-label={preview.label} fontFamily="system-ui, sans-serif">
      <rect width="550" height="310" fill={preview.paper} />
      <path d="M20 33V20h13m484 0h13v13M20 277v13h13m484 0h13v-13" fill="none" stroke="#34313e" opacity=".36" />
      {preview.scene}
    </svg>
  );
}
