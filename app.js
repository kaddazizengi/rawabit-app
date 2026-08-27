// Rawabit Application Data & Interactive Logic
// Embedded Algeria Official National Boundary
const ALGERIA_BOUNDARY_COORDS = [[[11.999505649471613, 23.47166840259645], [8.572893100629784, 21.565660712159143], [5.677565952180686, 19.601206976799716], [4.267419467800039, 19.155265204337], [3.158133172222705, 19.057364203360038], [3.1466610042539, 19.693578599521445], [2.683588494486429, 19.856230170160117], [2.06099083823392, 20.142233384679486], [1.823227573259032, 20.610809434486043], [-1.550054897457613, 22.792665920497384], [-4.923337368174231, 24.974574082941], [-8.684399786809053, 27.395744126896005], [-8.665124477564191, 27.589479071558227], [-8.665589565454809, 27.656425889592356], [-8.674116176782974, 28.84128896739658], [-7.059227667661929, 29.57922842052453], [-6.060632290053774, 29.731699734001694], [-5.242129278982787, 30.00044302013559], [-4.859646165374471, 30.501187649043846], [-3.690441046554696, 30.896951605751156], [-3.647497931320146, 31.637294012980675], [-3.068980271812648, 31.724497992473218], [-2.616604783529567, 32.09434621838615], [-1.30789913573787, 32.2628889023061], [-1.124551153966308, 32.65152151135713], [-1.388049282222568, 32.86401500094131], [-1.733454555661467, 33.919712836231994], [-1.792985805661687, 34.527918606091205], [-2.169913702798624, 35.16839630791668], [-1.208602871089056, 35.7148487411871], [-0.127454392894606, 35.888662421200806], [0.503876580415209, 36.30127289483528], [1.466918572606545, 36.605647081034405], [3.161698846050825, 36.78390493422522], [4.81575809084913, 36.86503693292346], [5.320120070017794, 36.71651886651662], [6.261819695672613, 37.11065501560674], [7.330384962603971, 37.11838064223437], [7.737078484741005, 36.885707505840216], [8.420964389691676, 36.94642731378316], [8.217824334352315, 36.433176988260286], [8.376367628623768, 35.479876003555944], [8.140981479534304, 34.65514598239379], [7.524481642292244, 34.09737641045146], [7.612641635782182, 33.34411489514896], [8.430472853233368, 32.74833730725595], [8.439102817426118, 32.50628489840082], [9.05560265466815, 32.10269196220129], [9.482139926805274, 30.307556057246188], [9.805634392952413, 29.42463837332339], [9.859997999723447, 28.959989732371014], [9.683884718472768, 28.1441738957792], [9.756128370816782, 27.68825857188415], [9.629056023811074, 27.14095347748092], [9.716285841519749, 26.512206325785698], [9.319410841518163, 26.094324856057455], [9.910692579801776, 25.36545461679674], [9.94826134607797, 24.936953640232517], [10.303846876678362, 24.379313259370917], [10.771363559622927, 24.56253205006175], [11.560669386449005, 24.097909247325518], [11.999505649471613, 23.47166840259645]]];

