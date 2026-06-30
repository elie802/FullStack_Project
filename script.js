// ===========================
// F1 DATA DEFINITIONS
// ===========================

const CIRCUITS_DATA = [
    {
        id: 1,
        name: 'Monaco Grand Prix',
        country: 'Monaco',
        type: 'Street',
        founded: 1929,
        length: 3.337,
        turns: 19,
        emoji: '🏎️',
        description: 'The most prestigious and iconic F1 circuit, featuring narrow street-level racing.',
        characteristics: [
            'Tight corners requiring precision',
            'No run-off areas',
            'Street-level racing',
            'Historically challenging for overtaking'
        ],
        engineeringChallenges: {
            suspension: 'Stiff suspension required for street circuit impacts and bumps',
            aerodynamics: 'Reduced downforce setup; moderate wing angles to prioritize straightline speed',
            braking: 'High brake wear; frequent heavy braking events',
            tires: 'Street-compound sensitive; risk of overheating'
        },
        recordHolder: 'Lewis Hamilton',
        recordTime: '1:12.909',
        fastestCorner: 'Casino Square',
        avgSpeed: 'Lowest on calendar (~161 km/h)',
        drs: false
    },
    {
        id: 2,
        name: 'Monza - Autodromo di Monza',
        country: 'Italy',
        type: 'Permanent',
        founded: 1910,
        length: 5.793,
        turns: 11,
        emoji: '⚡',
        description: 'The fastest circuit on the calendar, demanding high-speed aero and powerful engines.',
        characteristics: [
            'Highest average speeds on calendar',
            'Minimal downforce requirements',
            'Long straights with DRS zones',
            'High-speed corners requiring precision'
        ],
        engineeringChallenges: {
            suspension: 'Soft suspension for aerodynamic efficiency; smooth flow preferred',
            aerodynamics: 'Minimal downforce configuration; maximum speed mode setup',
            braking: 'Extreme braking distances; hybrid system crucial',
            tires: 'Soft compounds to maximize grip on slippery asphalt'
        },
        recordHolder: 'Rubens Barrichello',
        recordTime: '1:21.046',
        fastestCorner: 'Parabolica',
        avgSpeed: 'Highest on calendar (~240 km/h)',
        drs: true
    },
    {
        id: 3,
        name: 'Circuit de Spa-Francorchamps',
        country: 'Belgium',
        type: 'Permanent',
        founded: 1925,
        length: 7.004,
        turns: 19,
        emoji: '🌧️',
        description: 'A high-speed road course famous for weather variability and demand for aerodynamic balance.',
        characteristics: [
            'Long straights and high-speed corners',
            'Elevation changes throughout track',
            'Unpredictable weather conditions',
            'Mix of high-speed and technical sections'
        ],
        engineeringChallenges: {
            suspension: 'Medium-stiff setup; complex damping adjustment for varied corners',
            aerodynamics: 'Medium-high downforce; balance between speed and grip',
            braking: 'Moderate braking demands; powerful cooling systems needed',
            tires: 'Intermediate strategies; wet tires frequently needed'
        },
        recordHolder: 'Lewis Hamilton',
        recordTime: '1:46.286',
        fastestCorner: 'Eau Rouge/Raidillon',
        avgSpeed: 'High (~225 km/h average)',
        drs: true
    },
    {
        id: 4,
        name: 'Silverstone Circuit',
        country: 'United Kingdom',
        type: 'Permanent',
        founded: 1948,
        length: 5.891,
        turns: 18,
        emoji: '🏁',
        description: 'Home of British motorsport; fast road course with flowing corners and variable weather.',
        characteristics: [
            'Fast, flowing layout',
            'High-speed corners',
            'Variable weather exposure',
            'Long main straight'
        ],
        engineeringChallenges: {
            suspension: 'Medium downforce setup; balance for high-speed corners',
            aerodynamics: 'Medium-high downforce configuration',
            braking: 'Significant braking zones; hybrid efficiency important',
            tires: 'Soft compounds; tire management critical'
        },
        recordHolder: 'Lewis Hamilton',
        recordTime: '1:27.369',
        fastestCorner: '130R',
        avgSpeed: '~225 km/h',
        drs: true
    },
    {
        id: 5,
        name: 'Circuit Gilles Villeneuve',
        country: 'Canada',
        type: 'Street',
        founded: 1978,
        length: 4.361,
        turns: 13,
        emoji: '🍁',
        description: 'A hybrid street circuit combining permanent infrastructure with street elements.',
        characteristics: [
            'Mix of street and permanent circuit',
            'Wall-lined sections',
            'Demanding corner entries',
            'Moderate braking zones'
        ],
        engineeringChallenges: {
            suspension: 'Stiff setup for street impacts; medium downforce',
            aerodynamics: 'Medium downforce; balance between acceleration and grip',
            braking: 'Frequent, heavy braking events',
            tires: 'Street-grade compounds; overheating risk'
        },
        recordHolder: 'Sebastian Vettel',
        recordTime: '1:02.939',
        fastestCorner: 'Turn 1 (L\'Épingle)',
        avgSpeed: '~185 km/h',
        drs: true
    },
    {
        id: 6,
        name: 'Suzuka International Racing Course',
        country: 'Japan',
        type: 'Permanent',
        founded: 1962,
        length: 5.807,
        turns: 18,
        emoji: '🗾',
        description: 'One of the greatest circuits; figure-eight layout demands precise car control and balance.',
        characteristics: [
            'Figure-eight layout',
            'High-speed corners throughout',
            'Challenging weather',
            'Iconic turn 1 (130R equivalent)'
        ],
        engineeringChallenges: {
            suspension: 'High downforce setup; complex corner entries and exits',
            aerodynamics: 'High downforce configuration for mid-corner speed',
            braking: 'Complex brake patterns; demanding pedal modulation',
            tires: 'Medium-hard compounds; tire warmup critical'
        },
        recordHolder: 'Sebastian Vettel',
        recordTime: '1:30.983',
        fastestCorner: '130R',
        avgSpeed: '~215 km/h',
        drs: true
    },
    {
        id: 7,
        name: 'Melbourne Grand Prix Circuit',
        country: 'Australia',
        type: 'Street',
        founded: 1996,
        length: 5.303,
        turns: 16,
        emoji: '🦘',
        description: 'Street circuit used only for F1; variable conditions and sandy surface.',
        characteristics: [
            'Park-based street circuit',
            'Sandy surface conditions',
            'Variable grip levels',
            'Frequent safety car zones'
        ],
        engineeringChallenges: {
            suspension: 'Stiff suspension for street impacts and surface variability',
            aerodynamics: 'Reduced downforce; medium-low wing angles',
            braking: 'Heavy braking zones; inconsistent track surface',
            tires: 'Low-grip compounds; tire warm-up management crucial'
        },
        recordHolder: 'Charles Leclerc',
        recordTime: '1:24.125',
        fastestCorner: 'Turn 9-10 chicane',
        avgSpeed: '~175 km/h',
        drs: true
    },
    {
        id: 8,
        name: 'Circuit of the Americas',
        country: 'United States',
        type: 'Permanent',
        founded: 2012,
        length: 5.515,
        turns: 20,
        emoji: '🇺🇸',
        description: 'Modern F1 facility with elevation changes and combination corners.',
        characteristics: [
            'Modern facility with elevation changes',
            'Turn 1 inspired by Suzuka\'s 130R',
            'Technical layout throughout',
            'High-speed corners'
        ],
        engineeringChallenges: {
            suspension: 'Medium-high downforce setup; elevation-aware tuning',
            aerodynamics: 'Medium-high downforce; aero stability crucial',
            braking: 'Varied braking demands throughout track',
            tires: 'Soft to medium compounds'
        },
        recordHolder: 'Max Verstappen',
        recordTime: '1:36.169',
        fastestCorner: 'Turn 1',
        avgSpeed: '~190 km/h',
        drs: true
    },
    {
        id: 9,
        name: 'Autodromo José María de Azcárraga',
        country: 'Mexico',
        type: 'Permanent',
        founded: 1962,
        length: 4.304,
        turns: 17,
        emoji: '🇲🇽',
        description: 'High-altitude circuit in Mexico City; unique aerodynamic challenges.',
        characteristics: [
            'High altitude (2,250m)',
            'Thin air reduces downforce',
            'High-speed corners',
            'Unique atmospheric conditions'
        ],
        engineeringChallenges: {
            suspension: 'Medium downforce setup adapted for thin air',
            aerodynamics: 'Lower downforce values due to air density; power gains compensated',
            braking: 'Long braking zones; altitude affects cooling',
            tires: 'Medium-soft compounds; altitude affects grip'
        },
        recordHolder: 'Lewis Hamilton',
        recordTime: '1:17.774',
        fastestCorner: 'Turn 1',
        avgSpeed: '~190 km/h',
        drs: true
    },
    {
        id: 10,
        name: 'Hungaroring',
        country: 'Hungary',
        type: 'Permanent',
        founded: 1986,
        length: 4.381,
        turns: 14,
        emoji: '🇭🇺',
        description: 'Tight, technical circuit with minimal overtaking; demanding tire management.',
        characteristics: [
            'Tight corners with minimal straightaways',
            'Low average speeds',
            'Minimal DRS opportunities',
            'Demanding tire strategy'
        ],
        engineeringChallenges: {
            suspension: 'High downforce setup; tight corner navigation',
            aerodynamics: 'High downforce configuration; medium-high wing angles',
            braking: 'Frequent, light-to-moderate braking events',
            tires: 'Soft to ultra-soft compounds; overheating risk'
        },
        recordHolder: 'Lewis Hamilton',
        recordTime: '1:16.627',
        fastestCorner: 'Turn 4-5',
        avgSpeed: '~165 km/h',
        drs: false
    },
    {
        id: 11,
        name: 'Singapore Grand Prix',
        country: 'Singapore',
        type: 'Street',
        founded: 2008,
        length: 5.065,
        turns: 23,
        emoji: '🌃',
        description: 'Night race on tight street circuit; physically and mentally demanding.',
        characteristics: [
            'Night-time street racing',
            'Tight, technical corners',
            'Maximum corners on calendar',
            'Long, physically demanding race'
        ],
        engineeringChallenges: {
            suspension: 'High downforce street setup; vibration management',
            aerodynamics: 'High downforce configuration; cooling challenges under lights',
            braking: 'Constant, heavy braking; brake management critical',
            tires: 'Soft compounds; thermal management under night lights'
        },
        recordHolder: 'Sebastian Vettel',
        recordTime: '1:42.236',
        fastestCorner: 'Turn 7',
        avgSpeed: '~155 km/h',
        drs: false
    },
    {
        id: 12,
        name: 'Abu Dhabi Grand Prix',
        country: 'United Arab Emirates',
        type: 'Permanent',
        founded: 2009,
        length: 5.554,
        turns: 21,
        emoji: '🏜️',
        description: 'Modern desert circuit; variable conditions and long straights.',
        characteristics: [
            'Modern facility in desert',
            'Long straights with DRS zones',
            'Mix of high-speed and technical sections',
            'Changeable light and wind conditions'
        ],
        engineeringChallenges: {
            suspension: 'Medium downforce setup; wind adaptation',
            aerodynamics: 'Medium downforce; wind sensitivity management',
            braking: 'Significant braking zones; hybrid recovery crucial',
            tires: 'Medium-soft compounds; temperature management'
        },
        recordHolder: 'Lewis Hamilton',
        recordTime: '1:26.103',
        fastestCorner: 'Turn 5',
        avgSpeed: '~200 km/h',
        drs: true
    },
    {
        id: 13,
        name: 'Nürburgring',
        country: 'Germany',
        type: 'Permanent',
        founded: 2001,
        length: 4.574,
        turns: 17,
        emoji: '🏛️',
        description: 'Technical test track featuring a modern design for development and testing.',
        characteristics: [
            'Modern track layout',
            'Good balance of technical sections',
            'Variable elevation changes',
            'Multiple corner types'
        ],
        engineeringChallenges: {
            suspension: 'Versatile setup; good for testing various configurations',
            aerodynamics: 'Medium downforce; development focus on aero',
            braking: 'Moderate braking demands; test-friendly sections',
            tires: 'Various compounds; ideal for tire development'
        },
        recordHolder: 'Max Verstappen',
        recordTime: '1:33.847',
        fastestCorner: 'Turn 3',
        avgSpeed: '~185 km/h',
        drs: true
    },
    {
        id: 14,
        name: 'São Paulo Grand Prix',
        country: 'Brazil',
        type: 'Street',
        founded: 1990,
        length: 4.309,
        turns: 15,
        emoji: '🇧🇷',
        description: 'Tight urban circuit with weather challenges and demanding conditions.',
        characteristics: [
            'Tight street circuit',
            'Variable weather exposure',
            'Medium-speed corners',
            'Challenging visibility'
        ],
        engineeringChallenges: {
            suspension: 'High downforce street setup; street impacts',
            aerodynamics: 'High downforce; weather-sensitive setup',
            braking: 'Frequent, heavy braking events in quick succession',
            tires: 'Intermediate compounds frequently; wet weather adaptability'
        },
        recordHolder: 'Juan Manuel Fangio',
        recordTime: '1:25.305',
        fastestCorner: 'Turn 3',
        avgSpeed: '~180 km/h',
        drs: false
    },
    {
        id: 15,
        name: 'Baku City Circuit',
        country: 'Azerbaijan',
        type: 'Street',
        founded: 2016,
        length: 6.003,
        turns: 18,
        emoji: '🏗️',
        description: 'Street circuit with long straights and demanding technical sections.',
        characteristics: [
            'Long main straight',
            'Mix of street racing and wider sections',
            'Technical chicanes',
            'High-speed final sector'
        ],
        engineeringChallenges: {
            suspension: 'Medium downforce street setup; balance required',
            aerodynamics: 'Medium downforce; long straight optimization',
            braking: 'Heavy braking zones on main straight',
            tires: 'Medium compounds; street and permanent mix'
        },
        recordHolder: 'Charles Leclerc',
        recordTime: '1:43.009',
        fastestCorner: 'Turn 3-4',
        avgSpeed: '~190 km/h',
        drs: true
    }
];

