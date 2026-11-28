
function calculateSchoolDays() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Lukuvuoden alku ja loppu
    const startDate = new Date(2026, 7, 6);
    const endDate = new Date(2027, 5, 5);

    // Tampereen perusopetuksen lomat 2026–2027
    const holidays = [
        // Syysloma
        [new Date(2026, 9, 12), new Date(2026, 9, 16)],

        // Joululoma
        [new Date(2026, 11, 19), new Date(2027, 0, 10)],

        // Talviloma
        [new Date(2027, 2, 1), new Date(2027, 2, 5)],

        // Pääsiäisloma, mukaan lukien kiirastorstai
        [new Date(2027, 2, 25), new Date(2027, 2, 29)],

        // Helatorstai
        [new Date(2027, 4, 6), new Date(2027, 4, 6)]
    ];

    let totalDays = 0;
    let currentDate = new Date(Math.max(today, startDate));

    while (currentDate <= endDate) {
        const dayOfWeek = currentDate.getDay();

        const isWeekend =
            dayOfWeek === 0 || dayOfWeek === 6;

        // Lukuvuoden viimeinen lauantai on koulupäivä
        const isLastSchoolDay =
            currentDate.getTime() === endDate.getTime();

        const isHoliday = holidays.some(([start, end]) =>
            currentDate >= start && currentDate <= end
        );

        if ((!isWeekend || isLastSchoolDay) && !isHoliday) {
            totalDays++;
        }

        currentDate.setDate(currentDate.getDate() + 1);
    }

    document.getElementById('daysLeft').innerText =
        `Koulupäiviä jäljellä: ${totalDays}`;
}

window.onload = calculateSchoolDays;
