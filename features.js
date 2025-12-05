// Scenarios System
const scenarios = {
    'lake-erie': {
        name: 'Save Lake Erie',
        initialConditions: {
            temperature: 25,
            nutrients: 80,
            sunlight: 75,
            waterFlow: 30,
            algaeCells: 150
        },
        budget: 500000,
        timeLimit: 60,
        goal: { type: 'coverage', target: 20, operator: '<' }
    },
    'caribbean-crisis': {
        name: 'Caribbean Sargassum Crisis',
        initialConditions: {
            temperature: 28,
            nutrients: 70,
            sunlight: 85,
            waterFlow: 40,
            algaeCells: 200
        },
        budget: 1000000,
        timeLimit: 90,
        goal: { type: 'coverage-sustained', target: 30, operator: '<', duration: 90 }
    },
    'florida-red-tide': {
        name: 'Florida Red Tide Emergency',
        initialConditions: {
            temperature: 27,
            nutrients: 75,
            sunlight: 80,
            waterFlow: 35,
            algaeCells: 180
        },
        budget: 750000,
        timeLimit: 45,
        goal: { type: 'quality', target: 'Good', operator: '==' }
    },
    'toledo-water': {
        name: 'Toledo Water Crisis',
        initialConditions: {
            temperature: 24,
            nutrients: 85,
            sunlight: 70,
            waterFlow: 25,
            algaeCells: 120
        },
        budget: 300000,
        timeLimit: 30,
        goal: { type: 'coverage', target: 0, operator: '==' }
    },
    'free-play': {
        name: 'Free Play',
        initialConditions: {
            temperature: 20,
            nutrients: 50,
            sunlight: 70,
            waterFlow: 50,
            algaeCells: 20
        },
        budget: null, // Unlimited
        timeLimit: null, // Unlimited
        goal: null // No goal
    }
};

// Dark Mode Toggle
function initDarkMode() {
    const darkModeBtn = document.getElementById('darkModeBtn');
    const savedMode = localStorage.getItem('darkMode');

    if (savedMode === 'light') {
        document.body.classList.add('light-mode');
        darkModeBtn.textContent = '🌙 Dark Mode';
    } else {
        darkModeBtn.textContent = '☀️ Light Mode';
    }

    darkModeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        darkModeBtn.textContent = isLight ? '🌙 Dark Mode' : '☀️ Light Mode';
        localStorage.setItem('darkMode', isLight ? 'light' : 'dark');
    });
}

// Scenarios Modal
function initScenariosModal() {
    const modal = document.getElementById('scenariosModal');
    const btn = document.getElementById('scenariosBtn');
    const span = document.getElementsByClassName('close')[0];

    btn.onclick = function () {
        modal.style.display = 'block';
    };

    span.onclick = function () {
        modal.style.display = 'none';
    };

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };

    // Setup scenario buttons
    document.querySelectorAll('.scenario-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const card = this.closest('.scenario-card');
            const scenarioId = card.getAttribute('data-scenario');
            startScenario(scenarioId);
            modal.style.display = 'none';
        });
    });
}

function startScenario(scenarioId) {
    const scenario = scenarios[scenarioId];
    if (!scenario) return;

    // Reset simulation
    if (window.algaeSimulation) {
        window.algaeSimulation.reset();

        // Apply scenario conditions
        const cond = scenario.initialConditions;
        window.algaeSimulation.temperature = cond.temperature;
        window.algaeSimulation.nutrients = cond.nutrients;
        window.algaeSimulation.sunlight = cond.sunlight;
        window.algaeSimulation.waterFlow = cond.waterFlow;

        // Update sliders
        document.getElementById('temperature').value = cond.temperature;
        document.getElementById('tempValue').textContent = cond.temperature;
        document.getElementById('nutrients').value = cond.nutrients;
        document.getElementById('nutrientValue').textContent = cond.nutrients;
        document.getElementById('sunlight').value = cond.sunlight;
        document.getElementById('sunlightValue').textContent = cond.sunlight;
        document.getElementById('waterFlow').value = cond.waterFlow;
        document.getElementById('flowValue').textContent = cond.waterFlow;

        // Set algae cells
        window.algaeSimulation.algaeCells = [];
        for (let i = 0; i < cond.algaeCells; i++) {
            window.algaeSimulation.algaeCells.push({
                x: Math.random() * window.algaeSimulation.canvas.width,
                y: Math.random() * window.algaeSimulation.canvas.height,
                size: Math.random() * 3 + 2,
                age: 0
            });
        }

        // Set scenario parameters
        window.algaeSimulation.scenarioMode = true;
        window.algaeSimulation.scenarioData = scenario;
        window.algaeSimulation.scenarioBudget = scenario.budget;
        window.algaeSimulation.scenarioTimeLimit = scenario.timeLimit;
        window.algaeSimulation.scenarioGoal = scenario.goal;
        window.algaeSimulation.scenarioStartDay = 1;
        window.algaeSimulation.scenarioCompleted = false;

        // Force immediate update of display
        window.algaeSimulation.updateStats();
        window.algaeSimulation.render();

        // Add event message
        const t = translations[currentLanguage];
        window.algaeSimulation.addEvent(`🎯 ${scenario.name} - ${t.scenarioInProgress || 'Scenario started!'}`);

        // Show scenario status after a brief delay
        setTimeout(() => {
            updateScenarioStatus();
        }, 50);

        // Start simulation automatically
        setTimeout(() => {
            if (!window.algaeSimulation.isRunning) {
                window.algaeSimulation.toggleSimulation();
            }
            // Force another render to ensure everything is updated
            window.algaeSimulation.updateStats();
            window.algaeSimulation.render();
        }, 100);
    }
}

