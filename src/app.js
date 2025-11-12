document.addEventListener('DOMContentLoaded', () => {
    const searchBar = document.getElementById('search-bar');
    const scheduleList = document.getElementById('schedule-list');
    const talkItems = scheduleList.getElementsByClassName('talk');
    const noResults = document.getElementById('no-results');

    searchBar.addEventListener('keyup', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        let visibleTalks = 0;

        Array.from(talkItems).forEach(talk => {
            const categoriesText = talk.dataset.categories.toLowerCase();
            if (categoriesText.includes(searchTerm)) {
                talk.style.display = '';
                visibleTalks++;
            } else {
                talk.style.display = 'none';
            }
        });

        // Show 'no results' message if no talks are visible
        if (visibleTalks === 0 && searchTerm !== '') {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    });
});