// 1. Data Store: 10 Algerian Competency Profiles
const PROFILES = [
    {
        id: "a1111111-1111-4111-8111-111111111111",
        firstName: "Seif Eddine",
        lastName: "Bouziane",
        firstNameAr: "سيف الدين",
        lastNameAr: "بوزيان",
        title: "Associate Professor at ENSIA",
        domain: "AI / ML",
        subdomain: "Deep Learning & Energy Forecasting",
        university: "UBMA",
        universityFull: "Badji Mokhtar University Annaba (Ph.D.) / ENSIA Algiers",
        wilaya: "23",
        wilayaName: "Annaba / Algiers",
        email: "s.bouziane@ensia.edu.dz",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        bio: "AI researcher & Associate Professor at ENSIA specializing in hybrid neural architectures, P-GAN uncertainty estimation, and smart grid energy forecasting.",
        degree: "Ph.D. in Computer Science (UBMA Annaba)",
        career: "Associate Professor (ENSIA) & AI Research Lead",
        skills: ["Deep Learning", "PyTorch", "Physics-Informed GANs", "LSTM", "Monte Carlo Simulation"],
        source: "ENSIA Registry & ORCID (98% Verified)"
    },
    {
        id: "a2222222-2222-4222-8222-222222222222",
        firstName: "Amina",
        lastName: "Mansouri",
        firstNameAr: "أمينة",
        lastNameAr: "منصوري",
        title: "Machine Learning & NLP Engineer",
        domain: "AI / ML",
        subdomain: "Algerian Darija NLP & MLOps",
        university: "USTHB",
        universityFull: "USTHB Bab Ezzouar (Master SII)",
        wilaya: "16",
        wilayaName: "Algiers (الجزائر)",
        email: "a.mansouri@datalab.dz",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        bio: "ML Engineer at DataLab Algérie developing fine-tuned transformer LLMs for Algerian Darija sentiment classification and production MLOps on Kubernetes.",
        degree: "Master Intelligent Systems (USTHB)",
        career: "ML Engineer at DataLab Algérie",
        skills: ["Transformers", "HuggingFace", "Darija NLP", "MLOps", "Kubeflow", "Docker"],
        source: "LinkedIn & DataLab Registry (95% Verified)"
    },
    {
        id: "a3333333-3333-4333-8333-333333333333",
        firstName: "Yacine",
        lastName: "Belkacem",
        firstNameAr: "ياسين",
        lastNameAr: "بلقاسم",
        title: "Senior Cloud & DevOps Architect",
        domain: "Cloud",
        subdomain: "Distributed Systems & Go Microservices",
        university: "ESI",
        universityFull: "ESI Algiers (Ingénieur d'État SIQ)",
        wilaya: "16",
        wilayaName: "Algiers (الجزائر)",
        email: "yacine.belkacem@techcloud.io",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        bio: "Cloud Architect specializing in multi-region Kubernetes clusters, Terraform infrastructure-as-code, and resilient Go payment microservices handling 15M+ requests/day.",
        degree: "Ingénieur d'État en Informatique (ESI)",
        career: "Lead DevOps & Backend Architect (Yassir / FinTech)",
        skills: ["Kubernetes", "Go", "Terraform", "Istio", "Prometheus", "PostgreSQL High-Availability"],
        source: "GitHub & ESI Diploma Registry (99% Verified)"
    },
    {
        id: "a4444444-4444-4444-8444-444444444444",
        firstName: "Lina",
        lastName: "Chaouche",
        firstNameAr: "لينا",
        lastNameAr: "شاوش",
        title: "Geospatial Data Scientist",
        domain: "GIS",
        subdomain: "Satellite Remote Sensing & PyQGIS",
        university: "UBMA",
        universityFull: "Badji Mokhtar University Annaba (Master Géomatique)",
        wilaya: "23",
        wilayaName: "Annaba (عنابة)",
        email: "l.chaouche@gigageo.dz",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
        bio: "Geospatial specialist engineering automated satellite pipelines using Sentinel-2 imagery, PyQGIS, and PostGIS to detect pipeline corridor encroachment and wellhead heat signatures.",
        degree: "Master en Géomatique & Télédétection (UBMA)",
        career: "Geospatial Data Scientist at GigaGeo Solutions",
        skills: ["PyQGIS", "PostGIS", "Sentinel-2", "GeoPandas", "GDAL", "Spatial AI"],
        source: "LinkedIn & GigaGeo Verification (94% Verified)"
    },
    {
        id: "a5555555-5555-4555-8555-555555555555",
        firstName: "Karim",
        lastName: "Haddad",
        firstNameAr: "كريم",
        lastNameAr: "حداد",
        title: "L2 SOC Incident Response Analyst",
        domain: "Security",
        subdomain: "Threat Hunting & SIEM Engineering",
        university: "UC2",
        universityFull: "Constantine 2 Abdelhamid Mehri (Master SSI)",
        wilaya: "25",
        wilayaName: "Constantine (قسنطينة)",
        email: "k.haddad@telecom-soc.dz",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        bio: "Cybersecurity analyst defending telecommunication infrastructures via real-time log correlation, Sigma rule authoring, and red-team penetration testing.",
        degree: "Master Sécurité des Systèmes (Constantine 2)",
        career: "L2 SOC Analyst at CyberShield Algeria",
        skills: ["Threat Hunting", "Wazuh SIEM", "Sigma Rules", "Network Forensics", "Python SecOps"],
        source: "Credly Badge & University Archive (97% Verified)"
    },
    {
        id: "a6666666-6666-4666-8666-666666666666",
        firstName: "Meriem",
        lastName: "Benali",
        firstNameAr: "مريم",
        lastNameAr: "بن علي",
        title: "Embedded Firmware & Edge AI Engineer",
        domain: "IoT",
        subdomain: "TinyML & Ultra-Low-Power LoRaWAN",
        university: "USTO-MB",
        universityFull: "USTO-MB Oran (Master Systèmes Embarqués)",
        wilaya: "31",
        wilayaName: "Oran (وهران)",
        email: "m.benali@smartagri.dz",
        avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80",
        bio: "Embedded firmware specialist developing battery-optimized STM32/ESP32 sensor nodes with on-chip vibration anomaly detection for industrial agricultural pumps.",
        degree: "Master Systèmes Embarqués & IoT (USTO-MB)",
        career: "Edge AI Lead at SmartAgri IoT Technologies",
        skills: ["C/C++", "FreeRTOS", "TinyML (Edge Impulse)", "LoRaWAN", "STM32", "Hardware PCB"],
        source: "FabLab Oran & USTO-MB Archive (93% Verified)"
    },
    {
        id: "a7777777-7777-4777-8777-777777777777",
        firstName: "Farouk",
        lastName: "Meziani",
        firstNameAr: "فاروق",
        lastNameAr: "مزياني",
        title: "Senior Petroleum Data Engineer",
        domain: "Petroleum",
        subdomain: "Reservoir Telemetry & Production ETL",
        university: "UKMO",
        universityFull: "Ouargla University (Ingénieur Pétrolier)",
        wilaya: "30",
        wilayaName: "Ouargla / Hassi Messaoud",
        email: "f.meziani@berkine.dz",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
        bio: "Petroleum data engineer optimizing well performance monitoring, water cut decline curves, and automated MAP reporting across Berkine basin assets.",
        degree: "Ingénieur en Génie Pétrolier (UKMO Ouargla)",
        career: "Senior Data Engineer (Groupement Berkine)",
        skills: ["Python ETL", "Reservoir Simulation", "SCADA Integration", "SQL", "Decline Curve Analysis"],
        source: "Groupement Berkine Directory (99% Verified)"
    },
    {
        id: "a8888888-8888-4888-8888-888888888888",
        firstName: "Samira",
        lastName: "Khelil",
        firstNameAr: "سميرة",
        lastNameAr: "خليل",
        title: "Core Network & 5G Specialist",
        domain: "Telecom",
        subdomain: "Optical Backbones & Massive MIMO",
        university: "UABB",
        universityFull: "Tlemcen University (Master Télécoms)",
        wilaya: "13",
        wilayaName: "Tlemcen (تلمسان)",
        email: "s.khelil@algerietelecom.dz",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
        bio: "Telecommunications engineer managing high-speed fiber optic backbones and beamforming optimization for dense 5G urban networks.",
        degree: "Master en Télécommunications (UABB Tlemcen)",
        career: "5G Infrastructure Lead (Algérie Télécom)",
        skills: ["5G Core", "Massive MIMO", "Optical DWDM", "IPsec", "Network Routing"],
        source: "Algérie Télécom Staff Registry (92% Verified)"
    },
    {
        id: "a9999999-9999-4999-8999-999999999999",
        firstName: "Tarek",
        lastName: "Benabdallah",
        firstNameAr: "طارق",
        lastNameAr: "بن عبد الله",
        title: "Industrial Robotics & Vision Lead",
        domain: "Robotics",
        subdomain: "Edge Vision & Automated Inspection",
        university: "UC1",
        universityFull: "Constantine 1 Mentouri (Master Automatique)",
        wilaya: "19",
        wilayaName: "Sétif / Constantine",
        email: "t.benabdallah@robotics.dz",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
        bio: "Industrial automation specialist deploying automated quality defect segmentation models on Edge TPUs and robotic pick-and-place conveyor cells.",
        degree: "Master en Automatique & Vision (UC1 Constantine)",
        career: "Computer Vision Automation Lead",
        skills: ["Edge TPU", "OpenCV", "YOLOv8", "Industrial SCADA", "ROS 2"],
        source: "IEEE Conference Author & Scholar (96% Verified)"
    },
    {
        id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
        firstName: "Houda",
        lastName: "Zerrouki",
        firstNameAr: "هدى",
        lastNameAr: "زروقي",
        title: "Smart Grid & Solar Energy Analyst",
        domain: "Energy",
        subdomain: "High-Voltage PV Integration",
        university: "UABB",
        universityFull: "Tlemcen University (Master Énergies Renouvelables)",
        wilaya: "06",
        wilayaName: "Béjaïa / Tlemcen",
        email: "h.zerrouki@sonelgaz.dz",
        avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
        bio: "Power systems researcher conducting dynamic load-flow simulations and voltage stability modeling for large-scale 100MW solar farm grid integration.",
        degree: "Master en Énergies Renouvelables (UABB)",
        career: "Grid Integration Senior Analyst (Sonelgaz/Renewables)",
        skills: ["PowerWorld", "MATLAB Simulink", "PV Modeling", "Transient Stability", "Smart Inverters"],
        source: "ResearchGate & IEEE PES (95% Verified)"
    }
];