// Export Report Function
function initExportReport() {
    const exportBtn = document.getElementById('exportBtn');

    exportBtn.addEventListener('click', () => {
        if (!window.algaeSimulation) {
            alert('Please start the simulation first!');
            return;
        }

        const sim = window.algaeSimulation;
        const coverage = sim.getCoverage();
        const quality = sim.getWaterQuality();
        const avgQuality = getAverageQuality(sim);

        // Generate report text
        const report = `
ALGAE BLOOM SIMULATION REPORT
Generated: ${new Date().toLocaleString()}
========================================

CURRENT STATUS
--------------
Day: ${sim.day}
Algae Coverage: ${coverage.toFixed(1)}%
Water Quality: ${quality}
Total Spent: $${(sim.totalSpent / 1000000).toFixed(2)}M

STATISTICS
----------
Peak Coverage: ${sim.peakCoverage.toFixed(1)}%
Days Healthy: ${sim.daysHealthy}
Total Interventions: ${sim.totalInterventions}
Average Quality: ${avgQuality}

ENVIRONMENTAL CONDITIONS
------------------------
Temperature: ${sim.temperature}°C
Nutrient Level: ${sim.nutrients}%
Sunlight: ${sim.sunlight}%
Water Flow: ${sim.waterFlow}%

ACTIVE SYSTEMS
--------------
Water Filter: ${sim.hasFilter ? `Active (${sim.filterDuration}/${sim.filterMaxDuration} days)` : 'Inactive'}
Aquatic Plants: ${sim.hasPlants ? `Active (${sim.plantsDuration}/${sim.plantsMaxDuration} days)` : 'Inactive'}
Aeration System: ${sim.hasAeration ? `Active (${sim.aerationDuration}/${sim.aerationMaxDuration} days)` : 'Inactive'}
Runoff Control: ${sim.hasRunoffControl ? `Active (${sim.runoffDuration}/${sim.runoffMaxDuration} days)` : 'Inactive'}
Shade Trees: ${sim.hasShade ? `Active (${sim.shadeDuration}/${sim.shadeMaxDuration} days)` : 'Inactive'}

EMERGENCY TREATMENTS
--------------------
Algaecide: ${sim.hasAlgaecide ? `Active (${sim.algaecideDuration}/${sim.algaecideMaxDuration} days)` : 'Not Applied'}
Dredging: ${sim.hasDredging ? 'Completed (Permanent)' : 'Not Performed'}
Bioaugmentation: ${sim.hasBioaugmentation ? `Active (${sim.bioaugmentationDuration}/${sim.bioaugmentationMaxDuration} days)` : 'Not Applied'}
Water Exchange: ${sim.hasWaterExchange ? `Active (${sim.waterExchangeDuration}/${sim.waterExchangeMaxDuration} days)` : 'Not Performed'}

ECOSYSTEM HEALTH
----------------
Fish: ${getFishStatus(coverage)}
Birds: ${getBirdStatus(coverage)}
Plants: ${getPlantStatus(coverage)}
Oxygen: ${getOxygenStatus(coverage)}

========================================
Report generated by Algae Bloom Simulator
For educational purposes only
`;

        // Download as text file
        const blob = new Blob([report], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `algae-bloom-report-day${sim.day}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        // Show confirmation
        sim.addEvent('📊 Report exported successfully!');
    });
}

function getFishStatus(coverage) {
    if (coverage < 30) return 'Healthy';
    if (coverage < 60) return 'Stressed';
    return 'Dying';
}

function getBirdStatus(coverage) {
    if (coverage < 30) return 'Present';
    if (coverage < 60) return 'Leaving';
    return 'Gone';
}

function getPlantStatus(coverage) {
    if (coverage < 30) return 'Thriving';
    if (coverage < 60) return 'Struggling';
    return 'Dead';
}

function getOxygenStatus(coverage) {
    if (coverage < 30) return 'Normal';
    if (coverage < 60) return 'Low';
    return 'Critical';
}

function getAverageQuality(sim) {
    if (!sim.qualityHistory || sim.qualityHistory.length === 0) {
        return 'N/A';
    }

    const qualityScores = {
        'Excellent': 5, 'Xuất Sắc': 5,
        'Good': 4, 'Tốt': 4,
        'Fair': 3, 'Trung Bình': 3,
        'Poor': 2, 'Kém': 2,
        'Critical': 1, 'Nguy Kịch': 1
    };

    const avgScore = sim.qualityHistory.reduce((sum, q) => sum + (qualityScores[q] || 3), 0) / sim.qualityHistory.length;

    if (avgScore >= 4.5) return 'Excellent';
    if (avgScore >= 3.5) return 'Good';
    if (avgScore >= 2.5) return 'Fair';
    if (avgScore >= 1.5) return 'Poor';
    return 'Critical';
}

// Scenario Status Management
function updateScenarioStatus() {
    const sim = window.algaeSimulation;
    const statusDiv = document.getElementById('scenarioStatus');

    if (!sim || !sim.scenarioMode) {
        statusDiv.style.display = 'none';
        return;
    }

    statusDiv.style.display = 'block';
    const scenario = sim.scenarioData;
    const t = translations[currentLanguage];

    // Update scenario name
    document.getElementById('scenarioName').textContent = `🎯 ${scenario.name}`;

    // Update time left
    if (scenario.timeLimit) {
        const timeLeft = scenario.timeLimit - (sim.day - sim.scenarioStartDay);
        document.getElementById('scenarioTimeLeft').textContent = `${timeLeft} ${t.day || 'days'}`;
    } else {
        document.getElementById('scenarioTimeLeft').textContent = t.unlimited || 'Unlimited';
    }

    // Update budget left
    if (scenario.budget) {
        const budgetLeft = scenario.budget - sim.totalSpent;
        const budgetDisplay = budgetLeft >= 1000000
            ? `$${(budgetLeft / 1000000).toFixed(1)}M`
            : `$${(budgetLeft / 1000).toFixed(0)}K`;
        document.getElementById('scenarioBudgetLeft').textContent = budgetDisplay;
    } else {
        document.getElementById('scenarioBudgetLeft').textContent = t.unlimited || 'Unlimited';
    }

    // Update goal
    if (scenario.goal) {
        const goal = scenario.goal;
        let goalText = '';
        if (goal.type === 'coverage') {
            goalText = `Coverage ${goal.operator} ${goal.target}%`;
        } else if (goal.type === 'quality') {
            goalText = `Quality = ${goal.target}`;
        } else if (goal.type === 'coverage-sustained') {
            goalText = `Coverage ${goal.operator} ${goal.target}% for ${goal.duration} days`;
        }
        document.getElementById('scenarioGoal').textContent = goalText;
    }

    // Check win/loss conditions
    checkScenarioCompletion();
}

function checkScenarioCompletion() {
    const sim = window.algaeSimulation;
    if (!sim || !sim.scenarioMode || sim.scenarioCompleted) return;

    const scenario = sim.scenarioData;
    const t = translations[currentLanguage];
    const resultDiv = document.getElementById('scenarioResult');
    const coverage = sim.getCoverage();
    const quality = sim.getWaterQuality();

    // Check failure conditions
    if (scenario.timeLimit && (sim.day - sim.scenarioStartDay) >= scenario.timeLimit) {
        // Time ran out - check if goal was achieved
        if (checkGoalAchieved(scenario.goal, coverage, quality)) {
            showScenarioResult('success', t.scenarioSuccess);
        } else {
            showScenarioResult('failure', t.scenarioFailTime);
        }
        return;
    }

    if (scenario.budget && sim.totalSpent > scenario.budget) {
        showScenarioResult('failure', t.scenarioFailBudget);
        return;
    }

    // Check success condition (goal achieved before time runs out)
    if (scenario.goal && checkGoalAchieved(scenario.goal, coverage, quality)) {
        showScenarioResult('success', t.scenarioSuccess);
        return;
    }
}

function checkGoalAchieved(goal, coverage, quality) {
    if (!goal) return true;

    if (goal.type === 'coverage') {
        if (goal.operator === '<') return coverage < goal.target;
        if (goal.operator === '==') return Math.abs(coverage - goal.target) < 1;
        if (goal.operator === '>') return coverage > goal.target;
    } else if (goal.type === 'quality') {
        return quality === goal.target;
    }

    return false;
}

function showScenarioResult(type, message) {
    const sim = window.algaeSimulation;
    sim.scenarioCompleted = true;

    const resultDiv = document.getElementById('scenarioResult');
    resultDiv.className = `scenario-result ${type}`;
    resultDiv.textContent = message;
    resultDiv.style.display = 'block';

    // Stop simulation
    if (sim.isRunning) {
        sim.toggleSimulation();
    }

    // Add to event log
    sim.addEvent(message);
}

// Make scenario update available globally
window.updateScenarioStatus = updateScenarioStatus;

// Initialize all features when page is fully loaded (after simulation)
window.addEventListener('load', () => {
    // Small delay to ensure simulation is initialized
    setTimeout(() => {
        initDarkMode();
        initScenariosModal();
        initExportReport();
    }, 100);
});
