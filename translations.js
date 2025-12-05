const translations = {
    en: {
        title: "🌊 Algae Bloom Simulator",
        subtitle: "Manage environmental factors to control algae growth",

        // Stats
        algaeCoverage: "Algae Coverage:",
        waterQuality: "Water Quality:",
        day: "Day:",

        // Water Quality Levels
        excellent: "Excellent",
        good: "Good",
        fair: "Fair",
        poor: "Poor",
        critical: "Critical",

        // Environmental Factors
        envFactors: "Environmental Factors",
        temperature: "Temperature:",
        nutrientLevel: "Nutrient Level:",
        sunlight: "Sunlight:",
        waterFlow: "Water Flow:",

        // Tooltips for Environmental Factors
        tempTooltip: "Algae thrive at 20-30°C. Higher temps speed growth until it gets too hot (35°C+). Cold water slows reproduction.",
        nutrientTooltip: "Nitrogen and phosphorus from fertilizers fuel algae growth. High nutrients = rapid blooms. Main cause of eutrophication.",
        sunlightTooltip: "Algae need light for photosynthesis. More sunlight = more energy for growth. Cloudy days or shade reduce blooms.",
        flowTooltip: "Moving water disperses algae and brings oxygen. Stagnant water allows blooms to concentrate and spread rapidly.",

        // Management Action Tooltips
        filterTooltip: "🔧 MAINTENANCE (90 days): Removes 30% of nutrients through mechanical filtration. Filters clog and need replacement.",
        plantsTooltip: "🔧 MAINTENANCE (120 days): Native plants compete with algae for nutrients. Plants die naturally and need replanting.",
        aerationTooltip: "🔧 MAINTENANCE (100 days): Increases dissolved oxygen, disrupts algae mats. Equipment requires regular servicing.",
        runoffTooltip: "🔧 MAINTENANCE (150 days): Buffer zones prevent 40% of fertilizer from entering water. Vegetation needs management.",
        shadeTooltip: "🔧 MAINTENANCE (180 days): Reduces sunlight by 50%, cooling water. Trees need care and some may die.",

        // Management Actions
        managementActions: "Management Actions",
        installFilter: "Install Water Filter",
        addPlants: "Add Aquatic Plants",
        installAeration: "Install Aeration System",
        reduceRunoff: "Reduce Agricultural Runoff",
        plantTrees: "Plant Shade Trees",

        // Action Tooltips
        filterTooltip: "Removes 30% of nutrients through mechanical filtration. Effective for ongoing bloom control.",
        plantsTooltip: "Native plants compete with algae for nutrients and provide natural filtration.",
        aerationTooltip: "Increases dissolved oxygen, disrupts algae mats, and promotes beneficial bacteria.",
        runoffTooltip: "Buffer zones and best practices prevent 40% of fertilizer from entering water.",
        shadeTooltip: "Reduces sunlight by 50%, limiting photosynthesis and cooling water temperature.",

        // Controls
        budget: "Total Spent:",
        totalSpent: "Total Spent:",
        start: "▶️ Start",
        pause: "⏸️ Pause",
        reset: "🔄 Reset",

        // Speed Control
        simulationSpeed: "Simulation Speed:",
        speedVerySlow: "Very Slow",
        speedSlow: "Slow",
        speedNormal: "Normal",
        speedFast: "Fast",
        speedVeryFast: "Very Fast",
        speedLabelSlow: "Slow",
        speedLabelFast: "Fast",

        // Info Panel
        infoTitle: "ℹ️ About Algae Blooms",
        infoCauses: "Causes:",
        infoCausesText: "High nutrients (nitrogen, phosphorus), warm temperatures, sunlight, and stagnant water promote rapid algae growth.",
        infoEffects: "Effects:",
        infoEffectsText: "Depletes oxygen, harms aquatic life, produces toxins, and degrades water quality.",
        infoCosts: "Real Costs:",
        infoCostsText: "Prices reflect actual water restoration expenses. Cleaning a single lake can cost $100K-$500K. Globally, harmful algal blooms cost billions annually in lost tourism, fishing, and cleanup.",

        // Event Log
        eventLogTitle: "📰 Environmental Impact Log",
        eventStart: "Simulation started. Water ecosystem is stable.",

        // Negative Events
        eventCriticalBloom: "Critical algae bloom! Fish are dying from oxygen depletion. Toxic algae detected.",
        eventSevereBloom: "Severe algae bloom spreading. Water turning murky green. Swimming advisories issued.",
        eventModerateBloom: "Moderate algae growth detected. Fish populations showing stress. Water clarity declining.",
        eventFishKill: "Mass fish kill reported. Dead fish washing ashore.",
        eventToxic: "Toxic algae producing harmful cyanotoxins. Health warning issued.",
        eventNoSwim: "Beach closures due to algae. Tourism revenue dropping.",
        eventOxygenDrop: "Dissolved oxygen critically low. Aquatic life suffocating.",

        // Positive Events
        eventRecovering: "Water quality improving! Fish returning. Aquatic plants thriving. Ecosystem recovering.",
        eventHealthy: "Excellent water quality! Diverse fish species spotted. Clear water. Healthy ecosystem.",
        eventBirds: "Waterfowl populations increasing. Herons and ducks spotted.",
        eventClear: "Crystal clear water. Underwater plants visible from surface.",
        eventFishing: "Local fishing improving. Healthy fish populations reported.",
        eventRecreation: "Swimming and boating activities resume. Tourism returning.",

        // Neutral Events
        eventMinorBloom: "Minor algae increase observed. Ecosystem still balanced but monitoring needed.",

        // Action Events
        actionFilter: "Water filtration system installed. Nutrient levels decreasing.",
        actionPlants: "Native aquatic plants introduced. Natural filtration beginning.",
        actionAeration: "Aeration system activated. Oxygen levels rising.",
        actionRunoff: "Buffer zones established. Agricultural pollution reduced.",
        actionShade: "Riparian trees planted. Shade reducing water temperature.",

        // Maintenance Events
        filterMaintenance: "⚠️ Water filter needs maintenance. System clogged. Replacement required.",
        plantsMaintenance: "Aquatic plants need replanting. Natural die-off occurred.",
        aerationMaintenance: "⚠️ Aeration system requires servicing. Equipment malfunction.",
        runoffMaintenance: "Buffer zones need maintenance. Vegetation overgrown or eroded.",
        shadeMaintenance: "Trees need care. Some died or need replanting.",

        // Emergency Actions
        emergencyTitle: "🚨 Emergency Restoration",
        actionAlgaecide: "⚠️ Algaecide applied. Rapid algae die-off. Monitoring for side effects.",
        actionDredging: "Sediment dredging complete. Nutrient-rich bottom removed. Long-term improvement expected.",
        actionBioaugmentation: "Beneficial bacteria introduced. Natural algae competitors establishing.",
        actionWaterExchange: "Water exchange system activated. Fresh water flushing out algae.",

        applyAlgaecide: "Apply Algaecide Treatment",
        dredgeSediment: "Dredge Sediment",
        bioaugmentation: "Bioaugmentation",
        waterExchange: "Water Exchange System",

        algaecideTooltip: "⏱️ TEMPORARY (30 days): Emergency chemical treatment. Kills 50% of algae quickly but may harm other organisms. Effects fade over time. Can be reapplied.",
        dredgingTooltip: "✅ PERMANENT: Remove nutrient-rich sediment from bottom. Major one-time intervention that permanently reduces nutrients by 60%.",
        bioaugmentationTooltip: "⏱️ TEMPORARY (60 days): Introduce beneficial bacteria that consume nutrients and outcompete harmful algae. Bacteria population declines over time. Can be reapplied.",
        waterExchangeTooltip: "⏱️ TEMPORARY (20 days): Pump in fresh water and flush out algae-laden water. Immediate but short-term solution. Can be reactivated.",

        // Expiration Events
        algaecideExpired: "⚠️ Algaecide treatment expired. Effects wearing off. Re-application available.",
        bioaugmentationExpired: "Beneficial bacteria population declining. Re-inoculation available.",
        waterExchangeExpired: "Water exchange cycle complete. System can be reactivated.",

        // Wildlife Indicators
        ecosystemHealth: "🐟 Ecosystem Health",
        wildlifeFish: "Fish",
        wildlifeBirds: "Birds",
        wildlifePlants: "Plants",
        wildlifeOxygen: "Oxygen",
        wildlifeFishHealthy: "Healthy",
        wildlifeFishStressed: "Stressed",
        wildlifeFishDying: "Dying",
        wildlifeBirdsPresent: "Present",
        wildlifeBirdsLeaving: "Leaving",
        wildlifeBirdsGone: "Gone",
        wildlifePlantsThriving: "Thriving",
        wildlifePlantsStruggling: "Struggling",
        wildlifePlantsDead: "Dead",
        wildlifeOxygenNormal: "Normal",
        wildlifeOxygenLow: "Low",
        wildlifeOxygenCritical: "Critical",

        // Statistics Dashboard
        statisticsDashboard: "📊 Statistics Dashboard",
        peakCoverage: "Peak Coverage",
        daysHealthy: "Days Healthy",
        interventions: "Interventions",
        avgQuality: "Avg Quality",

        // Scenarios
        scenariosTitle: "🎯 Challenge Scenarios",
        scenariosSubtitle: "Test your skills with real-world inspired challenges",
        scenario1Title: "🏞️ Save Lake Erie",
        scenario1Desc: "Agricultural runoff has created severe blooms. Budget: $500K. Goal: Reduce coverage below 20% within 60 days.",
        scenario2Title: "🌊 Caribbean Sargassum Crisis",
        scenario2Desc: "Massive Sargassum bloom threatens tourism. Budget: $1M. Goal: Maintain coverage below 30% for 90 days.",
        scenario3Title: "🔴 Florida Red Tide Emergency",
        scenario3Desc: "Toxic red tide event. Budget: $750K. Goal: Restore water quality to \"Good\" within 45 days.",
        scenario4Title: "💧 Toledo Water Crisis",
        scenario4Desc: "Cyanobacteria contaminated drinking water. Budget: $300K. Goal: Zero coverage within 30 days.",
        scenario5Title: "🎮 Free Play",
        scenario5Desc: "No limits, no goals. Experiment with different strategies and see what happens.",
        startScenario: "Start Challenge",
        scenarioComplete: "🎉 Scenario Complete!",
        scenarioFailed: "❌ Scenario Failed",
        scenarioInProgress: "Scenario in progress...",
        scenarioTimeLeft: "Time Left:",
        scenarioBudgetLeft: "Budget Left:",
        scenarioGoalLabel: "Goal:",
        scenarioSuccess: "🎉 SUCCESS! Challenge Completed!",
        scenarioFailTime: "❌ FAILED! Time ran out!",
        scenarioFailBudget: "❌ FAILED! Budget exceeded!",
        scenarioFailGoal: "❌ FAILED! Goal not achieved!"
    },

    vi: {
        title: "🌊 Mô Phỏng Tảo Nở Hoa",
        subtitle: "Quản lý các yếu tố môi trường để kiểm soát sự phát triển của tảo",

        // Stats
        algaeCoverage: "Độ Phủ Tảo:",
        waterQuality: "Chất Lượng Nước:",
        day: "Ngày:",

        // Water Quality Levels
        excellent: "Xuất Sắc",
        good: "Tốt",
        fair: "Trung Bình",
        poor: "Kém",
        critical: "Nguy Kịch",

        // Environmental Factors
        envFactors: "Các Yếu Tố Môi Trường",
        temperature: "Nhiệt Độ:",
        nutrientLevel: "Mức Dinh Dưỡng:",
        sunlight: "Ánh Sáng Mặt Trời:",
        waterFlow: "Dòng Chảy:",

        // Tooltips for Environmental Factors
        tempTooltip: "Tảo phát triển mạnh ở 20-30°C. Nhiệt độ cao tăng tốc độ phát triển cho đến khi quá nóng (35°C+). Nước lạnh làm chậm sinh sản.",
        nutrientTooltip: "Nitơ và phốt pho từ phân bón thúc đẩy sự phát triển của tảo. Dinh dưỡng cao = tảo nở hoa nhanh. Nguyên nhân chính gây phú dưỡng.",
        sunlightTooltip: "Tảo cần ánh sáng để quang hợp. Nhiều ánh sáng mặt trời = nhiều năng lượng để phát triển. Ngày u ám hoặc bóng râm làm giảm tảo.",
        flowTooltip: "Nước chảy phân tán tảo và mang oxy. Nước tù đọng cho phép tảo tập trung và lan nhanh.",

        // Management Action Tooltips
        filterTooltip: "🔧 BẢO TRÌ (90 ngày): Loại bỏ 30% chất dinh dưỡng qua lọc cơ học. Bộ lọc bị tắc và cần thay thế.",
        plantsTooltip: "🔧 BẢO TRÌ (120 ngày): Thực vật bản địa cạnh tranh với tảo về dinh dưỡng. Cây chết tự nhiên và cần trồng lại.",
        aerationTooltip: "🔧 BẢO TRÌ (100 ngày): Tăng oxy hòa tan, phá vỡ thảm tảo. Thiết bị cần bảo dưỡng thường xuyên.",
        runoffTooltip: "🔧 BẢO TRÌ (150 ngày): Vùng đệm ngăn 40% phân bón xâm nhập nước. Thực vật cần quản lý.",
        shadeTooltip: "🔧 BẢO TRÌ (180 ngày): Giảm 50% ánh sáng mặt trời, làm mát nước. Cây cần chăm sóc và một số có thể chết.",

        // Management Actions
        managementActions: "Biện Pháp Quản Lý",
        installFilter: "Lắp Đặt Bộ Lọc Nước",
        addPlants: "Thêm Thực Vật Thủy Sinh",
        installAeration: "Lắp Hệ Thống Sục Khí",
        reduceRunoff: "Giảm Dòng Chảy Nông Nghiệp",
        plantTrees: "Trồng Cây Che Bóng",

        // Action Tooltips
        filterTooltip: "Loại bỏ 30% chất dinh dưỡng thông qua lọc cơ học. Hiệu quả cho kiểm soát tảo liên tục.",
        plantsTooltip: "Thực vật bản địa cạnh tranh với tảo về dinh dưỡng và cung cấp lọc tự nhiên.",
        aerationTooltip: "Tăng oxy hòa tan, phá vỡ thảm tảo và thúc đẩy vi khuẩn có lợi.",
        runoffTooltip: "Vùng đệm và thực hành tốt ngăn 40% phân bón xâm nhập vào nước.",
        shadeTooltip: "Giảm 50% ánh sáng mặt trời, hạn chế quang hợp và làm mát nhiệt độ nước.",

        // Controls
        budget: "Tổng Chi Phí:",
        totalSpent: "Tổng Chi Phí:",
        start: "▶️ Bắt Đầu",
        pause: "⏸️ Tạm Dừng",
        reset: "🔄 Đặt Lại",

        // Speed Control
        simulationSpeed: "Tốc Độ Mô Phỏng:",
        speedVerySlow: "Rất Chậm",
        speedSlow: "Chậm",
        speedNormal: "Bình Thường",
        speedFast: "Nhanh",
        speedVeryFast: "Rất Nhanh",
        speedLabelSlow: "Chậm",
        speedLabelFast: "Nhanh",

        // Info Panel
        infoTitle: "ℹ️ Về Tảo Nở Hoa",
        infoCauses: "Nguyên Nhân:",
        infoCausesText: "Dinh dưỡng cao (nitơ, phốt pho), nhiệt độ ấm, ánh sáng mặt trời và nước tù đọng thúc đẩy tảo phát triển nhanh.",
        infoEffects: "Tác Động:",
        infoEffectsText: "Làm cạn kiệt oxy, gây hại sinh vật thủy sinh, tạo độc tố và làm giảm chất lượng nước.",
        infoCosts: "Chi Phí Thực Tế:",
        infoCostsText: "Giá cả phản ánh chi phí phục hồi nước thực tế. Làm sạch một hồ có thể tốn $100K-$500K. Toàn cầu, tảo nở hoa gây thiệt hại hàng tỷ đô la mỗi năm do mất du lịch, đánh cá và dọn dẹp.",

        // Event Log
        eventLogTitle: "📰 Nhật Ký Tác Động Môi Trường",
        eventStart: "Mô phỏng bắt đầu. Hệ sinh thái nước ổn định.",

        // Negative Events
        eventCriticalBloom: "Tảo nở hoa nghiêm trọng! Cá chết do thiếu oxy. Phát hiện tảo độc.",
        eventSevereBloom: "Tảo nở hoa lan rộng. Nước chuyển màu xanh đục. Cảnh báo không bơi.",
        eventModerateBloom: "Phát hiện tảo phát triển vừa phải. Quần thể cá bị căng thẳng. Độ trong của nước giảm.",
        eventFishKill: "Báo cáo cá chết hàng loạt. Cá chết dạt vào bờ.",
        eventToxic: "Tảo độc tạo ra độc tố cyanotoxin có hại. Cảnh báo sức khỏe.",
        eventNoSwim: "Đóng cửa bãi biển do tảo. Doanh thu du lịch giảm.",
        eventOxygenDrop: "Oxy hòa tan cực thấp. Sinh vật thủy sinh ngạt thở.",

        // Positive Events
        eventRecovering: "Chất lượng nước đang cải thiện! Cá trở lại. Thực vật thủy sinh phát triển. Hệ sinh thái hồi phục.",
        eventHealthy: "Chất lượng nước xuất sắc! Phát hiện nhiều loài cá. Nước trong. Hệ sinh thái khỏe mạnh.",
        eventBirds: "Quần thể chim nước tăng. Phát hiện diệc và vịt.",
        eventClear: "Nước trong như pha lê. Thực vật dưới nước nhìn thấy từ mặt nước.",
        eventFishing: "Đánh cá địa phương cải thiện. Báo cáo quần thể cá khỏe mạnh.",
        eventRecreation: "Hoạt động bơi lội và chèo thuyền tiếp tục. Du lịch trở lại.",

        // Neutral Events
        eventMinorBloom: "Quan sát thấy tảo tăng nhẹ. Hệ sinh thái vẫn cân bằng nhưng cần theo dõi.",

        // Action Events
        actionFilter: "Hệ thống lọc nước được lắp đặt. Mức dinh dưỡng đang giảm.",
        actionPlants: "Thực vật thủy sinh bản địa được giới thiệu. Lọc tự nhiên bắt đầu.",
        actionAeration: "Hệ thống sục khí được kích hoạt. Mức oxy tăng.",
        actionRunoff: "Vùng đệm được thiết lập. Ô nhiễm nông nghiệp giảm.",
        actionShade: "Cây ven sông được trồng. Bóng râm làm giảm nhiệt độ nước.",

        // Maintenance Events
        filterMaintenance: "⚠️ Bộ lọc nước cần bảo trì. Hệ thống bị tắc. Cần thay thế.",
        plantsMaintenance: "Thực vật thủy sinh cần trồng lại. Chết tự nhiên xảy ra.",
        aerationMaintenance: "⚠️ Hệ thống sục khí cần bảo dưỡng. Thiết bị trục trặc.",
        runoffMaintenance: "Vùng đệm cần bảo trì. Thực vật mọc quá mức hoặc bị xói mòn.",
        shadeMaintenance: "Cây cần chăm sóc. Một số cây chết hoặc cần trồng lại.",

        // Emergency Actions
        emergencyTitle: "🚨 Phục Hồi Khẩn Cấp",
        actionAlgaecide: "⚠️ Thuốc diệt tảo được áp dụng. Tảo chết nhanh. Theo dõi tác dụng phụ.",
        actionDredging: "Nạo vét trầm tích hoàn tất. Đáy giàu dinh dưỡng được loại bỏ. Cải thiện dài hạn.",
        actionBioaugmentation: "Vi khuẩn có lợi được giới thiệu. Đối thủ cạnh tranh tảo tự nhiên đang hình thành.",
        actionWaterExchange: "Hệ thống trao đổi nước được kích hoạt. Nước ngọt đang xả tảo.",

        applyAlgaecide: "Áp Dụng Thuốc Diệt Tảo",
        dredgeSediment: "Nạo Vét Trầm Tích",
        bioaugmentation: "Tăng Cường Sinh Học",
        waterExchange: "Hệ Thống Trao Đổi Nước",

        algaecideTooltip: "⏱️ TẠM THỜI (30 ngày): Điều trị hóa chất khẩn cấp. Giết 50% tảo nhanh chóng nhưng có thể gây hại cho sinh vật khác. Hiệu quả giảm dần. Có thể áp dụng lại.",
        dredgingTooltip: "✅ VĨNHViễn: Loại bỏ trầm tích giàu dinh dưỡng từ đáy. Can thiệp lớn một lần làm giảm vĩnh viễn 60% dinh dưỡng.",
        bioaugmentationTooltip: "⏱️ TẠM THỜI (60 ngày): Giới thiệu vi khuẩn có lợi tiêu thụ dinh dưỡng và cạnh tranh với tảo có hại. Quần thể vi khuẩn giảm dần. Có thể áp dụng lại.",
        waterExchangeTooltip: "⏱️ TẠM THỜI (20 ngày): Bơm nước ngọt và xả nước chứa tảo. Giải pháp tức thì nhưng ngắn hạn. Có thể kích hoạt lại.",

        // Expiration Events
        algaecideExpired: "⚠️ Thuốc diệt tảo hết hạn. Hiệu quả đang giảm. Có thể áp dụng lại.",
        bioaugmentationExpired: "Quần thể vi khuẩn có lợi đang giảm. Có thể tiêm chủng lại.",
        waterExchangeExpired: "Chu kỳ trao đổi nước hoàn tất. Hệ thống có thể kích hoạt lại.",

        // Wildlife Indicators
        ecosystemHealth: "🐟 Sức Khỏe Hệ Sinh Thái",
        wildlifeFish: "Cá",
        wildlifeBirds: "Chim",
        wildlifePlants: "Thực Vật",
        wildlifeOxygen: "Oxy",
        wildlifeFishHealthy: "Khỏe Mạnh",
        wildlifeFishStressed: "Căng Thẳng",
        wildlifeFishDying: "Đang Chết",
        wildlifeBirdsPresent: "Có Mặt",
        wildlifeBirdsLeaving: "Đang Rời Đi",
        wildlifeBirdsGone: "Đã Đi",
        wildlifePlantsThriving: "Phát Triển",
        wildlifePlantsStruggling: "Đấu Tranh",
        wildlifePlantsDead: "Chết",
        wildlifeOxygenNormal: "Bình Thường",
        wildlifeOxygenLow: "Thấp",
        wildlifeOxygenCritical: "Nguy Kịch",

        // Statistics Dashboard
        statisticsDashboard: "📊 Bảng Thống Kê",
        peakCoverage: "Độ Phủ Cao Nhất",
        daysHealthy: "Ngày Khỏe Mạnh",
        interventions: "Can Thiệp",
        avgQuality: "Chất Lượng TB",

        // Scenarios
        scenariosTitle: "🎯 Kịch Bản Thử Thách",
        scenariosSubtitle: "Kiểm tra kỹ năng của bạn với các thử thách lấy cảm hứng từ thực tế",
        scenario1Title: "🏞️ Cứu Hồ Erie",
        scenario1Desc: "Dòng chảy nông nghiệp đã tạo ra tảo nở hoa nghiêm trọng. Ngân sách: $500K. Mục tiêu: Giảm độ phủ xuống dưới 20% trong 60 ngày.",
        scenario2Title: "🌊 Khủng Hoảng Sargassum Caribbean",
        scenario2Desc: "Tảo Sargassum khổng lồ đe dọa du lịch. Ngân sách: $1M. Mục tiêu: Duy trì độ phủ dưới 30% trong 90 ngày.",
        scenario3Title: "🔴 Khẩn Cấp Thủy Triều Đỏ Florida",
        scenario3Desc: "Sự kiện thủy triều đỏ độc hại. Ngân sách: $750K. Mục tiêu: Khôi phục chất lượng nước về \"Tốt\" trong 45 ngày.",
        scenario4Title: "💧 Khủng Hoảng Nước Toledo",
        scenario4Desc: "Vi khuẩn lam làm ô nhiễm nước uống. Ngân sách: $300K. Mục tiêu: Độ phủ bằng 0 trong 30 ngày.",
        scenario5Title: "🎮 Chơi Tự Do",
        scenario5Desc: "Không giới hạn, không mục tiêu. Thử nghiệm các chiến lược khác nhau và xem điều gì xảy ra.",
        startScenario: "Bắt Đầu Thử Thách",
        scenarioComplete: "🎉 Hoàn Thành Kịch Bản!",
        scenarioFailed: "❌ Kịch Bản Thất Bại",
        scenarioInProgress: "Kịch bản đang tiến hành...",
        scenarioTimeLeft: "Thời Gian Còn Lại:",
        scenarioBudgetLeft: "Ngân Sách Còn Lại:",
        scenarioGoalLabel: "Mục Tiêu:",
        scenarioSuccess: "🎉 THÀNH CÔNG! Hoàn Thành Thử Thách!",
        scenarioFailTime: "❌ THẤT BẠI! Hết thời gian!",
        scenarioFailBudget: "❌ THẤT BẠI! Vượt quá ngân sách!",
        scenarioFailGoal: "❌ THẤT BẠI! Không đạt mục tiêu!"
    }
};

