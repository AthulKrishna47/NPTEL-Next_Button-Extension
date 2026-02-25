function createNextButton() {
    if (document.getElementById('nptel-next-btn')) return;

    const btn = document.createElement('button');
    btn.innerHTML = 'Next Video →';
    btn.id = 'nptel-next-btn';
    
    // Polished UI
    Object.assign(btn.style, {
        position: 'fixed', bottom: '30px', right: '30px', zIndex: '10000',
        padding: '14px 22px', backgroundColor: '#2196F3', color: 'white',
        border: 'none', borderRadius: '8px', cursor: 'pointer',
        fontWeight: 'bold', fontSize: '16px', boxShadow: '0 6px 15px rgba(0,0,0,0.4)',
        transition: 'transform 0.2s'
    });

    btn.onclick = async () => {
        const urlParams = new URLSearchParams(window.location.search);
        const currentLesson = parseInt(urlParams.get('lesson'));
        const currentUnit = urlParams.get('unit');

        if (!isNaN(currentLesson)) {
            const nextLessonTarget = currentLesson + 1;
            
            // 1. Try to find the link in the sidebar first 
            const allLinks = Array.from(document.querySelectorAll('a'));
            const nextLink = allLinks.find(a => {
                const href = a.getAttribute('href') || "";
                return href.includes(`lesson=${nextLessonTarget}`) && href.includes(`unit=${currentUnit}`);
            });

            if (nextLink) {
                nextLink.click();
            } else {
                // 2. If link isn't found, check if the next URL actually exists before redirecting
                urlParams.set('lesson', nextLessonTarget);
                const nextUrl = window.location.origin + window.location.pathname + '?' + urlParams.toString();
                
                try {
                    const response = await fetch(nextUrl, { method: 'HEAD' });
                    if (response.ok) {
                        window.location.href = nextUrl;
                    } else {
                        throw new Error("Page not found");
                    }
                } catch (e) {
                    // 3. User-friendly popup when the unit is finished
                    alert("✨ Video contents of this unit are over!\n\nPlease navigate to the next Unit/Week in the sidebar.");
                }
            }
        } else {
            alert("Please click a video in the sidebar first!");
        }
    };

    document.body.appendChild(btn);
}

// Ensuring the button persists across NPTEL's dynamic page updates
setInterval(createNextButton, 2000);
createNextButton();