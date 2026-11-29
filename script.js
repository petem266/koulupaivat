
function calculateSchoolDays() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Lukuvuosi 2026–2027
    const startDate = new Date(2026, 7, 6);
    const endDate = new Date(2027, 5, 5);

    // Tampereen perusopetuksen loma-ajat
    const holidays = [
        // Syysloma
        [new Date(2026, 9, 12), new Date(2026, 9, 16)],

        // Joululoma
        [new Date(2026, 11, 19), new Date(2027, 0, 10)],

        // Talviloma
        [new Date(2027, 2, 1), new Date(2027, 2, 5)],

        // Pääsiäisloma
        [new Date(2027, 2, 25), new Date(2027, 2, 29)],

        // Helatorstai
        [new Date(2027, 4, 6), new Date(2027, 4, 6)]
    ];

    const monthNames = [
        "Tammikuu", "Helmikuu", "Maaliskuu",
        "Huhtikuu", "Toukokuu", "Kesäkuu",
        "Heinäkuu", "Elokuu", "Syyskuu",
        "Lokakuu", "Marraskuu", "Joulukuu"
    ];

    let totalSchoolDays = 0;
    let remainingDays = 0;
    let monthlyDays = {};

    let currentDate = new Date(startDate);

    while (currentDate <= endDate) {
        const dayOfWeek = currentDate.getDay();

        const isWeekend =
            dayOfWeek === 0 || dayOfWeek === 6;

        const isLastSchoolDay =
            currentDate.getTime() === endDate.getTime();

        const isHoliday = holidays.some(([start, end]) =>
            currentDate >= start && currentDate <= end
        );

        if ((!isWeekend || isLastSchoolDay) && !isHoliday) {
            totalSchoolDays++;

            if (currentDate >= today) {
                remainingDays++;

                const month = monthNames[currentDate.getMonth()];

                monthlyDays[month] =
                    (monthlyDays[month] || 0) + 1;
            }
        }

        currentDate.setDate(currentDate.getDate() + 1);
    }

    const completedDays = totalSchoolDays - remainingDays;
    const progress = completedDays / totalSchoolDays * 100;

    // Päälaskuri
    const counter = document.getElementById("daysLeft");

    if (!counter) return;

    counter.innerText =
        `Koulupäiviä jäljellä: ${remainingDays}`;

    // Luo kuukausinäkymä automaattisesti
    let monthlyView = document.getElementById("monthlyView");

    if (!monthlyView) {
        monthlyView = document.createElement("div");
        monthlyView.id = "monthlyView";
        counter.insertAdjacentElement("afterend", monthlyView);
    }

    monthlyView.style.cssText = `
        width: 90%;
        max-width: 480px;
        margin: 25px auto;
        font-family: Arial, sans-serif;
        font-size: 15px;
        text-align: left;
        box-sizing: border-box;
    `;

    const maxDays = Math.max(1, ...Object.values(monthlyDays));

    let html = `
        <div style="margin-bottom: 8px; text-align: center;">
            Lukuvuodesta suoritettu
            <strong>${progress.toFixed(1).replace(".", ",")} %</strong>
        </div>

        <div style="
            background: #dddddd;
            border-radius: 10px;
            height: 14px;
            overflow: hidden;
        ">
            <div style="
                width: ${progress}%;
                height: 100%;
                background: #43876a;
                border-radius: 10px;
            "></div>
        </div>

        <div style="
            display: flex;
            justify-content: space-between;
            margin-top: 8px;
            font-size: 13px;
        ">
            <span>${completedDays} päivää takana</span>
            <span>${totalSchoolDays} yhteensä</span>
        </div>

        <h3 style="text-align: center; margin-top: 30px;">
            Koulupäiviä jäljellä kuukausittain
        </h3>
    `;

    for (const [month, days] of Object.entries(monthlyDays)) {
        const barWidth = days / maxDays * 100;

        html += `
            <div style="
                display: grid;
                grid-template-columns: 95px 1fr 45px;
                align-items: center;
                gap: 10px;
                margin: 12px 0;
            ">
                <span>${month}</span>

                <div>
                    <div style="
                        width: ${barWidth}%;
                        height: 22px;
                        background: #43876a;
                        border-radius: 4px;
                    "></div>
                </div>

                <strong style="text-align: right;">
                    ${days} pv
                </strong>
            </div>
        `;
    }

    html += `
        <div style="
            display: flex;
            justify-content: space-between;
            border-top: 1px solid #aaaaaa;
            padding-top: 12px;
            margin-top: 20px;
            font-weight: bold;
        ">
            <span>Yhteensä</span>
            <span>${remainingDays} päivää</span>
        </div>

        <p style="
            text-align: center;
            font-size: 13px;
            margin-top: 25px;
            opacity: 0.7;
        ">
            Kesäloma alkaa 6.6.2027
        </p>
    `;

    if (remainingDays === 0) {
        html = `
            <h2 style="text-align: center;">
                Hyvää kesälomaa!
            </h2>
        `;
    }

    monthlyView.innerHTML = html;
}

// Päivitetään laskuri sivua ladattaessa
window.addEventListener("load", calculateSchoolDays);

// Päivitetään myös minuutin välein,
// jos verkkosivu jätetään auki.
setInterval(calculateSchoolDays, 60000);