// 2. Universities & GIS Nodes (Exclusively Algerian Territory)
const GIS_NODES = [
    { id: "1", name: "USTHB Bab Ezzouar", nameAr: "جامعة هواري بومدين", city: "Algiers (16)", coords: [36.7118, 3.1818], type: "univ", domain: "Computer Science, AI, Mathematics", code: "USTHB", alumni: ["Amina Mansouri (DataLab Algérie)"] },
    { id: "2", name: "ESI Algiers (Oued Smar)", nameAr: "المدرسة الوطنية العليا للإعلام الآلي", city: "Algiers (16)", coords: [36.7050, 3.1558], type: "univ", domain: "Software Engineering & Cloud", code: "ESI", alumni: ["Yacine Belkacem (DevOps Architect)"] },
    { id: "3", name: "ENSIA (Sidi Abdellah)", nameAr: "المدرسة الوطنية العليا للذكاء الاصطناعي", city: "Algiers (16)", coords: [36.7025, 2.8872], type: "univ", domain: "AI, Deep Learning & Vision", code: "ENSIA", alumni: ["Dr. Seif Eddine Bouziane (ENSIA)"] },
    { id: "4", name: "Badji Mokhtar Annaba (UBMA)", nameAr: "جامعة باجي مختار - عنابة", city: "Annaba (23)", coords: [36.8986, 7.7472], type: "univ", domain: "Geomatics, Mining, Spatial AI", code: "UBMA", alumni: ["Dr. Seif Bouziane (Ph.D.)", "Lina Chaouche (GigaGeo)"] },
    { id: "5", name: "Constantine 1 (Mentouri)", nameAr: "جامعة الإخوة منتوري - قسنطينة", city: "Constantine (25)", coords: [36.3533, 6.6219], type: "univ", domain: "Robotics, Automation, Vision", code: "UC1", alumni: ["Tarek Benabdallah (Robotics Lead)"] },
    { id: "6", name: "Constantine 2 (Mehri)", nameAr: "جامعة عبد الحميد مهري - قسنطينة", city: "Constantine (25)", coords: [36.2417, 6.5817], type: "univ", domain: "Cybersecurity, SOC Defense", code: "UC2", alumni: ["Karim Haddad (SOC Analyst)"] },
    { id: "7", name: "USTO-MB Oran", nameAr: "جامعة محمد بوضياف - وهران", city: "Oran (31)", coords: [35.6989, -0.5847], type: "univ", domain: "Embedded IoT, TinyML, LoRaWAN", code: "USTO-MB", alumni: ["Meriem Benali (SmartAgri)"] },
    { id: "8", name: "University of Tlemcen", nameAr: "جامعة أبو بكر بلقايد - تلمسان", city: "Tlemcen (13)", coords: [34.8828, -1.3197], type: "univ", domain: "Telecommunications & Smart Grids", code: "UABB", alumni: ["Samira Khelil (Algérie Télécom)", "Houda Zerrouki (Sonelgaz)"] },
    { id: "9", name: "University of Ouargla (UKMO)", nameAr: "جامعة قاصدي مرباح - ورقلة", city: "Ouargla (30)", coords: [31.9536, 5.3283], type: "univ", domain: "Petroleum & Reservoir Engineering", code: "UKMO", alumni: ["Farouk Meziani (Berkine)"] },
    { id: "10", name: "Groupement Berkine Base", nameAr: "مجمع بركين - حاسي مسعود", city: "Hassi Messaoud (30)", coords: [31.6700, 6.0600], type: "energy", domain: "Hydrocarbons Production & Telemetry", code: "BERKINE", alumni: ["Farouk Meziani (Senior Petroleum Data Eng)"] }
];