const TELEMETRY_DATA = [
    {
        id: 1,
        name: 'Adaptive Front Wing',
        category: 'Aerodynamics',
        emoji: '🪽',
        description: 'Multi-element front wing that adjusts angle of attack dynamically',
        technicalSpecs: {
            'Drag Reduction': '8-15% depending on configuration',
            'Downforce Generation': '45-65% of total aero package',
            'Adjustment Methods': 'Pneumatic actuators, ERS controlled',
            'Material Composition': 'Carbon fiber composite'
        },
        performance: 'Critical for high-speed stability and low-speed downforce balance',
        applications: ['Monaco', 'Silverstone', 'Suzuka'],
        engineeringConcerns: 'Must balance downforce with drag; adjustment precision crucial'
    },
    {
        id: 2,
        name: 'DRS Flap System',
        category: 'Aerodynamics',
        emoji: '⬆️',
        description: 'Drag Reduction System flap for straightaway speed advantage',
        technicalSpecs: {
            'Drag Reduction': '25-30% in DRS zones',
            'Speed Gain': '15-20 km/h on straights',
            'Deployment Conditions': 'Within 1 second behind car or race lead',
            'Control Mechanism': 'Pneumatic actuators'
        },
        performance: 'Significant speed advantage on qualifying and overtaking',
        applications: ['Monza', 'Spa', 'Silverstone'],
        engineeringConcerns: 'Stability at extreme speeds; rear wing structural limits'
    },
    {
        id: 3,
        name: 'Active Suspension System',
        category: 'Suspension',
        emoji: '⬆️⬇️',
        description: 'Adjustable suspension that modifies ride height and aerodynamic balance dynamically',
        technicalSpecs: {
            'Ride Height Variation': '±10-15mm adjustable',
            'System Type': 'Hydro-pneumatic with sensors',
            'Control Points': '4-8 corner positions',
            'Response Time': '<50ms adjustment capability'
        },
        performance: 'Maintains optimal ride height for aero efficiency across speed ranges',
        applications: ['All circuits'],
        engineeringConcerns: 'Complexity increases reliability risks; sensor calibration critical'
    },
    {
        id: 4,
        name: 'Carbon Ceramic Brake System',
        category: 'Suspension',
        emoji: '🛑',
        description: 'High-performance braking system utilizing carbon-ceramic composite rotors',
        technicalSpecs: {
            'Rotor Temperature': '1000-1100°C operational range',
            'Braking Power': '5G deceleration capability',
            'Wear Resistance': 'Minimal; designed for multi-race duration',
            'Material Composition': 'Carbon-ceramic composite rotors with titanium carriers'
        },
        performance: 'Consistent braking force across temperature ranges; minimal fade',
        applications: ['Monaco', 'Singapore', 'Brazil'],
        engineeringConcerns: 'Requires warm-up laps; cold-start challenges'
    },
    {
        id: 5,
        name: 'Hybrid Energy Recovery System (ERS)',
        category: 'Powertrain',
        emoji: '🔋',
        description: 'Dual-motor system recovering kinetic and thermal energy; stores up to 4 MJ per lap',
        technicalSpecs: {
            'Harvested Power': '120 kW maximum deployment',
            'Storage Capacity': '4 MJ per lap maximum',
            'Motor-Generator Units': 'MGU-H (turbo), MGU-K (brake)'
        },
        performance: 'Provides 160+ additional HP boost; crucial for lap time on all circuits',
        applications: ['All circuits'],
        engineeringConcerns: 'Complex management; failures can cost race position'
    },
    {
        id: 6,
        name: 'V6 Turbo Hybrid Powerplant',
        category: 'Powertrain',
        emoji: '⚙️',
        description: 'Modern turbocharged V6 with hybrid electrical assist; produces 1050 HP combined',
        technicalSpecs: {
            'Engine Displacement': '1600cc',
            'Turbo Speed': '125,000 RPM maximum',
            'Combined Output': '1050 HP (850 ICE + 120 ERS)',
            'Fuel Consumption': '1.6 kg/lap target'
        },
        performance: 'Efficient power delivery with strong mid-range torque',
        applications: ['All circuits'],
        engineeringConcerns: 'Turbo lag management; ERS synchronization required'
    },
    {
        id: 7,
        name: 'Double Wishbone Suspension',
        category: 'Suspension',
        emoji: '🔗',
        description: 'Advanced independent suspension geometry optimizing camber and caster changes',
        technicalSpecs: {
            'Design Type': 'Double A-arm configuration',
            'Camber Adjustment': 'Real-time adjustment capable',
            'Stiffness': '1500-2500 N/mm per corner adjustable',
            'Travel Range': '±60mm vertical motion'
        },
        performance: 'Maintains optimal tire contact during cornering and braking',
        applications: ['All circuits'],
        engineeringConcerns: 'Complexity increases setup time; many adjustable parameters'
    },
    {
        id: 8,
        name: 'Pirelli Sport Compound Tires',
        category: 'Tires',
        emoji: '🛞',
        description: 'Precision-engineered tires with compound variation; Soft, Medium, Hard, Intermediate, Wet',
        technicalSpecs: {
            'Compounds': '5 distinct formulations',
            'Optimal Temperature': '80-100°C',
            'Grain Structure': 'Microscopic, heat-activated grip',
            'Durability Cycles': '40-60 laps per compound before degradation'
        },
        performance: 'Precise predictability; one-stop or two-stop strategy flexibility',
        applications: ['All circuits'],
        engineeringConcerns: 'Tire management critical; strategy execution essential'
    },
    {
        id: 9,
        name: 'Active DRS + Suspension Integration',
        category: 'Aerodynamics',
        emoji: '🔄',
        description: 'Integrated system combining DRS activation with suspension height adjustment',
        technicalSpecs: {
            'Deployment Sync': 'DRS flap + ride height lower synchronized',
            'Drag Reduction': 'Combined 35-40% reduction',
            'Speed Gain': '20-25 km/h enhancement',
            'Response Time': '<100ms combined activation'
        },
        performance: 'Maximized straightline speed while maintaining stability',
        applications: ['Monza', 'Abu Dhabi', 'Baku'],
        engineeringConcerns: 'Requires flawless integration; failure points multiply'
    },
    {
        id: 10,
        name: 'Differential Lock Control System',
        category: 'Suspension',
        emoji: '⚡',
        description: 'Electronic differential managing power distribution; crucial for corner exit traction',
        technicalSpecs: {
            'Lock Percentage': '0-100% adjustable mid-corner',
            'Control Sensors': 'Slip angle, lateral G, throttle position',
            'Response Bandwidth': '10 kHz feedback loop',
            'Calibration Points': '20+ trackable parameters'
        },
        performance: 'Optimizes traction through corners; reduces wheelspin',
        applications: ['Monaco', 'Singapore', 'Brazil'],
        engineeringConcerns: 'Highly driver-sensitive; requires extensive setup tuning'
    },
    {
        id: 11,
        name: 'Advanced Telemetry Package',
        category: 'Suspension',
        emoji: '📊',
        description: '200+ sensor network streaming real-time data; enables live engineering decisions',
        technicalSpecs: {
            'Sensors': '200+ across vehicle',
            'Data Rate': '1000 Hz sampling',
            'Bandwidth': 'Real-time FIA-compliant transmission',
            'Storage Capacity': '100GB per race weekend'
        },
        performance: 'Instant feedback for setup optimization; strategic advantage',
        applications: ['All circuits'],
        engineeringConcerns: 'Data security; FIA regulations on proprietary systems'
    },
    {
        id: 12,
        name: 'MGU-H Turbo Recovery',
        category: 'Powertrain',
        emoji: '🌪️',
        description: 'Motor-Generator Unit on turbo shaft harvesting heat and kinetic energy',
        technicalSpecs: {
            'Harvested Power': '60-120 kW deployment',
            'Operating RPM': '40,000-125,000 RPM',
            'Efficiency': '90%+ energy recovery',
            'Deployment': 'Driver + computer managed'
        },
        performance: 'Keeps turbo spool active; maximizes lap time',
        applications: ['All circuits'],
        engineeringConcerns: 'MGU-H failure = DNF risk; complex energy management required'
    },
    {
        id: 13,
        name: 'Carbon-Carbon Brake Ducts',
        category: 'Suspension',
        emoji: '❄️',
        description: 'Specialized ducting channeling air through front brake package; manages temperatures',
        technicalSpecs: {
            'Ducting Material': 'Carbon-carbon channels',
            'Cooling Capacity': '500-800 kW heat dissipation',
            'Temperature Target': '600-700°C front brakes',
            'Design Variation': 'Circuit-specific ducting'
        },
        performance: 'Brake temperature management; consistent pedal feel',
        applications: ['Monaco', 'Singapore', 'Brazil'],
        engineeringConcerns: 'Balance between cooling and aerodynamic efficiency'
    },
    {
        id: 14,
        name: 'Electronic Steering System',
        category: 'Suspension',
        emoji: '🎯',
        description: 'Electronic steering with adjustable ratio and feedback; 350+ controllable parameters',
        technicalSpecs: {
            'Steering Ratio': 'Variable 12:1 to 20:1 adjustable',
            'Feedback Sensitivity': '10 detent levels',
            'Response Time': '5 ms latency',
            'Sensor Array': 'Wheel speed, lateral G, yaw rate sensors'
        },
        performance: 'Optimized steering precision; reduced driver fatigue',
        applications: ['All circuits'],
        engineeringConcerns: 'Driver preference variation; setup time intensive'
    },
    {
        id: 15,
        name: 'Hybrid Power Unit Integration',
        category: 'Powertrain',
        emoji: '⚡🔧',
        description: 'Complete integration of ICE, turbocharger, and ERS systems for optimal performance',
        technicalSpecs: {
            'System Complexity': '12,000+ individual components',
            'Integration Points': 'Engine, transmission, cooling, fuel',
            'Weight': 'Under 160 kg for complete unit',
            'Reliability': '50+ consecutive race capability'
        },
        performance: 'Seamless power delivery across entire rev range',
        applications: ['All circuits'],
        engineeringConcerns: 'Requires constant optimization and maintenance'
    }
];

