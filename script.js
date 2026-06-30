// ===========================
// F1 DATA DEFINITIONS
// CIRCUITS_DATA is loaded from circuits-data.js on the Circuits page
// ===========================

const TELEMETRY_DATA = [
    {
        id: 1,
        name: 'Adaptive Front Wing',
        category: 'Aerodynamics',
        emoji: '🪽',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlrXAeySTyCZrRKUsrEuvHsuyJH4TB1DO8wq5Rg6UmHQ&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzwbuWIhhJdjzGZ_Qn6z3Xsgd6kX9_0qaRCRnGz0WOLA&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AX5kHL8pU6drGGuIt41YUD0IBQlHYCniexr3RP_Shg&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt-Hax1nDfoXdcRRUeiLYUqZBaU7pFcOfjgebTGgA2_A&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf4J1eXOTIn-eT6bEmvKIctJK2Z_Hh_Ecl8RcjbFGt8g&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVBbfSHu8D3xw33E0wrpsCObUcKsWLbDcOFPR9rJ9jMw&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4TpX-_bINEkmGsu48yDw4WgP2ufvx9O1KfpV9eK1Dzg&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVv5YOE1NSWDZArhY5OtwckBHnRW_Y_C5a6nVQT7P7Bg&s=10',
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
        image: 'https://storage.googleapis.com/the-race-com.appspot.com/1/2023/05/Mercedes-DRS-image.jpeg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/ARB_Air_Locking_Differential_%28RLH%29.JPG',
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
        image: 'https://www.indycar.com/-/media/IndyCar/News/Standard/2023/03/03-02-EMTelemetry-Detail.jpg',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdAeyk3ZeQItwW0g0u3J5Y1pC8itkEsBwLqHDDDsueEQ&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJSHYaNXjMARu5c5cHkvBr_F_atY9dcc4r2eUjdhgBo-J-m4n1jvCLDEfW&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWv-GV-jC-vNTtCQAEFcSzUuw3z6QvfvHGREaTWl1Yke24Mc3s6Pm88GU&s=10',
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
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmnkk6OWBs4mCeG7SOm_x2pH7lSE4EKvNOqH4Zb0-fQu09p0029CC7XS7V&s=10',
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
// UI MANAGER CLASS - FIXED PAGINATION
// ===========================

class UIManager {
    constructor() {
        this.itemsPerPage = 6;
        this.currentPage = 1;
        this.filteredData = [];
        this.allData = [];
        this.currentFilter = '';
        this.pageType = 'circuits'; // Track which page we're on
        this._seasonWinnersCache = new Map(); // key: `${year}:${round}`
    }

    _cardPlaceholderDataUri() {
        // Small inline SVG so we don't depend on external placeholder services.
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#0f0f0f"/>
      <stop offset="1" stop-color="#1a1a1a"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="50%" y="50%" fill="#dc0000" font-family="Segoe UI, Arial, sans-serif" font-size="44" text-anchor="middle" dominant-baseline="middle">F1 Analysis</text>
</svg>`;
        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    }

    async _resolveWikiImagesWithin(rootEl) {
        if (!rootEl) return;
        const imgs = Array.from(rootEl.querySelectorAll('img[data-wiki-title]'));
        if (imgs.length === 0) return;

        await Promise.all(imgs.map(async (img) => {
            const title = img.getAttribute('data-wiki-title');
            if (!title) return;
            const url = await WikiImageService.getImageUrl(title);
            if (url) img.src = url;
        }));
    }

    renderCircuits() {
        if (typeof CIRCUITS_DATA === 'undefined') {
            console.error('CIRCUITS_DATA not loaded — include circuits-data.js before script.js');
            return;
        }
        this.pageType = 'circuits';
        this.allData = CIRCUITS_DATA;
        this.filteredData = CIRCUITS_DATA;
        this.currentPage = 1;
        this._renderCircuitCards();
        this._renderPagination('paginationContainer');
        this.setupSearch();
        this.setupFilter();
    }

    renderTelemetry() {
        this.pageType = 'telemetry';
        this.allData = TELEMETRY_DATA;
        this.filteredData = TELEMETRY_DATA;
        this.currentPage = 1;
        this._renderTelemetryCards();
        this._renderPagination('telemetryPaginationContainer');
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
            this._renderPagination('paginationContainer');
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
            this._renderPagination('paginationContainer');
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
            this._renderPagination('telemetryPaginationContainer');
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

        const placeholder = this._cardPlaceholderDataUri();
        container.innerHTML = paginated.map(circuit => {
            const cardImage = F1ImageService.getCardImage(circuit);
            return `
            <div class="col-lg-4 col-md-6">
                <div class="circuit-card" onclick="uiManager.showCircuitModal(${circuit.id})" 
                     data-bs-toggle="modal" data-bs-target="#circuitModal">
                    <div class="card-image-wrapper">
                        <img src="${cardImage || placeholder}" alt="${circuit.name}" class="card-image circuit-card-image" loading="lazy"
                             onerror="this.onerror=null;this.src='${placeholder}'">
                        <div class="card-overlay">${circuit.emoji}</div>
                    </div>
                    <div class="card-body">
                        <h5>${circuit.name}</h5>
                        <div class="card-meta">
                            <span>🌍 ${circuit.country}</span>
                            <span>${circuit.type}</span>
                            <span>⭐ ${circuit.turns} turns</span>
                        </div>
                        <p class="card-description">${circuit.description}</p>
                        <a href="#" class="card-footer-link" onclick="event.stopPropagation()">View Details →</a>
                    </div>
                </div>
            </div>
        `;
        }).join('');

        // Add fade-in animation
        container.querySelectorAll('.circuit-card').forEach((card, index) => {
            card.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s backwards`;
        });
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

        const placeholder = this._cardPlaceholderDataUri();
        container.innerHTML = paginated.map(telemetry => `
            <div class="col-lg-4 col-md-6">
                <div class="telemetry-card" onclick="uiManager.showTelemetryModal(${telemetry.id})"
                     data-bs-toggle="modal" data-bs-target="#telemetryModal">
                    <div class="card-image-wrapper">
                        <img src="${telemetry.image || placeholder}" data-wiki-title="${telemetry.wikiTitle || ''}" alt="${telemetry.name}" class="card-image" loading="lazy">
                        <div class="card-overlay">${telemetry.emoji}</div>
                    </div>
                    <div class="card-body">
                        <h5>${telemetry.name}</h5>
                        <div class="card-meta">
                            <span>${telemetry.category}</span>
                        </div>
                        <p class="card-description">${telemetry.description}</p>
                        <a href="#" class="card-footer-link" onclick="event.stopPropagation()">Learn More →</a>
                    </div>
                </div>
            </div>
        `).join('');

        // Add fade-in animation
        container.querySelectorAll('.telemetry-card').forEach((card, index) => {
            card.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s backwards`;
        });

        this._resolveWikiImagesWithin(container);
    }

    _renderPagination(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);

        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }

        let html = '';

        // Previous button
        if (this.currentPage > 1) {
            html += `<li class="page-item">
                <a class="page-link" href="#" data-page="prev">← Previous</a>
            </li>`;
        } else {
            html += `<li class="page-item disabled">
                <span class="page-link">← Previous</span>
            </li>`;
        }

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            if (i === this.currentPage) {
                html += `<li class="page-item active">
                    <span class="page-link">${i}</span>
                </li>`;
            } else {
                html += `<li class="page-item">
                    <a class="page-link" href="#" data-page="${i}">${i}</a>
                </li>`;
            }
        }

        // Next button
        if (this.currentPage < totalPages) {
            html += `<li class="page-item">
                <a class="page-link" href="#" data-page="next">Next →</a>
            </li>`;
        } else {
            html += `<li class="page-item disabled">
                <span class="page-link">Next →</span>
            </li>`;
        }

        container.innerHTML = html;

        // Add event listeners to pagination links
        container.querySelectorAll('a.page-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;

                if (page === 'prev') {
                    this.currentPage--;
                } else if (page === 'next') {
                    this.currentPage++;
                } else {
                    this.currentPage = parseInt(page);
                }

                // Re-render based on page type
                if (this.pageType === 'circuits') {
                    this._renderCircuitCards();
                } else {
                    this._renderTelemetryCards();
                }
                this._renderPagination(containerId);

                // Scroll to top of cards
                document.querySelector('.circuits-section, .telemetry-section').scrollIntoView({ behavior: 'smooth' });
            });
        });
    }

    showCircuitModal(circuitId) {
        const circuit = CIRCUITS_DATA.find(c => c.id === circuitId);
        if (!circuit) return;

        const cardImage = F1ImageService.getCardImage(circuit);
        const trackMap = F1ImageService.getTrackMap(circuit);
        const placeholder = this._cardPlaceholderDataUri();

        document.getElementById('modalTitle').textContent = circuit.name;
        document.getElementById('modalBody').innerHTML = `
            <div class="modal-image-container">
                <img src="${cardImage || placeholder}" alt="${circuit.name}" class="modal-image"
                     onerror="this.onerror=null;this.src='${placeholder}'">
            </div>
            <div class="circuit-map-container">
                <h6>Circuit Map</h6>
                <img src="${trackMap}" alt="${circuit.name} track layout" class="circuit-map-image" loading="lazy">
            </div>
            <div class="circuit-details">
                <p><strong>Location:</strong> ${circuit.city ? `${circuit.city}, ` : ''}${circuit.country}</p>
                <p><strong>Type:</strong> ${circuit.type}</p>
                <p><strong>First Grand Prix:</strong> ${circuit.founded}</p>
                <p><strong>Track Length:</strong> ${circuit.length} km</p>
                <p><strong>Number of Turns:</strong> ${circuit.turns}</p>
                <p><strong>DRS Zones:</strong> ${circuit.drs ? '✅ Yes' : '❌ No'}</p>
                <p><strong>Average Speed:</strong> ${circuit.avgSpeed}</p>

                <h6>Characteristics</h6>
                <ul>
                    ${circuit.characteristics.map(c => `<li>✓ ${c}</li>`).join('')}
                </ul>

                <h6>Engineering Challenges</h6>
                <div class="specs-grid">
                    <div class="spec-item">
                        <div class="spec-label">🔧 Suspension</div>
                        <div class="spec-value">${circuit.engineeringChallenges.suspension}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">🪽 Aerodynamics</div>
                        <div class="spec-value">${circuit.engineeringChallenges.aerodynamics}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">🛑 Braking</div>
                        <div class="spec-value">${circuit.engineeringChallenges.braking}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">🛞 Tires</div>
                        <div class="spec-value">${circuit.engineeringChallenges.tires}</div>
                    </div>
                </div>

                <h6>Track Records</h6>
                <div class="specs-grid">
                    <div class="spec-item">
                        <div class="spec-label">🏆 Lap Record Holder</div>
                        <div class="spec-value">${circuit.recordHolder}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">⏱️ Lap Record</div>
                        <div class="spec-value">${circuit.recordTime}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">📍 Notable Corner</div>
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
            <div class="modal-image-container">
                <img src="${telemetry.image}" alt="${telemetry.name}" class="modal-image" onerror="this.src='https://via.placeholder.com/600x400?text=${telemetry.name}'">
            </div>
            <div class="telemetry-details">
                <p><strong>Category:</strong> <span class="category-badge">${telemetry.category}</span></p>
                <p>${telemetry.description}</p>

                <h6>⚙️ Technical Specifications</h6>
                <div class="specs-grid">
                    ${Object.entries(telemetry.technicalSpecs).map(([key, value]) => `
                        <div class="spec-item">
                            <div class="spec-label">${key}</div>
                            <div class="spec-value">${value}</div>
                        </div>
                    `).join('')}
                </div>

                <h6>📈 Performance Impact</h6>
                <p>${telemetry.performance}</p>

                <h6>🎯 Primary Applications</h6>
                <p>${telemetry.applications.join(', ')}</p>

                <h6>⚠️ Engineering Concerns</h6>
                <p>${telemetry.engineeringConcerns}</p>
            </div>
        `;
    }

    async loadSeasonExplorer() {
        const yearSelect = document.getElementById('seasonYear');
        const loadBtn = document.getElementById('loadSeasonBtn');
        const scheduleContainer = document.getElementById('schedule-container');
        const summaryContainer = document.getElementById('season-summary');

        if (!yearSelect || !loadBtn || !scheduleContainer || !summaryContainer) return;

        const currentYear = new Date().getFullYear();
        const startYear = 1950;

        yearSelect.innerHTML = '';
        for (let y = currentYear; y >= startYear; y--) {
            const opt = document.createElement('option');
            opt.value = String(y);
            opt.textContent = String(y);
            yearSelect.appendChild(opt);
        }

        const load = async () => {
            const year = parseInt(yearSelect.value, 10);
            if (!Number.isFinite(year)) return;
            await this._loadSeason(year, { scheduleContainer, summaryContainer });
        };

        loadBtn.addEventListener('click', load);
        yearSelect.addEventListener('change', load);

        // Initial load: 2026 if available, otherwise current year.
        const preferred = 2026 <= currentYear ? 2026 : currentYear;
        yearSelect.value = String(preferred);
        await load();
    }

    async _loadSeason(year, { scheduleContainer, summaryContainer }) {
        summaryContainer.innerHTML = `
            <div class="col-12">
                <div class="schedule-card">
                    <div class="schedule-circuit">Loading season ${year}…</div>
                    <div class="schedule-country">Fetching calendar and champion.</div>
                </div>
            </div>
        `;

        scheduleContainer.innerHTML = `
            <div class="col-12 text-center py-4">
                <div class="spinner-border" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        `;

        try {
            const calendarUrl = `https://f1api.dev/api/${year}`;
            const championUrl = `https://f1api.dev/api/${year}/drivers-championship?limit=1`;
            const constructorChampionUrl = `https://f1api.dev/api/${year}/constructors-championship?limit=1`;

            const [calendarRes, championRes, constructorRes] = await Promise.all([
                fetch(calendarUrl),
                fetch(championUrl),
                fetch(constructorChampionUrl),
            ]);

            if (!calendarRes.ok) throw new Error(`Calendar request failed: ${calendarRes.status}`);
            if (!championRes.ok) throw new Error(`Champion request failed: ${championRes.status}`);
            if (!constructorRes.ok) throw new Error(`Constructor champion request failed: ${constructorRes.status}`);

            const [calendarData, championData, constructorData] = await Promise.all([
                calendarRes.json(),
                championRes.json(),
                constructorRes.json(),
            ]);

            const races = calendarData?.races || [];
            const standings = championData?.drivers_championship || [];
            const champ = standings[0];

            const championName = champ?.driver ? `${champ.driver.name} ${champ.driver.surname}` : 'Unknown';
            const championPoints = champ?.points ?? '—';
            const championWins = champ?.wins ?? '—';
            const championTeam = champ?.team?.teamName ?? '—';

            const constructorStandings = constructorData?.constructors_championship || [];
            const constructorChamp = constructorStandings[0];
            const constructorName = constructorChamp?.team?.teamName ?? 'Unknown';
            const constructorPoints = constructorChamp?.points ?? '—';
            const constructorWins = constructorChamp?.wins ?? '—';

            summaryContainer.innerHTML = `
                <div class="col-12 col-lg-6">
                    <div class="schedule-card h-100">
                        <div class="schedule-date">🏆 Drivers champion</div>
                        <div class="schedule-circuit">${year} — ${championName}</div>
                        <div class="schedule-country">Team: ${championTeam}</div>
                        <div class="schedule-country" style="margin-top: 0.5rem;">Points: ${championPoints} • Wins: ${championWins}</div>
                    </div>
                </div>
                <div class="col-12 col-lg-6">
                    <div class="schedule-card h-100">
                        <div class="schedule-date">🏭 Constructors champion</div>
                        <div class="schedule-circuit">${year} — ${constructorName}</div>
                        <div class="schedule-country">Points: ${constructorPoints} • Wins: ${constructorWins}</div>
                        <div class="schedule-country" style="margin-top: 0.5rem;">Calendar: ${races.length ? `${races.length} rounds` : 'No races found'}</div>
                    </div>
                </div>
            `;

            if (!races.length) {
                scheduleContainer.innerHTML = `
                    <div class="col-12">
                        <div class="no-data">
                            <div class="no-data-icon">📅</div>
                            <p>No calendar data found for ${year}.</p>
                        </div>
                    </div>
                `;
                return;
            }

            const enrichedRaces = await this._enrichRacesWithWinners(year, races);

            scheduleContainer.innerHTML = enrichedRaces.map((race, index) => {
                const raceDateStr = race?.schedule?.race?.date || race?.date || null;
                const raceDate = raceDateStr ? new Date(raceDateStr) : null;
                const formattedDate = raceDate
                    ? raceDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
                    : '—';

                const circuitName = race?.circuit?.circuitName ?? '—';
                const country = race?.circuit?.country ?? '—';
                const locality = race?.circuit?.city ?? '';

                const winner = race?.winner ? `${race.winner.name} ${race.winner.surname}` : null;
                const winnerTeam = race?.teamWinner?.teamName ?? null;

                return `
                    <div class="col-md-6 col-lg-4 d-flex" style="animation: slideInUp 0.6s ease-out ${index * 0.04}s backwards;">
                        <div class="schedule-card h-100 w-100">
                            <div class="schedule-date">🏁 Round ${race.round}</div>
                            <div class="schedule-circuit">${race.raceName || race.raceName === '' ? race.raceName : (race?.raceName ?? 'Grand Prix')}</div>
                            <div class="schedule-country">📍 ${circuitName}${locality ? ` — ${locality}` : ''}</div>
                            <div class="schedule-country">🌍 ${country}</div>
                            <div class="schedule-country">🏆 ${winner ? `${winner}${winnerTeam ? ` (${winnerTeam})` : ''}` : 'Winner: TBD'}</div>
                            <div class="schedule-country" style="margin-top: 0.5rem;">📅 ${formattedDate}</div>
                        </div>
                    </div>
                `;
            }).join('');
        } catch (error) {
            console.error('Error loading season:', error);
            summaryContainer.innerHTML = `
                <div class="col-12">
                    <div class="error-message">
                        ⚠️ Couldn’t load season ${year}. Try another year or reload after deploying.
                    </div>
                </div>
            `;
            scheduleContainer.innerHTML = `
                <div class="col-12">
                    <div class="error-message">
                        ⚠️ Failed to load season calendar data.
                    </div>
                </div>
            `;
        }
    }

    async _enrichRacesWithWinners(year, races) {
        const now = Date.now();
        const tasks = races.map((race) => async () => {
            const round = String(race?.round ?? '');
            if (!round) return race;

            const cacheKey = `${year}:${round}`;
            if (this._seasonWinnersCache.has(cacheKey)) {
                return { ...race, ...this._seasonWinnersCache.get(cacheKey) };
            }

            const raceDateStr = race?.schedule?.race?.date || race?.date || null;
            const raceTimeStr = race?.schedule?.race?.time || race?.time || null;
            const plannedStart = raceDateStr ? new Date(`${raceDateStr}${raceTimeStr ? `T${raceTimeStr}` : ''}`).getTime() : null;
            const isPast = plannedStart ? plannedStart < now : year < new Date().getFullYear();

            // If API already provided winner, trust it.
            if (race?.winner) {
                const patch = { winner: race.winner, teamWinner: race.teamWinner || null };
                this._seasonWinnersCache.set(cacheKey, patch);
                return { ...race, ...patch };
            }

            // For past races, attempt a fallback fetch per round.
            if (isPast) {
                try {
                    const res = await fetch(`https://f1api.dev/api/${year}/${round}/race`);
                    if (res.ok) {
                        const data = await res.json();
                        const resultWinner = data?.races?.results?.find(r => String(r.position) === '1') || data?.races?.results?.[0] || null;
                        const driver = resultWinner?.driver || null;
                        const team = resultWinner?.team || null;
                        if (driver) {
                            const patch = {
                                winner: {
                                    name: driver?.name ?? '',
                                    surname: driver?.surname ?? '',
                                },
                                teamWinner: team ? { teamName: team?.teamName ?? '' } : null,
                            };
                            this._seasonWinnersCache.set(cacheKey, patch);
                            return { ...race, ...patch };
                        }
                    }
                } catch {
                    // ignore
                }
            }

            return race;
        });

        return await this._runWithConcurrency(tasks, 6);
    }

    async _runWithConcurrency(taskFns, concurrency) {
        const results = new Array(taskFns.length);
        let nextIndex = 0;

        const worker = async () => {
            while (nextIndex < taskFns.length) {
                const idx = nextIndex++;
                try {
                    results[idx] = await taskFns[idx]();
                } catch {
                    results[idx] = await taskFns[idx]().catch(() => null);
                }
            }
        };

        const workers = Array.from({ length: Math.max(1, concurrency) }, () => worker());
        await Promise.all(workers);
        return results.filter(Boolean);
    }
}

class F1ImageService {
    static CARD_BASE = 'https://media.formula1.com/image/upload/c_lfill,w_800,q_auto/fom-website/static-assets/2026/races/card/';
    static HEADER_BASE = 'https://media.formula1.com/image/upload/c_lfill,w_800,q_auto/content/dam/fom-website/2018-redesign-assets/Racehub%20header%20images%2016x9/';
    static MAP_BASE = 'https://media.formula1.com/image/upload/c_fit,h_420,q_auto/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/';

    static getCardImage(circuit) {
        if (circuit?.image) {
        return circuit.image;
        }
        if (circuit?.f1CardSlug) {
            return `${this.CARD_BASE}${circuit.f1CardSlug}.webp`;
        }
        if (circuit?.f1HeaderName) {
            return `${this.HEADER_BASE}${encodeURIComponent(circuit.f1HeaderName)}.webp`;
        }
        return '';
    }

    static getTrackMap(circuit) {
        if (!circuit?.f1MapSlug) return '';
        return `${this.MAP_BASE}${circuit.f1MapSlug}_Circuit.webp`;
    }
}

class WikiImageService {
    static cache = new Map();
    static storageKeyPrefix = 'wikiThumb:';

    static async getImageUrl(title) {
        const key = String(title).trim();
        if (!key) return '';

        if (this.cache.has(key)) return this.cache.get(key);

        try {
            const stored = localStorage.getItem(this.storageKeyPrefix + key);
            if (stored) {
                this.cache.set(key, stored);
                return stored;
            }
        } catch {
            // ignore storage failures
        }

        try {
            const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(key)}`;
            const res = await fetch(url, { headers: { 'accept': 'application/json' } });
            if (!res.ok) return '';
            const data = await res.json();
            const img =
                data?.thumbnail?.source ||
                data?.originalimage?.source ||
                '';

            if (img) {
                this.cache.set(key, img);
                try {
                    localStorage.setItem(this.storageKeyPrefix + key, img);
                } catch {
                    // ignore storage failures
                }
            }

            return img;
        } catch {
            return '';
        }
    }
}

class HomePageEffects {
    constructor() {
        this._reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this._io = null;
        this._sceneSections = Array.from(document.querySelectorAll('[data-scene-index]'));
        this._scenes = Array.from(document.querySelectorAll('.parallax-scene[data-scene]'));
        this._raf = 0;
        this._stage = document.querySelector('.parallax-stage');
    }

    init() {
        this._setupReveal();
        if (this._reduceMotion) document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
        if (this._reduceMotion) {
            this._setupSceneTransitions();
        } else {
            this._setupSmoothSceneTransitions();
        }
    }

    _setupReveal() {
        const targets = Array.from(document.querySelectorAll('[data-reveal]'));
        if (targets.length === 0) return;

        this._io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) e.target.classList.add('is-visible');
            });
        }, { threshold: 0.12 });

        targets.forEach(t => this._io.observe(t));
    }

    _setupSceneTransitions() {
        if (this._sceneSections.length === 0 || this._scenes.length === 0) return;

        const setActive = (idx) => {
            this._scenes.forEach((s) => s.classList.remove('is-active'));
            const active = this._scenes.find(s => parseInt(s.getAttribute('data-scene'), 10) === idx);
            if (active) active.classList.add('is-active');
        };

        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                const idx = parseInt(e.target.getAttribute('data-scene-index') || '0', 10);
                if (Number.isFinite(idx)) setActive(idx);
            });
        }, { threshold: 0.55 });

        this._sceneSections.forEach(sec => io.observe(sec));
        setActive(0);
    }

    _setupSmoothSceneTransitions() {
        if (this._sceneSections.length === 0 || this._scenes.length === 0) return;

        // Crossfade scenes based on scroll position between section centers.
        const getCenters = () => this._sceneSections.map((sec) => {
            const rect = sec.getBoundingClientRect();
            const top = rect.top + window.scrollY;
            return top + rect.height * 0.5;
        });

        let centers = getCenters();
        window.addEventListener('resize', () => { centers = getCenters(); }, { passive: true });

        const setOpacities = (scrollY) => {
            const viewportCenter = scrollY + (window.innerHeight * 0.5);
            // Find nearest section center index.
            let idx = 0;
            let best = Infinity;
            centers.forEach((c, i) => {
                const d = Math.abs(c - viewportCenter);
                if (d < best) { best = d; idx = i; }
            });

            const prev = Math.max(0, idx - 1);
            const next = Math.min(centers.length - 1, idx + 1);

            // Compute blend between idx and next based on where viewport center sits.
            let a = idx;
            let b = idx;
            let t = 0;

            if (viewportCenter >= centers[idx] && idx !== next) {
                a = idx; b = next;
                const span = Math.max(1, centers[next] - centers[idx]);
                t = Math.min(1, Math.max(0, (viewportCenter - centers[idx]) / span));
            } else if (viewportCenter < centers[idx] && idx !== prev) {
                a = prev; b = idx;
                const span = Math.max(1, centers[idx] - centers[prev]);
                t = Math.min(1, Math.max(0, (viewportCenter - centers[prev]) / span));
            }

            // Apply opacities.
            this._scenes.forEach((scene) => {
                const sIdx = parseInt(scene.getAttribute('data-scene') || '0', 10);
                if (sIdx === a) scene.style.opacity = String(1 - t);
                else if (sIdx === b) scene.style.opacity = String(t);
                else scene.style.opacity = '0';
                scene.classList.remove('is-active'); // use opacity only
            });

            // Subtle parallax motion on background stage.
            if (this._stage) {
                const y = Math.min(120, scrollY * 0.08);
                this._stage.style.transform = `translate3d(0, ${y}px, 0)`;
            }
        };

        const onScroll = () => {
            if (this._raf) return;
            this._raf = requestAnimationFrame(() => {
                this._raf = 0;
                setOpacities(window.scrollY || 0);
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        setOpacities(window.scrollY || 0);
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
        const home = new HomePageEffects();
        home.init();
    } else if (filename === 'calendar.html') {
        uiManager.loadSeasonExplorer();
    } else if (filename === 'circuits.html') {
        uiManager.renderCircuits();
    } else if (filename === 'telemetry.html') {
        uiManager.renderTelemetry();
    }
});