// 3. Tab Navigation
let mapInstance = null;

function switchTab(tabId) {
    document.querySelectorAll('.tab-pane').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('active', 'text-slate-200'));

    const activeContent = document.getElementById(`tab-content-${tabId}`);
    if (activeContent) activeContent.classList.remove('hidden');

    const activeNav = document.getElementById(`nav-${tabId}`);
    if (activeNav) activeNav.classList.add('active');

    if (tabId === 'analytics') renderCharts();
    if (tabId === 'map') {
        setTimeout(() => {
            initMap();
        }, 100);
    }
}

// 4. Initialize Leaflet Map (Restricted EXCLUSIVELY to Algeria)
function initMap() {
    if (mapInstance) {
        mapInstance.invalidateSize();
        return;
    }

    // Strict Algerian Bounds (Southwest to Northeast corners)
    const algeriaBounds = [
        [18.9, -8.7], // South: In Guezzam / Tindouf
        [37.2, 12.0]  // North: Mediterranean / El Kala
    ];

    // Initialize Map with strict bounds & non-panning outside Algeria
    mapInstance = L.map('algeria-map', {
        center: [30.5, 2.5],
        zoom: 5.6,
        minZoom: 5.2,
        maxZoom: 12,
        maxBounds: algeriaBounds,
        maxBoundsViscosity: 1.0, // 100% lock preventing dragging outside Algeria
        attributionControl: false
    });

    // Dark Map Tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(mapInstance);

    // Inverted Mask: Dim / Blackout the rest of the world outside Algeria
    // Outer box covers the world; inner hole is Algeria boundary
    const worldOuter = [
        [-90, -180],
        [-90, 180],
        [90, 180],
        [90, -180],
        [-90, -180]
    ];

    // Build Inverted GeoJSON Polygon Mask
    const invertedMask = {
        "type": "Feature",
        "geometry": {
            "type": "Polygon",
            "coordinates": [
                worldOuter,
                ALGERIA_BOUNDARY_COORDS[0] // Hole: Algeria border polygon
            ]
        }
    };

    L.geoJSON(invertedMask, {
        style: {
            fillColor: '#020617', // Match body dark background
            fillOpacity: 0.96,     // Darkens everything outside Algeria
            stroke: false
        }
    }).addTo(mapInstance);

    // Draw Glowing Emerald Border along Algeria's official frontier
    const algeriaFrontier = {
        "type": "Feature",
        "geometry": {
            "type": "Polygon",
            "coordinates": ALGERIA_BOUNDARY_COORDS
        }
    };

    const algeriaLayer = L.geoJSON(algeriaFrontier, {
        style: {
            color: '#10b981',       // Emerald border
            weight: 2.2,
            opacity: 0.9,
            fillColor: '#10b981',
            fillOpacity: 0.04
        }
    }).addTo(mapInstance);

    // Add Algerian Academic & Industry Markers
    GIS_NODES.forEach(node => {
        const isUniv = node.type === 'univ';
        const customIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div class="custom-pin ${isUniv ? 'univ' : 'energy'}">
                     <i class="lucide-${isUniv ? 'graduation-cap' : 'flame'}"></i>
                   </div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
            popupAnchor: [0, -14]
        });

        const marker = L.marker(node.coords, { icon: customIcon }).addTo(mapInstance);

        // Marker Popup
        marker.bindPopup(`
            <div class="p-1">
                <div class="text-[10px] font-bold uppercase tracking-wider ${isUniv ? 'text-emerald-400' : 'text-amber-400'}">${isUniv ? '🎓 University Pole' : '🛢️ Industrial Hub'}</div>
                <h4 class="font-bold text-sm text-white">${node.name}</h4>
                <div class="text-[11px] text-slate-400 font-arabic mb-2">${node.nameAr}</div>
                <div class="text-[11px] text-slate-300 mb-2"><strong>Focus:</strong> ${node.domain}</div>
                <button onclick="selectNodeFromMap('${node.id}')" class="w-full py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[10px] transition">
                    Inspect Institution Details →
                </button>
            </div>
        `);

        marker.on('click', () => {
            selectNodeFromMap(node.id);
        });
    });

    // Fit map view tightly to Algeria
    mapInstance.fitBounds(algeriaLayer.getBounds(), { padding: [15, 15] });
}