// ===========================
// UI MANAGER CLASS
// ===========================

class UIManager {
    constructor() {
        this.itemsPerPage = 6;
        this.currentPage = 1;
        this.filteredData = [];
        this.allData = [];
        this.currentFilter = '';
    }

    renderCircuits() {
        this.allData = CIRCUITS_DATA;
        this.filteredData = CIRCUITS_DATA;
        this.currentPage = 1;
        this._renderCircuitCards();
        this._renderPagination('paginationContainer', () => this._renderCircuitCards());
        this.setupSearch();
        this.setupFilter();
    }

    renderTelemetry() {
        this.allData = TELEMETRY_DATA;
        this.filteredData = TELEMETRY_DATA;
        this.currentPage = 1;
        this._renderTelemetryCards();
        this._renderPagination('telemetryPaginationContainer', () => this._renderTelemetryCards());
        this.setupTelemetryFilter();
    }

    setupSearch() {
        const searchInput = document.getElementById('circuitSearch');
        if (!searchInput) return;

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            this.currentPage = 1;

            this.filteredData = this.allData.filter(item => {
                const name = item.name?.toLowerCase() || '';
                const country = item.country?.toLowerCase() || '';
                return name.includes(query) || country.includes(query);
            });

            this._renderCircuitCards();
            this._renderPagination('paginationContainer', () => this._renderCircuitCards());
        });
    }

    setupFilter() {
        const filterSelect = document.getElementById('circuitFilter');
        if (!filterSelect) return;

        filterSelect.addEventListener('change', (e) => {
            const filterValue = e.target.value;
            this.currentPage = 1;

            if (filterValue === '') {
                this.filteredData = this.allData;
            } else {
                this.filteredData = this.allData.filter(item => item.type === filterValue);
            }

            this._renderCircuitCards();
            this._renderPagination('paginationContainer', () => this._renderCircuitCards());
        });
    }

    setupTelemetryFilter() {
        const filterSelect = document.getElementById('telemetryFilter');
        if (!filterSelect) return;

        filterSelect.addEventListener('change', (e) => {
            const filterValue = e.target.value;
            this.currentPage = 1;

            if (filterValue === '') {
                this.filteredData = this.allData;
            } else {
                this.filteredData = this.allData.filter(item => item.category === filterValue);
            }

            this._renderTelemetryCards();
            this._renderPagination('telemetryPaginationContainer', () => this._renderTelemetryCards());
        });
    }

    _renderCircuitCards() {
        const container = document.getElementById('circuitsContainer');
        if (!container) return;

        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const paginated = this.filteredData.slice(startIndex, endIndex);

        if (paginated.length === 0) {
            container.innerHTML = `
                <div class="col-12">
                    <div class="no-data">
                        <div class="no-data-icon">🏁</div>
                        <p>No circuits found matching your search.</p>
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML = paginated.map(circuit => `
            <div class="col-lg-4 col-md-6">
                <div class="circuit-card" onclick="uiManager.showCircuitModal(${circuit.id})" 
                     data-bs-toggle="modal" data-bs-target="#circuitModal">
                    <div class="card-header-img">${circuit.emoji}</div>
                    <div class="card-body">
                        <h5>${circuit.name}</h5>
                        <div class="card-meta">
                            <span>🌍 ${circuit.country}</span>
                            <span>${circuit.type}</span>
                            <span>⭐ ${circuit.turns} turns</span>
                        </div>
                        <p class="card-description">${circuit.description}</p>
                        <a href="#" class="card-footer-link">View Details →</a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    _renderTelemetryCards() {
        const container = document.getElementById('telemetryContainer');
        if (!container) return;

        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const paginated = this.filteredData.slice(startIndex, endIndex);

        if (paginated.length === 0) {
            container.innerHTML = `
                <div class="col-12">
                    <div class="no-data">
                        <div class="no-data-icon">⚙️</div>
                        <p>No components found matching your filter.</p>
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML = paginated.map(telemetry => `
            <div class="col-lg-4 col-md-6">
                <div class="telemetry-card" onclick="uiManager.showTelemetryModal(${telemetry.id})"
                     data-bs-toggle="modal" data-bs-target="#telemetryModal">
                    <div class="card-header-img">${telemetry.emoji}</div>
                    <div class="card-body">
                        <h5>${telemetry.name}</h5>
                        <div class="card-meta">
                            <span>${telemetry.category}</span>
                        </div>
                        <p class="card-description">${telemetry.description}</p>
                        <a href="#" class="card-footer-link">Learn More →</a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    _renderPagination(containerId, callback) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);

        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }

        let html = '';
        if (this.currentPage > 1) {
            html += `<li class="page-item"><a class="page-link" href="#" onclick="event.preventDefault(); uiManager.currentPage--; uiManager._renderPagination('${containerId}', callback); callback();">Previous</a></li>`;
        }

        for (let i = 1; i <= totalPages; i++) {
            if (i === this.currentPage) {
                html += `<li class="page-item active"><span class="page-link">${i}</span></li>`;
            } else {
                html += `<li class="page-item"><a class="page-link" href="#" onclick="event.preventDefault(); uiManager.currentPage = ${i}; uiManager._renderPagination('${containerId}', callback); callback();">${i}</a></li>`;
            }
        }

        if (this.currentPage < totalPages) {
            html += `<li class="page-item"><a class="page-link" href="#" onclick="event.preventDefault(); uiManager.currentPage++; uiManager._renderPagination('${containerId}', callback); callback();">Next</a></li>`;
        }

        container.innerHTML = html;
    }

    showCircuitModal(circuitId) {
        const circuit = CIRCUITS_DATA.find(c => c.id === circuitId);
        if (!circuit) return;

        document.getElementById('modalTitle').textContent = circuit.name;
        document.getElementById('modalBody').innerHTML = `
            <div class="circuit-details">
                <p><strong>Location:</strong> ${circuit.country}</p>
                <p><strong>Type:</strong> ${circuit.type}</p>
                <p><strong>Founded:</strong> ${circuit.founded}</p>
                <p><strong>Track Length:</strong> ${circuit.length} km</p>
                <p><strong>Number of Turns:</strong> ${circuit.turns}</p>
                <p><strong>DRS Zones:</strong> ${circuit.drs ? 'Yes' : 'No'}</p>
                <p><strong>Average Speed:</strong> ${circuit.avgSpeed}</p>

                <h6>Characteristics</h6>
                <ul>
                    ${circuit.characteristics.map(c => `<li>${c}</li>`).join('')}
                </ul>

                <h6>Engineering Challenges</h6>
                <div class="specs-grid">
                    <div class="spec-item">
                        <div class="spec-label">Suspension</div>
                        <div class="spec-value">${circuit.engineeringChallenges.suspension}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Aerodynamics</div>
                        <div class="spec-value">${circuit.engineeringChallenges.aerodynamics}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Braking</div>
                        <div class="spec-value">${circuit.engineeringChallenges.braking}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Tires</div>
                        <div class="spec-value">${circuit.engineeringChallenges.tires}</div>
                    </div>
                </div>

                <h6>Track Records</h6>
                <div class="specs-grid">
                    <div class="spec-item">
                        <div class="spec-label">Record Holder</div>
                        <div class="spec-value">${circuit.recordHolder}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Record Time</div>
                        <div class="spec-value">${circuit.recordTime}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Fastest Corner</div>
                        <div class="spec-value">${circuit.fastestCorner}</div>
                    </div>
                </div>
            </div>
        `;
    }

    showTelemetryModal(telemetryId) {
        const telemetry = TELEMETRY_DATA.find(t => t.id === telemetryId);
        if (!telemetry) return;

        document.getElementById('telemetryModalTitle').textContent = telemetry.name;
        document.getElementById('telemetryModalBody').innerHTML = `
            <div class="telemetry-details">
                <p><strong>Category:</strong> ${telemetry.category}</p>
                <p>${telemetry.description}</p>

                <h6>Technical Specifications</h6>
                <div class="specs-grid">
                    ${Object.entries(telemetry.technicalSpecs).map(([key, value]) => `
                        <div class="spec-item">
                            <div class="spec-label">${key}</div>
                            <div class="spec-value">${value}</div>
                        </div>
                    `).join('')}
                </div>

                <h6>Performance Impact</h6>
                <p>${telemetry.performance}</p>

                <h6>Primary Applications</h6>
                <p>${telemetry.applications.join(', ')}</p>

                <h6>Engineering Concerns</h6>
                <p>${telemetry.engineeringConcerns}</p>
            </div>
        `;
    }

    async loadSchedule() {
        const scheduleContainer = document.getElementById('schedule-container');
        if (!scheduleContainer) return;

        try {
            const response = await fetch('https://ergast.com/api/f1/2024.json?limit=100');
            const data = await response.json();
            const races = data.MRData.RaceTable.Races.slice(0, 5);

            scheduleContainer.innerHTML = races.map(race => {
                const raceDate = new Date(race.date);
                const formattedDate = raceDate.toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                });

                return `
                    <div class="col-md-6 col-lg-4">
                        <div class="schedule-card">
                            <div class="schedule-date">Round ${race.round}</div>
                            <div class="schedule-circuit">${race.name}</div>
                            <div class="schedule-country">${race.Circuit.Location.country}</div>
                            <div class="schedule-country" style="margin-top: 0.5rem;">📅 ${formattedDate}</div>
                        </div>
                    </div>
                `;
            }).join('');
        } catch (error) {
            console.error('Error loading schedule:', error);
            scheduleContainer.innerHTML = `
                <div class="col-12">
                    <div class="error-message">
                        Failed to load race schedule. Please try again later.
                    </div>
                </div>
            `;
        }
    }
}

// ===========================
// PAGE INITIALIZATION
// ===========================

const uiManager = new UIManager();

document.addEventListener('DOMContentLoaded', () => {
    const pathname = window.location.pathname;
    const filename = pathname.substring(pathname.lastIndexOf('/') + 1) || 'index.html';

    if (filename === 'index.html' || filename === '') {
        uiManager.loadSchedule();
    } else if (filename === 'circuits.html') {
        uiManager.renderCircuits();
    } else if (filename === 'telemetry.html') {
        uiManager.renderTelemetry();
    }
});