let currentLanguage = 'en';

function setLanguage(lang) {
    currentLanguage = lang;
    const t = translations[lang];

    // Update header
    document.querySelector('header h1').textContent = t.title;
    document.querySelector('header p').textContent = t.subtitle;

    // Update stats labels
    document.querySelector('.stat-item:nth-child(1) .stat-label').textContent = t.algaeCoverage;
    document.querySelector('.stat-item:nth-child(2) .stat-label').textContent = t.waterQuality;
    document.querySelector('.stat-item:nth-child(3) .stat-label').textContent = t.day;

    // Update environmental factors
    document.querySelector('.factors-panel h2').textContent = t.envFactors;
    document.querySelector('.factor:nth-child(2) label').innerHTML = `${t.temperature} <span id="tempValue">20</span>°C`;
    document.querySelector('.factor:nth-child(3) label').innerHTML = `${t.nutrientLevel} <span id="nutrientValue">50</span>%`;
    document.querySelector('.factor:nth-child(4) label').innerHTML = `${t.sunlight} <span id="sunlightValue">70</span>%`;
    document.querySelector('.factor:nth-child(5) label').innerHTML = `${t.waterFlow} <span id="flowValue">50</span>%`;

    // Update tooltips
    document.querySelector('.factor:nth-child(2) .info-icon').setAttribute('data-tooltip', t.tempTooltip);
    document.querySelector('.factor:nth-child(3) .info-icon').setAttribute('data-tooltip', t.nutrientTooltip);
    document.querySelector('.factor:nth-child(4) .info-icon').setAttribute('data-tooltip', t.sunlightTooltip);
    document.querySelector('.factor:nth-child(5) .info-icon').setAttribute('data-tooltip', t.flowTooltip);

    // Update management actions
    document.querySelector('.actions-panel h2').textContent = t.managementActions;
    document.querySelector('#addFilter .btn-text').textContent = t.installFilter;
    document.querySelector('#addPlants .btn-text').textContent = t.addPlants;
    document.querySelector('#addAeration .btn-text').textContent = t.installAeration;
    document.querySelector('#reduceRunoff .btn-text').textContent = t.reduceRunoff;
    document.querySelector('#addShade .btn-text').textContent = t.plantTrees;

    // Update emergency actions
    document.querySelector('.emergency-section h3').textContent = t.emergencyTitle;
    document.querySelector('#algaeCide .btn-text').textContent = t.applyAlgaecide;
    document.querySelector('#dredging .btn-text').textContent = t.dredgeSediment;
    document.querySelector('#bioaugmentation .btn-text').textContent = t.bioaugmentation;
    document.querySelector('#waterExchange .btn-text').textContent = t.waterExchange;

    // Update action tooltips
    document.querySelector('#addFilter .btn-tooltip').textContent = t.filterTooltip;
    document.querySelector('#addPlants .btn-tooltip').textContent = t.plantsTooltip;
    document.querySelector('#addAeration .btn-tooltip').textContent = t.aerationTooltip;
    document.querySelector('#reduceRunoff .btn-tooltip').textContent = t.runoffTooltip;
    document.querySelector('#addShade .btn-tooltip').textContent = t.shadeTooltip;

    // Update emergency tooltips
    document.querySelector('#algaeCide .btn-tooltip').textContent = t.algaecideTooltip;
    document.querySelector('#dredging .btn-tooltip').textContent = t.dredgingTooltip;
    document.querySelector('#bioaugmentation .btn-tooltip').textContent = t.bioaugmentationTooltip;
    document.querySelector('#waterExchange .btn-tooltip').textContent = t.waterExchangeTooltip;

    // Update budget/total spent
    document.querySelector('.budget strong').textContent = t.totalSpent || t.budget;

    // Update control buttons
    const playPauseBtn = document.getElementById('playPause');
    if (playPauseBtn.textContent.includes('▶️') || playPauseBtn.textContent.includes('Bắt Đầu') || playPauseBtn.textContent.includes('Start')) {
        playPauseBtn.textContent = t.start;
    } else {
        playPauseBtn.textContent = t.pause;
    }
    document.getElementById('reset').textContent = t.reset;

    // Update speed control
    document.querySelector('.speed-control label span:first-child').textContent = `⏱️ ${t.simulationSpeed}`;
    document.querySelector('.speed-labels span:first-child').textContent = t.speedLabelSlow;
    document.querySelector('.speed-labels span:last-child').textContent = t.speedLabelFast;

    // Update info panel
    document.querySelector('.info-panel h3').textContent = t.infoTitle;
    document.querySelector('.info-panel p:nth-child(2)').innerHTML = `<strong>${t.infoCauses}</strong> ${t.infoCausesText}`;
    document.querySelector('.info-panel p:nth-child(3)').innerHTML = `<strong>${t.infoEffects}</strong> ${t.infoEffectsText}`;
    document.querySelector('.info-panel p:nth-child(4)').innerHTML = `<strong>💰 ${t.infoCosts}</strong> ${t.infoCostsText}`;

    // Update event log title
    document.querySelector('.event-log h3').textContent = t.eventLogTitle;

    // Update wildlife indicators
    document.querySelector('.wildlife-indicators h3').textContent = t.ecosystemHealth;
    document.querySelector('#fish .wildlife-label').textContent = t.wildlifeFish;
    document.querySelector('#birds .wildlife-label').textContent = t.wildlifeBirds;
    document.querySelector('#plants .wildlife-label').textContent = t.wildlifePlants;
    document.querySelector('#oxygen .wildlife-label').textContent = t.wildlifeOxygen;

    // Update statistics dashboard
    document.querySelector('.statistics-dashboard h3').textContent = t.statisticsDashboard;
    document.querySelectorAll('.stat-desc')[0].textContent = t.peakCoverage;
    document.querySelectorAll('.stat-desc')[1].textContent = t.daysHealthy;
    document.querySelectorAll('.stat-desc')[2].textContent = t.interventions;
    document.querySelectorAll('.stat-desc')[3].textContent = t.avgQuality;

    // Update language button
    document.getElementById('langBtn').textContent = lang === 'en' ? 'Tiếng Việt' : 'English';

    // Update current water quality display if simulation exists
    if (window.algaeSimulation) {
        window.algaeSimulation.updateStats();
        window.algaeSimulation.updateSpeedLabel();
    }

    // Store preference
    localStorage.setItem('algaeSimLanguage', lang);
}

function toggleLanguage() {
    const newLang = currentLanguage === 'en' ? 'vi' : 'en';
    setLanguage(newLang);
}

function getCurrentTranslation() {
    return translations[currentLanguage];
}

// Load saved language preference
window.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('algaeSimLanguage') || 'en';
    setLanguage(savedLang);
});