function selectNodeFromMap(id) {
    const node = GIS_NODES.find(n => n.id === id);
    if (!node) return;

    document.getElementById('sidebar-node-title').innerText = node.name;
    document.getElementById('sidebar-node-ar').innerText = node.nameAr;
    document.getElementById('sidebar-node-city').innerText = node.city;
    document.getElementById('sidebar-node-domain').innerText = node.domain;
    document.getElementById('sidebar-node-alumni').innerHTML = node.alumni.map(a => `<div>• ${a}</div>`).join('');
    
    const btn = document.getElementById('sidebar-filter-btn');
    btn.setAttribute('onclick', `filterByUniv('${node.code}')`);
    btn.innerHTML = `<i data-lucide="users" class="w-4 h-4"></i> View Profiles From ${node.code}`;
    
    lucide.createIcons();
}

function flyToRegion(region) {
    if (!mapInstance) return;
    switch (region) {
        case 'algeria':
            mapInstance.flyTo([30.5, 2.5], 5.6);
            break;
        case 'algiers':
            mapInstance.flyTo([36.71, 3.10], 11);
            selectNodeFromMap('1');
            break;
        case 'east':
            mapInstance.flyTo([36.6, 7.2], 9);
            selectNodeFromMap('4');
            break;
        case 'west':
            mapInstance.flyTo([35.3, -0.9], 9);
            selectNodeFromMap('7');
            break;
        case 'south':
            mapInstance.flyTo([31.8, 5.7], 9);
            selectNodeFromMap('10');
            break;
    }
}

