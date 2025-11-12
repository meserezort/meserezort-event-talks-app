const fs = require('fs');
const path = require('path');

const talks = JSON.parse(fs.readFileSync('talks.json', 'utf-8'));
const styles = fs.readFileSync(path.join('src', 'styles.css'), 'utf-8');
const script = fs.readFileSync(path.join('src', 'app.js'), 'utf-8');

function formatTime(date) {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function generateScheduleHtml(talks) {
    let scheduleHtml = '<ul id="schedule-list" class="schedule">';
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    talks.forEach((talk, index) => {
        const startTime = new Date(currentTime);
        const endTime = new Date(startTime.getTime() + 60 * 60 * 1000);

        const categories = talk.categories.map(c => `<span class="category">${c}</span>`).join(' ');
        const speakers = talk.speakers.join(', ');
        const dataCategories = talk.categories.join(',').toLowerCase();

        scheduleHtml += `
            <li class="schedule-item talk" data-categories="${dataCategories}">
                <span class="time">${formatTime(startTime)}</span>
                <div class="card">
                    <h3>${talk.title}</h3>
                    <p class="speakers">by ${speakers}</p>
                    <p>${talk.description}</p>
                    <div class="categories">${categories}</div>
                </div>
            </li>
        `;

        currentTime = endTime;

        // Add lunch break after the 3rd talk
        if (index === 2) {
            const lunchStartTime = new Date(currentTime);
            const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60 * 1000);
            scheduleHtml += `
                <li class="schedule-item break">
                    <span class="time">${formatTime(lunchStartTime)}</span>
                    <div class="card">
                        <h3>Lunch Break</h3>
                        <p>Enjoy a one-hour lunch break.</p>
                    </div>
                </li>
            `;
            currentTime = lunchEndTime;
        } 
        // Add a 10-minute transition break after other talks (but not the last one)
        else if (index < talks.length - 1) {
            const breakStartTime = new Date(currentTime);
            const breakEndTime = new Date(breakStartTime.getTime() + 10 * 60 * 1000);
            scheduleHtml += `
                <li class="schedule-item break">
                     <span class="time">${formatTime(breakStartTime)}</span>
                     <div class="card">
                        <h3>Transition Break</h3>
                        <p>10 minutes to stretch and get to the next talk.</p>
                    </div>
                </li>
            `;
            currentTime = breakEndTime;
        }
    });

    scheduleHtml += '</ul>';
    return scheduleHtml;
}

const scheduleHtml = generateScheduleHtml(talks);

const finalHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tech Conference 2025</title>
    <style>
        ${styles}
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Tech Conference 2025</h1>
            <p>A One-Day Virtual Event</p>
        </header>
        <div class="search-container">
            <input type="text" id="search-bar" placeholder="Filter by category (e.g., Spring, AI)...">
        </div>
        <main>
            ${scheduleHtml}
            <div id="no-results">
                <h3>No talks found</h3>
                <p>Try a different category or clear the search.</p>
            </div>
        </main>
    </div>
    <script>
        ${script}
    </script>
</body>
</html>
`;

fs.writeFileSync(path.join('dist', 'index.html'), finalHtml);
console.log('Successfully built dist/index.html');
