class AlgaeSimulation {
    constructor() {
        this.canvas = document.getElementById('waterCanvas');
        this.ctx = this.canvas.getContext('2d');

        // Simulation state
        this.algaeCells = [];
        this.isRunning = false;
        this.day = 1;
        this.totalSpent = 0; // Track total spending instead of limiting budget

        // Event tracking
        this.lastCoverage = 0;
        this.lastQuality = 'Good';
        this.eventCheckInterval = 5; // Check every 5 days

        // Statistics tracking
        this.peakCoverage = 0;
        this.daysHealthy = 0;
        this.totalInterventions = 0;
        this.qualityHistory = [];

        // Speed control
        this.simulationSpeed = 3; // 1=slowest, 5=fastest
        this.speedSettings = {
            1: { delay: 500, label: 'Very Slow' },
            2: { delay: 300, label: 'Slow' },
            3: { delay: 150, label: 'Normal' },
            4: { delay: 75, label: 'Fast' },
            5: { delay: 30, label: 'Very Fast' }
        };

        // Environmental factors
        this.temperature = 20;
        this.nutrients = 50;
        this.sunlight = 70;
        this.waterFlow = 50;

        // Management effects (with maintenance tracking)
        this.hasFilter = false;
        this.filterDuration = 0;
        this.filterMaxDuration = 90; // Needs maintenance every 90 days

        this.hasPlants = false;
        this.plantsDuration = 0;
        this.plantsMaxDuration = 120; // Plants need replanting every 120 days

        this.hasAeration = false;
        this.aerationDuration = 0;
        this.aerationMaxDuration = 100; // System needs servicing every 100 days

        this.hasRunoffControl = false;
        this.runoffDuration = 0;
        this.runoffMaxDuration = 150; // Buffer zones need maintenance every 150 days

        this.hasShade = false;
        this.shadeDuration = 0;
        this.shadeMaxDuration = 180; // Trees are most permanent, 180 days

        // Emergency restoration (with duration tracking)
        this.hasAlgaecide = false;
        this.algaecideDuration = 0;
        this.algaecideMaxDuration = 30; // Lasts 30 days

        this.hasDredging = false; // Permanent effect

        this.hasBioaugmentation = false;
        this.bioaugmentationDuration = 0;
        this.bioaugmentationMaxDuration = 60; // Lasts 60 days

        this.hasWaterExchange = false;
        this.waterExchangeDuration = 0;
        this.waterExchangeMaxDuration = 20; // Lasts 20 days

        this.initializeAlgae();
        this.setupEventListeners();
        this.render();
    }