// 5. Render Profile Cards
function renderProfiles() {
    const domainFilter = document.getElementById('filter-domain').value;
    const univFilter = document.getElementById('filter-university').value;
    const wilayaFilter = document.getElementById('filter-wilaya').value;
    const searchVal = document.getElementById('global-search-input').value.toLowerCase().trim();

    const filtered = PROFILES.filter(p => {
        const matchDomain = (domainFilter === 'all') || p.domain.includes(domainFilter);
        const matchUniv = (univFilter === 'all') || p.university === univFilter;
        const matchWilaya = (wilayaFilter === 'all') || p.wilaya === wilayaFilter;
        
        const textToSearch = `${p.firstName} ${p.lastName} ${p.firstNameAr} ${p.lastNameAr} ${p.bio} ${p.skills.join(' ')} ${p.universityFull} ${p.wilayaName}`.toLowerCase();
        const matchSearch = searchVal === '' || textToSearch.includes(searchVal);

        return matchDomain && matchUniv && matchWilaya && matchSearch;
    });

    document.getElementById('profile-count').innerText = filtered.length;

    const grid = document.getElementById('profiles-grid');
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-12 text-center text-slate-500">
                <i data-lucide="search-x" class="w-10 h-10 mx-auto mb-3 text-slate-600"></i>
                <p class="text-sm font-semibold">No competency profiles matching your criteria.</p>
                <button onclick="clearSearch()" class="mt-3 text-xs text-emerald-400 hover:underline">Reset Filters</button>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="profile-card bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 flex flex-col justify-between">
            <div>
                <!-- Top Header -->
                <div class="flex items-start justify-between gap-3 mb-4">
                    <div class="flex items-center gap-3">
                        <img src="${p.avatar}" alt="${p.firstName}" class="w-12 h-12 rounded-xl object-cover border border-slate-700">
                        <div>
                            <h3 class="font-bold text-sm text-white flex items-center gap-1.5">
                                ${p.firstName} ${p.lastName}
                                <span class="text-xs text-slate-400 font-arabic">(${p.firstNameAr})</span>
                            </h3>
                            <p class="text-xs text-emerald-400 font-medium">${p.title}</p>
                        </div>
                    </div>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-950 border border-slate-800 text-slate-400">${p.university}</span>
                </div>

                <!-- Bio -->
                <p class="text-xs text-slate-300 line-clamp-3 mb-4 leading-relaxed">${p.bio}</p>

                <!-- Skill Badges -->
                <div class="flex flex-wrap gap-1.5 mb-4">
                    ${p.skills.slice(0, 3).map(s => `<span class="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[10px] text-slate-400 font-mono">${s}</span>`).join('')}
                    ${p.skills.length > 3 ? `<span class="px-1.5 py-0.5 text-[10px] text-slate-500 font-bold">+${p.skills.length - 3}</span>` : ''}
                </div>
            </div>

            <!-- Footer Card -->
            <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span class="text-[11px] text-slate-400 flex items-center gap-1">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-500"></i> ${p.wilayaName.split('/')[0]}
                </span>
                <button onclick="openProfileModal('${p.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold text-xs border border-emerald-500/20 transition flex items-center gap-1">
                    Details <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                </button>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
}

// 6. Universities Grid
function renderUniversities() {
    const grid = document.getElementById('universities-grid');
    grid.innerHTML = GIS_NODES.filter(n => n.type === 'univ').map(u => `
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-emerald-500/30 transition">
            <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-emerald-400">
                    <i data-lucide="graduation-cap" class="w-5 h-5"></i>
                </div>
                <div>
                    <h3 class="font-bold text-sm text-white">${u.name}</h3>
                    <p class="text-xs text-slate-400 flex items-center gap-1">
                        <i data-lucide="map-pin" class="w-3 h-3 text-slate-500"></i> ${u.city}
                    </p>
                </div>
            </div>
            <div class="text-xs text-slate-300 font-medium mb-3">
                <span class="text-slate-500">Domain:</span> ${u.domain}
            </div>
            <div class="flex items-center justify-between pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                <button onclick="zoomToPole('${u.id}')" class="text-teal-400 hover:underline flex items-center gap-1">
                    <i data-lucide="map" class="w-3 h-3"></i> View on GIS Map
                </button>
                <button onclick="filterByUniv('${u.code}')" class="text-emerald-400 font-semibold hover:underline">Alumni Profiles →</button>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

function zoomToPole(id) {
    switchTab('map');
    const node = GIS_NODES.find(n => n.id === id);
    if (node && mapInstance) {
        mapInstance.flyTo(node.coords, 12);
        selectNodeFromMap(id);
    }
}

function filterByUniv(univCode) {
    switchTab('profiles');
    document.getElementById('filter-university').value = univCode;
    renderProfiles();
}

// 7. Render Synergies Table
function renderSynergies() {
    const synergies = [
        {
            profiles: "Lina Chaouche + Meriem Benali",
            institutions: "UBMA Annaba + USTO-MB Oran",
            nexus: "Satellite GIS + LoRaWAN TinyML",
            deliverable: "Automated oil pipeline corridor encroachment and remote pump vibration alerts."
        },
        {
            profiles: "Dr. Seif Bouziane + Farouk Meziani",
            institutions: "ENSIA Algiers + UKMO Ouargla",
            nexus: "Deep Neural Forecasting + Reservoir Physics",
            deliverable: "Dynamic well pressure decline curve estimation with Monte Carlo confidence intervals."
        },
        {
            profiles: "Amina Mansouri + Yacine Belkacem",
            institutions: "USTHB Algiers + ESI Algiers",
            nexus: "Darija LLM Fine-Tuning + Multi-Region K8s",
            deliverable: "High-throughput real-time citizen & enterprise feedback conversational API."
        },
        {
            profiles: "Karim Haddad + Samira Khelil",
            institutions: "Constantine 2 + Tlemcen University",
            nexus: "Threat Hunting + 5G Backbone Telemetry",
            deliverable: "Zero-trust SOC correlation rules safeguarding national optical and mobile backbones."
        }
    ];

    const tbody = document.getElementById('synergies-table-body');
    tbody.innerHTML = synergies.map(s => `
        <tr class="hover:bg-slate-950/50 transition">
            <td class="p-3.5 font-bold text-emerald-400">${s.profiles}</td>
            <td class="p-3.5 text-slate-300 font-mono text-[11px]">${s.institutions}</td>
            <td class="p-3.5 font-medium text-white">${s.nexus}</td>
            <td class="p-3.5 text-slate-400 text-[11px]">${s.deliverable}</td>
        </tr>
    `).join('');
}

// 8. Modal Handlers
function openProfileModal(id) {
    const p = PROFILES.find(x => x.id === id);
    if (!p) return;

    const modalContent = document.getElementById('modal-content');
    modalContent.innerHTML = `
        <div class="flex items-center gap-4 mb-6">
            <img src="${p.avatar}" alt="${p.firstName}" class="w-16 h-16 rounded-2xl object-cover border border-slate-700">
            <div>
                <h2 class="text-xl font-bold text-white flex items-center gap-2">
                    ${p.firstName} ${p.lastName}
                    <span class="text-sm text-slate-400 font-arabic">(${p.firstNameAr} ${p.lastNameAr})</span>
                </h2>
                <p class="text-xs text-emerald-400 font-semibold">${p.title}</p>
                <p class="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5 text-slate-500"></i> ${p.wilayaName} • ${p.email}
                </p>
            </div>
        </div>

        <div class="space-y-4 text-xs">
            <div>
                <h4 class="font-bold text-white mb-1 uppercase tracking-wider text-[10px] text-slate-400">Executive Summary</h4>
                <p class="text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800">${p.bio}</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span class="text-[10px] text-slate-400 uppercase font-bold block mb-1">🎓 Academic Milestone</span>
                    <strong class="text-white">${p.degree}</strong>
                    <div class="text-[11px] text-slate-400 mt-1">${p.universityFull}</div>
                </div>
                <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span class="text-[10px] text-slate-400 uppercase font-bold block mb-1">💼 Professional Post</span>
                    <strong class="text-white">${p.career}</strong>
                    <div class="text-[11px] text-emerald-400 mt-1">Domain: ${p.domain}</div>
                </div>
            </div>

            <div>
                <h4 class="font-bold text-white mb-2 uppercase tracking-wider text-[10px] text-slate-400">Core Technical Stack</h4>
                <div class="flex flex-wrap gap-1.5">
                    ${p.skills.map(s => `<span class="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono text-xs">${s}</span>`).join('')}
                </div>
            </div>

            <div class="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px]">
                <span class="text-slate-400 flex items-center gap-1">
                    <i data-lucide="shield-check" class="w-4 h-4 text-emerald-400"></i> ${p.source}
                </span>
                <span class="font-mono text-slate-600">UUID: ${p.id.slice(0, 8)}...</span>
            </div>
        </div>
    `;

    document.getElementById('profile-modal').classList.remove('hidden');
    document.getElementById('profile-modal').classList.add('flex');
    lucide.createIcons();
}

function closeProfileModal() {
    document.getElementById('profile-modal').classList.add('hidden');
    document.getElementById('profile-modal').classList.remove('flex');
}

function openSemanticSearchModal() {
    document.getElementById('semantic-search-modal').classList.remove('hidden');
    document.getElementById('semantic-search-modal').classList.add('flex');
    lucide.createIcons();
}

function closeSemanticSearchModal() {
    document.getElementById('semantic-search-modal').classList.add('hidden');
    document.getElementById('semantic-search-modal').classList.remove('flex');
}

function executeModalVectorSearch() {
    const query = document.getElementById('ai-modal-input').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('modal-ai-results');
    
    if (!query) return;

    // Simulate RAG cosine similarity scoring
    const scored = PROFILES.map(p => {
        let score = 0.65;
        const text = `${p.skills.join(' ')} ${p.bio} ${p.domain} ${p.university}`.toLowerCase();
        if (text.includes('nlp') || text.includes('darija') || text.includes('mlops')) score += 0.28;
        if (text.includes('gis') || text.includes('pipeline') || text.includes('satellite')) score += 0.25;
        if (text.includes('cloud') || text.includes('kubernetes') || text.includes('go')) score += 0.26;
        if (text.includes('tinyml') || text.includes('lorawan') || text.includes('iot')) score += 0.27;
        return { profile: p, similarity: Math.min(0.98, (score + Math.random() * 0.05)).toFixed(3) };
    }).sort((a, b) => b.similarity - a.similarity).slice(0, 3);

    resultsContainer.innerHTML = scored.map(r => `
        <div onclick="openProfileModal('${r.profile.id}')" class="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl cursor-pointer transition flex items-center justify-between">
            <div>
                <div class="font-bold text-xs text-white">${r.profile.firstName} ${r.profile.lastName} (${r.profile.university})</div>
                <div class="text-[11px] text-slate-400">${r.profile.title}</div>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800">
                Score: ${r.similarity}
            </span>
        </div>
    `).join('');

    resultsContainer.classList.remove('hidden');
}

function runRagQuery() {
    const q = document.getElementById('rag-query-input').value.trim();
    const container = document.getElementById('rag-result-container');
    if (!q) return;

    container.innerHTML = `
        <div class="text-emerald-400 font-bold mb-1">⚡ Query Embedding: 384-d vector (multilingual-e5-small)</div>
        <div class="text-slate-400 mb-2">Vector representation: [0.0312, -0.0481, 0.0912, 0.0118, -0.0721, ... 379 more dimensions]</div>
        <div class="border-t border-slate-800 pt-2 text-slate-200">
            <strong>Top Semantic Match:</strong> Lina Chaouche (Score: 0.941) — Specialized in Sentinel-2 automated satellite surveillance and PyQGIS GIS pipelines for pipeline corridors.
        </div>
    `;
    container.classList.remove('hidden');
}

// 9. Live Search
function handleLiveSearch() {
    const val = document.getElementById('global-search-input').value;
    const clearBtn = document.getElementById('clear-search-btn');
    if (val.trim()) {
        clearBtn.classList.remove('hidden');
    } else {
        clearBtn.classList.add('hidden');
    }
    renderProfiles();
}

function clearSearch() {
    document.getElementById('global-search-input').value = '';
    document.getElementById('filter-domain').value = 'all';
    document.getElementById('filter-university').value = 'all';
    document.getElementById('filter-wilaya').value = 'all';
    document.getElementById('clear-search-btn').classList.add('hidden');
    renderProfiles();
}

function applyQuickFilter(keyword) {
    document.getElementById('global-search-input').value = keyword;
    handleLiveSearch();
}

// 10. Charts
let chartDomainsInstance = null;
let chartWilayasInstance = null;

function renderCharts() {
    if (chartDomainsInstance) return;

    // Domains Chart
    const ctx1 = document.getElementById('chart-domains').getContext('2d');
    chartDomainsInstance = new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: ['AI & ML', 'Cloud & DevOps', 'GIS & Spatial', 'Cybersecurity', 'IoT & Embedded', 'Petroleum', 'Telecoms', 'Robotics', 'Energy'],
            datasets: [{
                data: [2, 1, 1, 1, 1, 1, 1, 1, 1],
                backgroundColor: [
                    '#10b981', '#06b6d4', '#3b82f6', '#ef4444', 
                    '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6', '#84cc16'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 10 } } }
            }
        }
    });

    // Wilayas Chart
    const ctx2 = document.getElementById('chart-wilayas').getContext('2d');
    chartWilayasInstance = new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['Algiers (16)', 'Annaba (23)', 'Constantine (25)', 'Oran (31)', 'Ouargla (30)', 'Tlemcen (13)', 'Sétif (19)', 'Béjaïa (06)'],
            datasets: [{
                label: 'Profiles Count',
                data: [3, 2, 1, 1, 1, 1, 1, 1],
                backgroundColor: '#10b981',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { ticks: { color: '#94a3b8', font: { size: 10 } }, grid: { display: false } },
                y: { ticks: { color: '#94a3b8', stepSize: 1 }, grid: { color: '#1e293b' } }
            }
        }
    });
}

// Initial Run
document.addEventListener('DOMContentLoaded', () => {
    renderProfiles();
    renderUniversities();
    renderSynergies();
});