    initializeAlgae() {
        this.algaeCells = [];
        // Start with a small amount of algae
        for (let i = 0; i < 20; i++) {
            this.algaeCells.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 3 + 2,
                age: 0
            });
        }
    }

    setupEventListeners() {
        // Environmental controls
        document.getElementById('temperature').addEventListener('input', (e) => {
            this.temperature = parseInt(e.target.value);
            document.getElementById('tempValue').textContent = this.temperature;
        });

        document.getElementById('nutrients').addEventListener('input', (e) => {
            this.nutrients = parseInt(e.target.value);
            document.getElementById('nutrientValue').textContent = this.nutrients;
        });

        document.getElementById('sunlight').addEventListener('input', (e) => {
            this.sunlight = parseInt(e.target.value);
            document.getElementById('sunlightValue').textContent = this.sunlight;
        });

        document.getElementById('waterFlow').addEventListener('input', (e) => {
            this.waterFlow = parseInt(e.target.value);
            document.getElementById('flowValue').textContent = this.waterFlow;
        });

        // Management actions
        document.getElementById('addFilter').addEventListener('click', () => {
            if (!this.hasFilter) {
                this.totalSpent += 50000;
                this.hasFilter = true;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('addFilter').disabled = true;
                const t = getCurrentTranslation();
                this.addEvent('positive', t.actionFilter || 'Water filtration system installed. Nutrient levels decreasing.');
            }
        });

        document.getElementById('addPlants').addEventListener('click', () => {
            if (!this.hasPlants) {
                this.totalSpent += 25000;
                this.hasPlants = true;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('addPlants').disabled = true;
                const t = getCurrentTranslation();
                this.addEvent('positive', t.actionPlants || 'Native aquatic plants introduced. Natural filtration beginning.');
            }
        });

        document.getElementById('addAeration').addEventListener('click', () => {
            if (!this.hasAeration) {
                this.totalSpent += 75000;
                this.hasAeration = true;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('addAeration').disabled = true;
                const t = getCurrentTranslation();
                this.addEvent('positive', t.actionAeration || 'Aeration system activated. Oxygen levels rising.');
            }
        });

        document.getElementById('reduceRunoff').addEventListener('click', () => {
            if (!this.hasRunoffControl) {
                this.totalSpent += 150000;
                this.hasRunoffControl = true;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('reduceRunoff').disabled = true;
                const t = getCurrentTranslation();
                this.addEvent('positive', t.actionRunoff || 'Buffer zones established. Agricultural pollution reduced.');
            }
        });

        document.getElementById('addShade').addEventListener('click', () => {
            if (!this.hasShade) {
                this.totalSpent += 35000;
                this.hasShade = true;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('addShade').disabled = true;
                const t = getCurrentTranslation();
                this.addEvent('positive', t.actionShade || 'Riparian trees planted. Shade reducing water temperature.');
            }
        });

        // Emergency restoration actions
        document.getElementById('algaeCide').addEventListener('click', () => {
            if (!this.hasAlgaecide) {
                this.totalSpent += 100000;
                this.hasAlgaecide = true;
                this.algaecideDuration = 0;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('algaeCide').disabled = true;
                // Immediately kill 50% of algae
                this.algaeCells = this.algaeCells.filter(() => Math.random() > 0.5);
                this.render();
                const t = getCurrentTranslation();
                this.addEvent('warning', t.actionAlgaecide || '⚠️ Algaecide applied. Rapid algae die-off. Monitoring for side effects.');
            }
        });

        document.getElementById('dredging').addEventListener('click', () => {
            if (!this.hasDredging) {
                this.totalSpent += 200000;
                this.hasDredging = true;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('dredging').disabled = true;
                const t = getCurrentTranslation();
                this.addEvent('positive', t.actionDredging || 'Sediment dredging complete. Nutrient-rich bottom removed. Long-term improvement expected.');
            }
        });

        document.getElementById('bioaugmentation').addEventListener('click', () => {
            if (!this.hasBioaugmentation) {
                this.totalSpent += 120000;
                this.hasBioaugmentation = true;
                this.bioaugmentationDuration = 0;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('bioaugmentation').disabled = true;
                const t = getCurrentTranslation();
                this.addEvent('positive', t.actionBioaugmentation || 'Beneficial bacteria introduced. Natural algae competitors establishing.');
            }
        });

        document.getElementById('waterExchange').addEventListener('click', () => {
            if (!this.hasWaterExchange) {
                this.totalSpent += 180000;
                this.hasWaterExchange = true;
                this.waterExchangeDuration = 0;
                this.totalInterventions++;
                this.updateBudget();
                document.getElementById('waterExchange').disabled = true;
                // Immediately remove 40% of algae
                this.algaeCells = this.algaeCells.filter(() => Math.random() > 0.4);
                this.render();
                const t = getCurrentTranslation();
                this.addEvent('positive', t.actionWaterExchange || 'Water exchange system activated. Fresh water flushing out algae.');
            }
        });

        // Control buttons
        document.getElementById('playPause').addEventListener('click', () => {
            this.toggleSimulation();
        });

        document.getElementById('reset').addEventListener('click', () => {
            this.reset();
        });

        // Speed control
        document.getElementById('speedSlider').addEventListener('input', (e) => {
            this.simulationSpeed = parseInt(e.target.value);
            this.updateSpeedLabel();
        });
    }

    updateSpeedLabel() {
        const speedInfo = this.speedSettings[this.simulationSpeed];
        const t = getCurrentTranslation();
        const labels = {
            'Very Slow': t.speedVerySlow || 'Very Slow',
            'Slow': t.speedSlow || 'Slow',
            'Normal': t.speedNormal || 'Normal',
            'Fast': t.speedFast || 'Fast',
            'Very Fast': t.speedVeryFast || 'Very Fast'
        };
        document.getElementById('speedLabel').textContent = labels[speedInfo.label];
    }

    calculateGrowthRate() {
        let growthRate = 0;

        // Temperature effect (optimal 20-30°C)
        if (this.temperature >= 20 && this.temperature <= 30) {
            growthRate += (this.temperature - 15) * 0.02;
        } else if (this.temperature > 30) {
            growthRate += 0.15 - (this.temperature - 30) * 0.01;
        } else {
            growthRate += this.temperature * 0.005;
        }

        // Nutrient effect (more nutrients = more growth)
        let effectiveNutrients = this.nutrients;
        if (this.hasFilter) effectiveNutrients *= 0.7;
        if (this.hasRunoffControl) effectiveNutrients *= 0.6;
        growthRate += effectiveNutrients * 0.003;

        // Sunlight effect
        let effectiveSunlight = this.sunlight;
        if (this.hasShade) effectiveSunlight *= 0.5;
        growthRate += effectiveSunlight * 0.002;

        // Water flow effect (high flow reduces algae)
        growthRate -= this.waterFlow * 0.001;

        // Management effects
        if (this.hasPlants) growthRate -= 0.08;
        if (this.hasAeration) growthRate -= 0.06;

        // Emergency restoration effects (some temporary)
        if (this.hasAlgaecide) {
            // Effect diminishes over time
            const effectiveness = 1 - (this.algaecideDuration / this.algaecideMaxDuration);
            growthRate -= 0.15 * effectiveness;
        }
        if (this.hasDredging) growthRate -= 0.12; // PERMANENT - Removes nutrient source
        if (this.hasBioaugmentation) {
            // Effect diminishes as bacteria die off
            const effectiveness = 1 - (this.bioaugmentationDuration / this.bioaugmentationMaxDuration);
            growthRate -= 0.10 * effectiveness;
        }
        if (this.hasWaterExchange) {
            // Effect diminishes quickly
            const effectiveness = 1 - (this.waterExchangeDuration / this.waterExchangeMaxDuration);
            growthRate -= 0.08 * effectiveness;
        }

        return Math.max(-0.2, Math.min(0.3, growthRate));
    }

    update() {
        const growthRate = this.calculateGrowthRate();

        // Update existing algae
        this.algaeCells.forEach(cell => {
            cell.age++;
            cell.size += growthRate * 0.5;

            // Random drift
            cell.x += (Math.random() - 0.5) * 2;
            cell.y += (Math.random() - 0.5) * 2;

            // Keep within bounds
            cell.x = Math.max(0, Math.min(this.canvas.width, cell.x));
            cell.y = Math.max(0, Math.min(this.canvas.height, cell.y));
        });

        // Remove dead algae
        this.algaeCells = this.algaeCells.filter(cell => cell.size > 0.5);

        // Add new algae based on growth rate
        if (growthRate > 0 && this.algaeCells.length < 5000) {
            const newCells = Math.floor(this.algaeCells.length * growthRate * 0.1);
            for (let i = 0; i < newCells; i++) {
                if (this.algaeCells.length > 0) {
                    const parent = this.algaeCells[Math.floor(Math.random() * this.algaeCells.length)];
                    this.algaeCells.push({
                        x: parent.x + (Math.random() - 0.5) * 20,
                        y: parent.y + (Math.random() - 0.5) * 20,
                        size: 2,
                        age: 0
                    });
                }
            }
        }

        this.day++;
        this.updateEmergencyDurations();
        this.updateStats();
        this.checkEnvironmentalEvents();

        // Update scenario status if in scenario mode
        if (this.scenarioMode && window.updateScenarioStatus) {
            window.updateScenarioStatus();
        }
    }

    updateEmergencyDurations() {
        const t = getCurrentTranslation();

        // Management systems maintenance
        if (this.hasFilter) {
            this.filterDuration++;
            if (this.filterDuration >= this.filterMaxDuration) {
                this.hasFilter = false;
                this.filterDuration = 0;
                document.getElementById('addFilter').disabled = false;
                this.addEvent('warning', t.filterMaintenance || '⚠️ Water filter needs maintenance. System clogged. Replacement required.');
            }
        }

        if (this.hasPlants) {
            this.plantsDuration++;
            if (this.plantsDuration >= this.plantsMaxDuration) {
                this.hasPlants = false;
                this.plantsDuration = 0;
                document.getElementById('addPlants').disabled = false;
                this.addEvent('neutral', t.plantsMaintenance || 'Aquatic plants need replanting. Natural die-off occurred.');
            }
        }

        if (this.hasAeration) {
            this.aerationDuration++;
            if (this.aerationDuration >= this.aerationMaxDuration) {
                this.hasAeration = false;
                this.aerationDuration = 0;
                document.getElementById('addAeration').disabled = false;
                this.addEvent('warning', t.aerationMaintenance || '⚠️ Aeration system requires servicing. Equipment malfunction.');
            }
        }

        if (this.hasRunoffControl) {
            this.runoffDuration++;
            if (this.runoffDuration >= this.runoffMaxDuration) {
                this.hasRunoffControl = false;
                this.runoffDuration = 0;
                document.getElementById('reduceRunoff').disabled = false;
                this.addEvent('neutral', t.runoffMaintenance || 'Buffer zones need maintenance. Vegetation overgrown or eroded.');
            }
        }

        if (this.hasShade) {
            this.shadeDuration++;
            if (this.shadeDuration >= this.shadeMaxDuration) {
                this.hasShade = false;
                this.shadeDuration = 0;
                document.getElementById('addShade').disabled = false;
                this.addEvent('neutral', t.shadeMaintenance || 'Trees need care. Some died or need replanting.');
            }
        }

        // Emergency treatments
        // Algaecide wears off
        if (this.hasAlgaecide) {
            this.algaecideDuration++;
            if (this.algaecideDuration >= this.algaecideMaxDuration) {
                this.hasAlgaecide = false;
                this.algaecideDuration = 0;
                document.getElementById('algaeCide').disabled = false;
                this.addEvent('warning', t.algaecideExpired || '⚠️ Algaecide treatment expired. Effects wearing off. Re-application available.');
            }
        }

        // Bioaugmentation bacteria die off
        if (this.hasBioaugmentation) {
            this.bioaugmentationDuration++;
            if (this.bioaugmentationDuration >= this.bioaugmentationMaxDuration) {
                this.hasBioaugmentation = false;
                this.bioaugmentationDuration = 0;
                document.getElementById('bioaugmentation').disabled = false;
                this.addEvent('neutral', t.bioaugmentationExpired || 'Beneficial bacteria population declining. Re-inoculation available.');
            }
        }

        // Water exchange effect diminishes
        if (this.hasWaterExchange) {
            this.waterExchangeDuration++;
            if (this.waterExchangeDuration >= this.waterExchangeMaxDuration) {
                this.hasWaterExchange = false;
                this.waterExchangeDuration = 0;
                document.getElementById('waterExchange').disabled = false;
                this.addEvent('neutral', t.waterExchangeExpired || 'Water exchange cycle complete. System can be reactivated.');
            }
        }
    }

    checkEnvironmentalEvents() {
        // Check for significant events every few days
        if (this.day % this.eventCheckInterval !== 0) return;

        const coverage = this.getCoverage();
        const quality = this.getWaterQuality();
        const t = getCurrentTranslation();

        // Determine event based on coverage and changes
        if (coverage > 80 && this.lastCoverage <= 80) {
            this.addEvent('negative', t.eventCriticalBloom || 'Critical algae bloom! Fish are dying from oxygen depletion. Toxic algae detected.');
        } else if (coverage > 60 && coverage <= 80 && this.lastCoverage <= 60) {
            this.addEvent('warning', t.eventSevereBloom || 'Severe algae bloom spreading. Water turning murky green. Swimming advisories issued.');
        } else if (coverage > 40 && coverage <= 60 && this.lastCoverage <= 40) {
            this.addEvent('warning', t.eventModerateBloom || 'Moderate algae growth detected. Fish populations showing stress. Water clarity declining.');
        } else if (coverage > 20 && coverage <= 40 && this.lastCoverage <= 20) {
            this.addEvent('neutral', t.eventMinorBloom || 'Minor algae increase observed. Ecosystem still balanced but monitoring needed.');
        } else if (coverage < 20 && this.lastCoverage >= 40) {
            this.addEvent('positive', t.eventRecovering || 'Water quality improving! Fish returning. Aquatic plants thriving. Ecosystem recovering.');
        } else if (coverage < 10 && this.lastCoverage >= 20) {
            this.addEvent('positive', t.eventHealthy || 'Excellent water quality! Diverse fish species spotted. Clear water. Healthy ecosystem.');
        } else if (coverage > 70) {
            // Random severe events
            const severeEvents = [
                t.eventFishKill || 'Mass fish kill reported. Dead fish washing ashore.',
                t.eventToxic || 'Toxic algae producing harmful cyanotoxins. Health warning issued.',
                t.eventNoSwim || 'Beach closures due to algae. Tourism revenue dropping.',
                t.eventOxygenDrop || 'Dissolved oxygen critically low. Aquatic life suffocating.'
            ];
            this.addEvent('negative', severeEvents[Math.floor(Math.random() * severeEvents.length)]);
        } else if (coverage < 15 && this.day > 20) {
            // Random positive events
            const positiveEvents = [
                t.eventBirds || 'Waterfowl populations increasing. Herons and ducks spotted.',
                t.eventClear || 'Crystal clear water. Underwater plants visible from surface.',
                t.eventFishing || 'Local fishing improving. Healthy fish populations reported.',
                t.eventRecreation || 'Swimming and boating activities resume. Tourism returning.'
            ];
            this.addEvent('positive', positiveEvents[Math.floor(Math.random() * positiveEvents.length)]);
        }

        this.lastCoverage = coverage;
        this.lastQuality = quality;
    }

    addEvent(type, message) {
        const eventFeed = document.getElementById('eventFeed');
        const eventItem = document.createElement('div');
        eventItem.className = `event-item ${type}`;

        const t = getCurrentTranslation();
        const dayLabel = t.day || 'Day';

        eventItem.innerHTML = `
            <span class="event-day">${dayLabel} ${this.day}:</span>
            <span class="event-text">${message}</span>
        `;

        // Add to top of feed
        eventFeed.insertBefore(eventItem, eventFeed.firstChild);

        // Keep only last 10 events
        while (eventFeed.children.length > 10) {
            eventFeed.removeChild(eventFeed.lastChild);
        }
    }

    render() {
        // Clear canvas with water color gradient
        const coverage = this.getCoverage();
        const waterColor = this.getWaterColor(coverage);

        // Create water gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, this.lightenColor(waterColor, 20));
        gradient.addColorStop(1, this.darkenColor(waterColor, 20));
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Add water texture
        this.drawWaterTexture();

        // Draw algae cells with more realistic appearance
        this.algaeCells.forEach(cell => {
            this.drawAlgaeCell(cell);
        });

        // Draw management indicators
        this.drawManagementIndicators();
    }

    drawWaterTexture() {
        // Add subtle wave patterns
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        this.ctx.lineWidth = 1;
        for (let i = 0; i < 5; i++) {
            this.ctx.beginPath();
            const y = (this.canvas.height / 5) * i;
            for (let x = 0; x < this.canvas.width; x += 10) {
                const wave = Math.sin((x + this.day * 2) * 0.02) * 3;
                if (x === 0) {
                    this.ctx.moveTo(x, y + wave);
                } else {
                    this.ctx.lineTo(x, y + wave);
                }
            }
            this.ctx.stroke();
        }
    }

    drawAlgaeCell(cell) {
        // Draw algae with gradient for depth
        const gradient = this.ctx.createRadialGradient(
            cell.x, cell.y, 0,
            cell.x, cell.y, cell.size
        );

        const alpha = Math.min(0.8, cell.size / 10);
        const age = Math.min(cell.age / 50, 1);

        // Color varies by age - younger is brighter green
        const r = Math.floor(20 + age * 40);
        const g = Math.floor(120 + (1 - age) * 60);
        const b = Math.floor(20 + age * 30);

        gradient.addColorStop(0, `rgba(${r + 40}, ${g + 40}, ${b}, ${alpha})`);
        gradient.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, ${alpha})`);
        gradient.addColorStop(1, `rgba(${r - 20}, ${g - 20}, ${b}, ${alpha * 0.3})`);

        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(cell.x, cell.y, cell.size, 0, Math.PI * 2);
        this.ctx.fill();

        // Add small highlight
        this.ctx.fillStyle = `rgba(150, 255, 150, ${alpha * 0.3})`;
        this.ctx.beginPath();
        this.ctx.arc(cell.x - cell.size * 0.3, cell.y - cell.size * 0.3, cell.size * 0.3, 0, Math.PI * 2);
        this.ctx.fill();
    }

    lightenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, (num >> 16) + amt);
        const G = Math.min(255, (num >> 8 & 0x00FF) + amt);
        const B = Math.min(255, (num & 0x0000FF) + amt);
        return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
    }

    darkenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, (num >> 16) - amt);
        const G = Math.max(0, (num >> 8 & 0x00FF) - amt);
        const B = Math.max(0, (num & 0x0000FF) - amt);
        return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
    }

    drawManagementIndicators() {
        const indicators = [];
        if (this.hasFilter) indicators.push('🔧');
        if (this.hasPlants) indicators.push('🌱');
        if (this.hasAeration) indicators.push('💨');
        if (this.hasRunoffControl) indicators.push('🚧');
        if (this.hasShade) indicators.push('🌳');

        this.ctx.font = '20px Arial';
        indicators.forEach((icon, i) => {
            this.ctx.fillText(icon, 10 + i * 30, 30);
        });
    }

    getWaterColor(coverage) {
        // More realistic color transitions from clear blue to murky green
        if (coverage < 10) return '#1e90ff'; // Clear blue
        if (coverage < 20) return '#4da6ff'; // Light blue
        if (coverage < 30) return '#5eb8d9'; // Blue-green
        if (coverage < 40) return '#6bc4a6'; // Teal
        if (coverage < 50) return '#7fbf7f'; // Green-blue
        if (coverage < 60) return '#73a373'; // Medium green
        if (coverage < 70) return '#669966'; // Dark green
        if (coverage < 80) return '#5a8a5a'; // Darker green
        if (coverage < 90) return '#4d7f4d'; // Very dark green
        return '#3d6b3d'; // Murky green
    }

    getCoverage() {
        const totalArea = this.canvas.width * this.canvas.height;
        const algaeArea = this.algaeCells.reduce((sum, cell) => sum + Math.PI * cell.size * cell.size, 0);
        return Math.min(100, (algaeArea / totalArea) * 100 * 50);
    }

    getWaterQuality() {
        const coverage = this.getCoverage();
        const t = getCurrentTranslation();
        if (coverage < 20) return t.excellent;
        if (coverage < 40) return t.good;
        if (coverage < 60) return t.fair;
        if (coverage < 80) return t.poor;
        return t.critical;
    }

    getQualityColor(quality) {
        const t = getCurrentTranslation();
        if (quality === t.excellent) return '#27ae60';
        if (quality === t.good) return '#2ecc71';
        if (quality === t.fair) return '#f39c12';
        if (quality === t.poor) return '#e67e22';
        if (quality === t.critical) return '#e74c3c';
        return '#2193b0';
    }

    updateStats() {
        const coverage = this.getCoverage();
        const quality = this.getWaterQuality();

        document.getElementById('coverage').textContent = `${coverage.toFixed(1)}%`;
        document.getElementById('quality').textContent = quality;
        document.getElementById('day').textContent = this.day;

        // Update quality color
        const qualityElement = document.getElementById('quality');
        qualityElement.style.color = this.getQualityColor(quality);

        // Update statistics
        this.updateStatistics(coverage, quality);

        // Update wildlife indicators
        this.updateWildlifeIndicators(coverage, quality);
    }

    updateStatistics(coverage, quality) {
        // Track peak coverage
        if (coverage > this.peakCoverage) {
            this.peakCoverage = coverage;
        }
        document.getElementById('peakCoverage').textContent = `${this.peakCoverage.toFixed(1)}%`;

        // Track days healthy (coverage < 20%)
        if (coverage < 20) {
            this.daysHealthy++;
        }
        document.getElementById('daysHealthy').textContent = this.daysHealthy;

        // Track interventions
        document.getElementById('interventions').textContent = this.totalInterventions;

        // Track average quality
        this.qualityHistory.push(quality);
        const qualityScores = { 'Excellent': 5, 'Good': 4, 'Fair': 3, 'Poor': 2, 'Critical': 1 };
        const t = getCurrentTranslation();
        const viScores = {
            [t.excellent]: 5, [t.good]: 4, [t.fair]: 3, [t.poor]: 2, [t.critical]: 1
        };
        const scores = { ...qualityScores, ...viScores };

        const avgScore = this.qualityHistory.reduce((sum, q) => sum + (scores[q] || 3), 0) / this.qualityHistory.length;
        let avgQuality;
        if (avgScore >= 4.5) avgQuality = t.excellent;
        else if (avgScore >= 3.5) avgQuality = t.good;
        else if (avgScore >= 2.5) avgQuality = t.fair;
        else if (avgScore >= 1.5) avgQuality = t.poor;
        else avgQuality = t.critical;

        document.getElementById('avgQuality').textContent = avgQuality;
    }

    updateWildlifeIndicators(coverage, quality) {
        const t = getCurrentTranslation();

        // Fish status
        const fishEl = document.getElementById('fish');
        const fishStatus = fishEl.querySelector('.wildlife-status');
        if (coverage < 20) {
            fishEl.className = 'wildlife-item healthy';
            fishStatus.textContent = t.wildlifeFishHealthy || 'Healthy';
        } else if (coverage < 50) {
            fishEl.className = 'wildlife-item warning';
            fishStatus.textContent = t.wildlifeFishStressed || 'Stressed';
        } else {
            fishEl.className = 'wildlife-item critical';
            fishStatus.textContent = t.wildlifeFishDying || 'Dying';
        }

        // Birds status
        const birdsEl = document.getElementById('birds');
        const birdsStatus = birdsEl.querySelector('.wildlife-status');
        if (coverage < 30) {
            birdsEl.className = 'wildlife-item healthy';
            birdsStatus.textContent = t.wildlifeBirdsPresent || 'Present';
        } else if (coverage < 60) {
            birdsEl.className = 'wildlife-item warning';
            birdsStatus.textContent = t.wildlifeBirdsLeaving || 'Leaving';
        } else {
            birdsEl.className = 'wildlife-item critical';
            birdsStatus.textContent = t.wildlifeBirdsGone || 'Gone';
        }

        // Plants status
        const plantsEl = document.getElementById('plants');
        const plantsStatus = plantsEl.querySelector('.wildlife-status');
        if (coverage < 25) {
            plantsEl.className = 'wildlife-item healthy';
            plantsStatus.textContent = t.wildlifePlantsThriving || 'Thriving';
        } else if (coverage < 55) {
            plantsEl.className = 'wildlife-item warning';
            plantsStatus.textContent = t.wildlifePlantsStruggling || 'Struggling';
        } else {
            plantsEl.className = 'wildlife-item critical';
            plantsStatus.textContent = t.wildlifePlantsDead || 'Dead';
        }

        // Oxygen status
        const oxygenEl = document.getElementById('oxygen');
        const oxygenStatus = oxygenEl.querySelector('.wildlife-status');
        if (coverage < 30) {
            oxygenEl.className = 'wildlife-item healthy';
            oxygenStatus.textContent = t.wildlifeOxygenNormal || 'Normal';
        } else if (coverage < 65) {
            oxygenEl.className = 'wildlife-item warning';
            oxygenStatus.textContent = t.wildlifeOxygenLow || 'Low';
        } else {
            oxygenEl.className = 'wildlife-item critical';
            oxygenStatus.textContent = t.wildlifeOxygenCritical || 'Critical';
        }
    }

    updateBudget() {
        // Format total spent with K or M suffix
        let formatted;
        if (this.totalSpent >= 1000000) {
            formatted = `${(this.totalSpent / 1000000).toFixed(2)}M`;
        } else if (this.totalSpent >= 1000) {
            formatted = `${(this.totalSpent / 1000).toFixed(0)}K`;
        } else {
            formatted = this.totalSpent;
        }
        document.getElementById('budget').textContent = formatted;
    }

    toggleSimulation() {
        this.isRunning = !this.isRunning;
        const btn = document.getElementById('playPause');
        const t = getCurrentTranslation();
        btn.textContent = this.isRunning ? t.pause : t.start;

        if (this.isRunning) {
            this.simulationLoop();
        }
    }

    simulationLoop() {
        if (!this.isRunning) return;

        this.update();
        this.render();

        const delay = this.speedSettings[this.simulationSpeed].delay;
        setTimeout(() => this.simulationLoop(), delay);
    }

    reset() {
        this.isRunning = false;
        this.day = 1;
        this.totalSpent = 0;
        this.hasFilter = false;
        this.filterDuration = 0;
        this.hasPlants = false;
        this.plantsDuration = 0;
        this.hasAeration = false;
        this.aerationDuration = 0;
        this.hasRunoffControl = false;
        this.runoffDuration = 0;
        this.hasShade = false;
        this.shadeDuration = 0;
        this.hasAlgaecide = false;
        this.algaecideDuration = 0;
        this.hasDredging = false;
        this.hasBioaugmentation = false;
        this.bioaugmentationDuration = 0;
        this.hasWaterExchange = false;
        this.waterExchangeDuration = 0;
        this.lastCoverage = 0;
        this.lastQuality = 'Good';
        this.peakCoverage = 0;
        this.daysHealthy = 0;
        this.totalInterventions = 0;
        this.qualityHistory = [];

        const t = getCurrentTranslation();
        document.getElementById('playPause').textContent = t.start;
        document.getElementById('addFilter').disabled = false;
        document.getElementById('addPlants').disabled = false;
        document.getElementById('addAeration').disabled = false;
        document.getElementById('reduceRunoff').disabled = false;
        document.getElementById('addShade').disabled = false;
        document.getElementById('algaeCide').disabled = false;
        document.getElementById('dredging').disabled = false;
        document.getElementById('bioaugmentation').disabled = false;
        document.getElementById('waterExchange').disabled = false;

        // Clear event log
        const eventFeed = document.getElementById('eventFeed');
        eventFeed.innerHTML = `
            <div class="event-item neutral">
                <span class="event-day">${t.day} 1:</span>
                <span class="event-text">${t.eventStart}</span>
            </div>
        `;

        this.initializeAlgae();
        this.updateStats();
        this.updateBudget();
        this.render();
    }
}

// Initialize simulation when page loads
window.addEventListener('load', () => {
    window.algaeSimulation = new AlgaeSimulation();
    window.algaeSimulation.updateSpeedLabel();

    // Setup language toggle
    document.getElementById('langBtn').addEventListener('click', toggleLanguage);
});
