// Global function to be called after Firebase is authenticated in index.html
window.initializeAppScript = () => {
    
    // --- FIREBASE SETUP CHECK ---
    const isFirebaseReady = typeof window.db !== 'undefined' && typeof window.userId !== 'undefined';
    const suggestionsCollectionPath = `artifacts/${window.appId || 'default-app-id'}/public/data/suggestions`;

    // --- VIDEO DATA & DESCRIPTIONS ---

    // 1. Video Data Array: Contains all 60 videos with their ratio and descriptions for 16:9
    const videoData = [
        // --- 50x 9:16 Videos (Vertical Shorts) ---
        { filename: "Ambassador.mp4", ratio: "9:16", desc: "A compelling short on the role and history of diplomatic ambassadors." },
        { filename: "American Airlines.mp4", ratio: "9:16", desc: "A brief history of one of the world's largest airline carriers." },
        { filename: "Antarctic Treaty.mp4", ratio: "9:16", desc: "Explore the international agreement protecting the Antarctic continent." },
        { filename: "Archie Comics.mp4", ratio: "9:16", desc: "A nostalgic look at the characters and legacy of Archie Comics." },
        { filename: "Arsenal.mp4", ratio: "9:16", desc: "The defining moments and legendary players of the historic football club." },
        { filename: "ASEAN.mp4", ratio: "9:16", desc: "Understanding the Association of Southeast Asian Nations and its influence." },
        { filename: "Big Bang Theory characters who never showed up again.mp4", ratio: "9:16", desc: "Uncovering the minor characters who vanished from the beloved sitcom." },
        { filename: "Business Model of Dominos.mp4", ratio: "9:16", desc: "How Domino's perfected delivery and streamlined its global operations." },
        { filename: "Business Model of Mcdonald's.mp4", ratio: "9:16", desc: "A deep dive into the real estate and franchise strategy behind McDonald's success." },
        { filename: "Business of F1 Driver Academies.mp4", ratio: "9:16", desc: "The financial and developmental pipeline for future Formula 1 stars." },
        { filename: "Chief of Staff.mp4", ratio: "9:16", desc: "An inside look at the demanding and powerful role of a political Chief of Staff." },
        { filename: "Country which has the most Volcanos.mp4", ratio: "9:16", desc: "Discovering the nation with the highest density of active and dormant volcanoes." },
        { filename: "Deextinction.mp4", ratio: "9:16", desc: "Examining the science and ethics of bringing extinct species back to life." },
        { filename: "Dwight D Eisenhower.mp4", ratio: "9:16", desc: "A concise biography of the WWII general and 34th U.S. President." },
        { filename: "East Coast.mp4", ratio: "9:16", desc: "A visual journey through the history and culture of the American East Coast." },
        { filename: "Election of 1912.mp4", ratio: "9:16", desc: "The dramatic four-way contest that reshaped early 20th-century U.S. politics." },
        { filename: "Election of 2000.mp4", ratio: "9:16", desc: "The pivotal and controversial election that led to the Supreme Court decision." },
        { filename: "Embassies vs Consulates.mp4", ratio: "9:16", desc: "Clarifying the key differences in jurisdiction and function between diplomatic posts." },
        { filename: "Executive Order.mp4", ratio: "9:16", desc: "Understanding the power and limitations of U.S. presidential executive orders." },
        { filename: "Extinction of Newspapers Short.mp4", ratio: "9:16", desc: "A look at the decline of print media and the rise of digital news." },
        { filename: "F1 Budget Cap in Formula 1.mp4", ratio: "9:16", desc: "How the budget cap leveled the playing field in modern Formula 1 racing." },
        { filename: "F1 Cost of running an F1 Team.mp4", ratio: "9:16", desc: "The staggering economics behind managing an elite Formula 1 racing team." },
        { filename: "F1 How F1 Cars are made.mp4", ratio: "9:16", desc: "A detailed breakdown of the highly advanced engineering of an F1 chassis." },
        { filename: "F1 Sponsor Logos on Driver Uniforms.mp4", ratio: "9:16", desc: "The big business and strategic placement of sponsor logos on F1 gear." },
        { filename: "F1 Sponsorship deals to teams.mp4", ratio: "9:16", desc: "Examining the lucrative partnership deals that fund Formula 1 constructors." },
        { filename: "F1 Teams operate like MNC's.mp4", ratio: "9:16", desc: "Analyzing how F1 teams mirror multinational corporations in structure and scale." },
        { filename: "Fast Food.mp4", ratio: "9:16", desc: "The cultural phenomenon and global impact of the fast food industry." },
        { filename: "FBI.mp4", ratio: "9:16", desc: "The history, mission, and major cases of the Federal Bureau of Investigation." },
        { filename: "First 100 Days.mp4", ratio: "9:16", desc: "The political significance and historical comparison of a President's initial 100 days." },
        { filename: "Fitness of F1 Drivers.mp4", ratio: "9:16", desc: "The extreme physical training required to handle the G-forces of F1 racing." },
        { filename: "Football Fan Club.mp4", ratio: "9:16", desc: "A look into the passionate world of organized football fan clubs." },
        { filename: "Ford The NFL Star Who Chose Politics Over Football.mp4", ratio: "9:16", desc: "The intriguing story of Gerald Ford's decision to pursue public service." },
        { filename: "Frankfurt is Germany's financial capital.mp4", ratio: "9:16", desc: "A short on Frankfurt's role as the banking and economic hub of Europe." },
        { filename: "Gerald Ford.mp4", ratio: "9:16", desc: "A summary of Gerald Ford's unexpected presidency." },
        { filename: "German ELECTIONS.mp4", ratio: "9:16", desc: "Explaining the proportional representation system used in German federal elections." },
        { filename: "Germany’s Relation with the EU Explained.mp4", ratio: "9:16", desc: "The complex economic and political ties between Germany and the European Union." },
        { filename: "Gulf of America to Gulf of Mexico.mp4", ratio: "9:16", desc: "A geographical short detailing the route and connections of the Gulf region." },
        { filename: "H&M's.mp4", ratio: "9:16", desc: "The business model and fast-fashion empire of Hennes & Mauritz." },
        { filename: "Hollywood.mp4", ratio: "9:16", desc: "A documentary on the history and lasting cultural impact of Hollywood cinema." },
        { filename: "How Alaska became a US State.mp4", ratio: "9:16", desc: "The story of Alaska's purchase and eventual entry into the United States." },
        { filename: "How Boris Johnson secured the 2019 Election.mp4", ratio: "9:16", desc: "Analyzing the strategy that led to the Conservative party's victory in 2019." },
        { filename: "How F1 Makes Millions from Fan Merchandise.mp4", ratio: "9:16", desc: "A look at the massive revenue generated by F1 clothing, models, and accessories." },
        { filename: "How Germany is the largest economy in the EU.mp4", ratio: "9:16", desc: "Exploring the industrial and export engine that makes Germany an economic powerhouse." },
        { filename: "How Jimmy Carter won.mp4", ratio: "9:16", desc: "The underdog campaign strategy that propelled Jimmy Carter to the presidency in 1976." },
        { filename: "How the German Chancellor is Elected.mp4", ratio: "9:16", desc: "A step-by-step guide to the German parliamentary election process." },
        { filename: "How the UN Secretary General gets elected.mp4", ratio: "9:16", desc: "The complex, often political process of selecting the world's top diplomat." },
        { filename: "How US Presidents won without wining the popular vote.mp4", ratio: "9:16", desc: "Explaining the Electoral College system and historical instances of vote disparities." },
        { filename: "IKEA.mp4", ratio: "9:16", desc: "The flat-pack revolution and the unique logistics that define the IKEA brand." },
        { filename: "Inauguration Day.mp4", ratio: "9:16", desc: "A look at the ceremony and history behind the U.S. Presidential inauguration." },
        { filename: "Letters left by US Presidents to their Successors.mp4", ratio: "9:16", desc: "The tradition of outgoing U.S. Presidents leaving notes for the incoming administration." },

        // --- 10x 16:9 Videos (Widescreen) ---
        { filename: "M0 Minecraft Village Video.mp4", ratio: "16:9", desc: "A relaxing walkthrough and tutorial on building and managing a thriving Minecraft village." },
        { filename: "M1 Delhi election.mp4", ratio: "16:9", desc: "Detailed analysis of the political landscape and key issues in the latest Delhi election." },
        { filename: "M2 Extinction of Newspapers.mp4", ratio: "16:9", desc: "A long-form look at the digital transformation that has challenged traditional newspapers globally." },
        { filename: "M3 F1.mp4", ratio: "16:9", desc: "A documentary covering the high-stakes drama, technology, and rivalries of the Formula 1 season." },
        { filename: "M4 Fast Food Documentary.mp4", ratio: "16:9", desc: "A comprehensive look into the history, production, and cultural legacy of fast food." },
        { filename: "M5 Gaming.mp4", ratio: "16:9", desc: "A deep dive into the world of professional gaming, e-sports, and the industry's massive growth." },
        { filename: "M6 Iconic Parliament speeches full.mp4", ratio: "16:9", desc: "Full-length broadcasts of the most powerful and historically significant parliamentary addresses." },
        { filename: "M7 Maharashtra Politics.mp4", ratio: "16:9", desc: "An in-depth report on the complex, multi-party political climate and historical shifts in Maharashtra." },
        { filename: "M8 Paris Olympics Full Documentary.mp4", ratio: "16:9", desc: "The official documentary covering the preparation, competition, and memorable moments of the Paris Olympics." },
        { filename: "M9 Netflix Documentary.mp4", ratio: "16:9", desc: "An unauthorized documentary chronicling the rise, challenges, and future of the Netflix streaming platform." }
    ];

    // --- UTILITIES ---

    const getCleanTitle = (filename) => filename.replace(/\.mp4$/i, '').replace(/(\.short|\.full)/i, '').trim();
    const cleanTitleToId = (title) => title.replace(/[^a-zA-Z0-9]/g, '_');

    // --- CORE VIDEO FUNCTIONS ---

    // Function to generate the HTML card for a video
    const createVideoCardHTML = (video, isHome) => {
        const cleanTitle = getCleanTitle(video.filename);
        const videoId = cleanTitleToId(cleanTitle);
        const isVertical = video.ratio === "9:16";
        const classes = isVertical ? 
            (isHome ? "aspect-9/16" : "aspect-9/16") : 
            "aspect-16/9";

        // Use encodeURIComponent for the file source path in the HTML
        const encodedFilename = encodeURIComponent(video.filename);

        return `
            <div class="${classes} relative rounded-lg overflow-hidden video-card group" data-video-id="${videoId}" data-video-src="videos/${encodedFilename}" data-video-title="${cleanTitle}" data-video-desc="${video.desc || ''}">
                <video muted class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <source src="videos/${encodedFilename}" type="video/mp4">
                </video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <span class="video-title absolute bottom-2 left-2 text-white text-xs sm:text-sm font-semibold px-2 py-1 rounded">${cleanTitle}</span>
                <button onclick="window.event.stopPropagation(); toggleWatchLater(this);" class="watch-later-btn absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center bg-red-600 text-white hover:scale-110 transition-all duration-200" title="Add to Watch Later" data-video-id="${videoId}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
            </div>
        `;
    };

    // Filters and sets the specific videos for the Home page
    const partitionVideos = () => {
        const videos916 = videoData.filter(v => v.ratio === "9:16");
        const videos169 = videoData.filter(v => v.ratio === "16:9");

        // Home Page Content
        const featuredVideo = videos169[0]; // 1st 16:9 video
        const home169 = videos169.slice(1, 6); // Next 5 16:9 videos
        const home916 = videos916.slice(0, 15); // First 15 9:16 videos

        // Full Page Content (All videos)
        const all916 = videos916; // All 50
        const all169 = videos169; // All 10
        
        return { featuredVideo, home169, home916, all916, all169 };
    };

    const loadAllVideoContent = (data) => {
        // Home Page Carousels
        document.getElementById('carousel-16-9-home').innerHTML = data.home169.map(v => createVideoCardHTML(v, true)).join('');
        document.getElementById('carousel-9-16-home').innerHTML = data.home916.map(v => createVideoCardHTML(v, true)).join('');

        // Full 9:16 Page
        document.getElementById('grid-9-16-all').innerHTML = data.all916.map(v => createVideoCardHTML(v, false)).join('');

        // Full 16:9 Page
        document.getElementById('grid-16-9-all').innerHTML = data.all169.map(v => createVideoCardHTML(v, false)).join('');

        // Hero Content
        setHeroVideo(data.featuredVideo);

        // Re-run watch later state check after DOM update
        setTimeout(loadWatchLaterState, 200);
        
        // Re-attach listeners to all newly generated cards
        attachCardClickListeners();
    };

    const setHeroVideo = (video) => {
        const quickPlayer = document.getElementById('quickPlayer');
        const heroTitle = document.getElementById('heroTitle');
        const heroDescription = document.getElementById('heroDescription');
        
        if (quickPlayer && heroTitle && heroDescription && video) {
            
            // Fix 1: Dynamically set the class for aspect ratio control (CSS uses these classes)
            if (video.ratio === '9:16') {
                quickPlayer.classList.add('video-9-16');
                quickPlayer.classList.remove('video-16-9');
            } else {
                quickPlayer.classList.add('video-16-9');
                quickPlayer.classList.remove('video-9-16');
            }
            
            // Fix 2: Use encodeURIComponent for the file source path
            const encodedFilename = encodeURIComponent(video.filename);

            quickPlayer.src = `videos/${encodedFilename}`;
            quickPlayer.load();
            quickPlayer.pause(); // Ensure it pauses initially after loading
            
            heroTitle.textContent = getCleanTitle(video.filename);
            heroDescription.textContent = video.desc || "Experience premium video content with our curated selection of the best shows and movies.";
            quickPlayer.setAttribute('data-current-video-id', cleanTitleToId(getCleanTitle(video.filename)));
        }
    };

    window.playHeroVideo = () => {
        const quickPlayer = document.getElementById('quickPlayer');
        // Close modal if open
        closeModal(); 
        
        if (quickPlayer) {
            // Set the video to fullscreen when play button is clicked
            if (quickPlayer.requestFullscreen) {
                quickPlayer.requestFullscreen();
            } else if (quickPlayer.mozRequestFullScreen) { /* Firefox */
                quickPlayer.mozRequestFullScreen();
            } else if (quickPlayer.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
                quickPlayer.webkitRequestFullscreen();
            } else if (quickPlayer.msRequestFullscreen) { /* IE/Edge */
                quickPlayer.msRequestFullscreen();
            }
            quickPlayer.play().catch(error => console.warn("Autoplay blocked:", error));
        }
    };

    // --- MORE INFO MODAL LOGIC ---
    
    window.showMoreInfo = (card = null) => {
        const modal = document.getElementById('moreInfoModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const quickPlayer = document.getElementById('quickPlayer');

        let title, description, video;
        
        if (card) {
            // Clicked from a grid card (16:9 only)
            title = card.getAttribute('data-video-title');
            description = card.getAttribute('data-video-desc');
            const videoSrc = card.getAttribute('data-video-src');
            
            // Find the video object using the encoded URI for safety
            const encodedVideoFilename = videoSrc.replace('videos/', '');
            video = videoData.find(v => encodeURIComponent(v.filename) === encodedVideoFilename);
            
            if (video) {
                 setHeroVideo(video);
            }
        } else {
            // Clicked from the Hero section buttons
            title = document.getElementById('heroTitle').textContent;
            video = videoData.find(v => getCleanTitle(v.filename) === title);
            description = video ? video.desc : "No detailed description available.";
        }
        
        modalTitle.textContent = title;
        modalDescription.textContent = description;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    };

    window.closeModal = () => {
        const modal = document.getElementById('moreInfoModal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    // Attach click listener to video cards
    const attachCardClickListeners = () => {
        document.querySelectorAll('.video-card').forEach(card => {
            const videoId = card.getAttribute('data-video-id');
            const ratio = videoData.find(v => cleanTitleToId(getCleanTitle(v.filename)) === videoId)?.ratio;
            
            card.onclick = (event) => {
                // Ignore clicks on watch later button
                if (event.target.closest('.watch-later-btn')) {
                    return;
                }
                
                // --- Unified Click Logic ---
                const videoSrc = card.getAttribute('data-video-src');
                const encodedVideoFilename = videoSrc.replace('videos/', '');
                const video = videoData.find(v => encodeURIComponent(v.filename) === encodedVideoFilename);
                
                setHeroVideo(video);
                
                // Fix: Check if we are currently on the Home page before navigating
                const isHomePage = !document.getElementById('page-home').classList.contains('hidden');
                
                if (!isHomePage) {
                    window.navigate('home'); // Go to the home page where the player is visible
                    // Use a short delay or check for navigation completion before continuing
                    setTimeout(() => {
                        if (ratio === '16:9') {
                             window.showMoreInfo(video);
                        } else {
                            window.playHeroVideo();
                        }
                    }, 100); 
                } else {
                    // Already on the Home page, proceed directly
                    if (ratio === '16:9') {
                        window.showMoreInfo(video);
                    } else {
                        window.playHeroVideo();
                    }
                }
            };
        });
    };


    // --- UI/NAVIGATIONAL LOGIC ---
    
    window.navigate = (pageName) => {
        const allPages = ['home', '916', '169', 'suggestions'];
        allPages.forEach(id => {
            const pageElement = document.getElementById(`page-${id}`);
            if (pageElement) {
                if (id === pageName.toLowerCase().replace(':', '')) {
                    pageElement.classList.remove('hidden');
                } else {
                    pageElement.classList.add('hidden');
                }
            }
        });

        // Update header button active state
        document.querySelectorAll('.nav-button').forEach(btn => {
            const dataPage = btn.getAttribute('data-page');
            if (dataPage === pageName.toLowerCase()) {
                btn.classList.add('text-red-600');
                btn.classList.remove('text-gray-400', 'hover:text-white');
            } else {
                btn.classList.remove('text-red-600');
                btn.classList.add('text-gray-400', 'hover:text-white');
            }
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // --- UTILITY FUNCTIONS ---
    
    window.filterVideos = () => {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;

        const searchText = searchInput.value.toLowerCase();
        
        // Find the currently active page/grid container
        const activePageId = document.querySelector('.page-content:not(.hidden)').id;
        
        // Target all visible video cards across the active page's grids
        const currentVideoCards = document.querySelectorAll(`#${activePageId} .video-card`);

        // Fix: Hide the Featured Video area if search is active on the home page
        const heroArea = document.querySelector('#page-home .w-full.relative.overflow-hidden');
        if (activePageId === 'page-home') {
             // Only show hero area if the search bar is completely empty
            if (searchText.length > 0 && heroArea) {
                heroArea.style.display = 'none';
            } else if (heroArea) {
                heroArea.style.display = 'block'; 
            }
        }
        
        currentVideoCards.forEach(card => {
            const title = card.getAttribute('data-video-title').toLowerCase();
            card.style.display = title.includes(searchText) ? 'block' : 'none'; 
        });
        
        // Fix: Adjust layout display properties for the grid container
        document.querySelectorAll(`#${activePageId} .video-grid-container`).forEach(container => {
             container.style.display = 'grid'; // Ensure containers remain grids for proper flow
        });
    };

    // Toggles Watch Later state (uses local storage)
    const loadWatchLaterState = () => {
        const savedIds = JSON.parse(localStorage.getItem('watchLaterIds') || '[]');
        document.querySelectorAll('.video-card').forEach(card => {
            const button = card.querySelector('.watch-later-btn');
            const videoId = card.getAttribute('data-video-id'); 
            if (button) {
                 if (savedIds.includes(videoId)) {
                    button.classList.add('bg-red-600/20', 'text-red-600', 'scale-110');
                    button.classList.remove('bg-red-600', 'text-white');
                } else {
                    button.classList.remove('bg-red-600/20', 'text-red-600', 'scale-110');
                    button.classList.add('bg-red-600', 'text-white');
                }
            }
        });
    };

    window.toggleWatchLater = (button) => {
        const videoId = button.getAttribute('data-video-id');
        let savedIds = JSON.parse(localStorage.getItem('watchLaterIds') || '[]');

        if (savedIds.includes(videoId)) {
            savedIds = savedIds.filter(id => id !== videoId);
        } else {
            savedIds.push(videoId);
        }
        localStorage.setItem('watchLaterIds', JSON.stringify(savedIds));
        loadWatchLaterState(); // Re-render all buttons
    };

    window.randomVideo = () => {
        // Select a random 16:9 video for the hero spot
        const videos169 = videoData.filter(v => v.ratio === "16:9");
        if (videos169.length === 0) return;

        const randomIndex = Math.floor(Math.random() * videos169.length);
        setHeroVideo(videos169[randomIndex]);
        window.playHeroVideo();
        window.navigate('home');
    };
    
    // --- SUGGESTIONS (FIREBASE) LOGIC ---
    
    const handleSuggestionSubmit = async (event) => {
        event.preventDefault();
        
        if (!isFirebaseReady) {
            displayMessage("Database is not connected. Suggestion failed.", 'bg-red-800');
            return;
        }

        const nameInput = document.getElementById('suggestionName');
        const textInput = document.getElementById('suggestionText');
        const submitButton = document.getElementById('submitButton');
        
        const suggestion = {
            name: nameInput.value || 'Anonymous',
            text: textInput.value,
            likes: 0,
            likedBy: [], 
            createdAt: Date.now(),
            userId: window.userId
        };

        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';

        try {
            await window.addDoc(window.collection(window.db, suggestionsCollectionPath), suggestion);
            displayMessage("Suggestion submitted successfully! Thank you.", 'bg-green-600');
            nameInput.value = '';
            textInput.value = '';
        } catch (e) {
            console.error("Error adding document: ", e);
            displayMessage("Error submitting suggestion. Please try again.", 'bg-red-600');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Submit Suggestion';
        }
    };

    window.toggleLike = async (docId, button) => {
        if (!isFirebaseReady || !window.userId) {
            displayMessage("Please wait for authentication to complete before liking.", 'bg-red-800');
            return;
        }

        const docRef = window.doc(window.db, suggestionsCollectionPath, docId);
        
        try {
            const docSnap = await window.getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                let likedBy = data.likedBy || [];
                let likes = data.likes || 0;
                const userHasLiked = likedBy.includes(window.userId);

                if (userHasLiked) {
                    likedBy = likedBy.filter(uid => uid !== window.userId);
                    likes = Math.max(0, likes - 1); 
                } else {
                    likedBy.push(window.userId);
                    likes += 1;
                }

                await window.updateDoc(docRef, {
                    likes: likes,
                    likedBy: likedBy
                });
            }
        } catch (e) {
            console.error("Error toggling like:", e);
        }
    };

    const subscribeToSuggestions = () => {
        if (!isFirebaseReady) {
            document.getElementById('loading-suggestions').textContent = "Database not connected. Cannot load suggestions.";
            return;
        }

        const suggestionsRef = window.collection(window.db, suggestionsCollectionPath);
        const q = window.query(suggestionsRef, window.orderBy('likes', 'desc'), window.limit(10));
        
        return window.onSnapshot(q, (snapshot) => {
            const suggestionsList = document.getElementById('top-suggestions-list');
            const loadingIndicator = document.getElementById('loading-suggestions');
            let suggestionsHTML = '';
            let rank = 1;

            if (loadingIndicator) loadingIndicator.classList.add('hidden');
            
            snapshot.forEach((doc) => {
                const data = doc.data();
                const likedBy = data.likedBy || [];
                const isLiked = likedBy.includes(window.userId);

                suggestionsHTML += `
                    <div class="p-4 bg-gray-800 rounded-lg flex items-start justify-between">
                        <div class="flex items-center">
                            <span class="text-xl font-bold mr-3 ${rank <= 3 ? 'text-red-500' : 'text-gray-400'}">#${rank++}</span>
                            <div>
                                <p class="text-white font-medium">${data.text}</p>
                                <p class="text-gray-400 text-xs mt-1">
                                    Suggested by: <span class="font-semibold">${data.name}</span>
                                </p>
                            </div>
                        </div>
                        <button onclick="window.event.stopPropagation(); toggleLike('${doc.id}', this)" class="like-button flex items-center gap-1 p-2 rounded-full transition-colors ${isLiked ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-red-500 hover:text-white'}" title="${isLiked ? 'Unlike' : 'Like'}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                            <span class="font-bold text-sm">${data.likes || 0}</span>
                        </button>
                    </div>
                `;
            });
            suggestionsList.innerHTML = suggestionsHTML;
        }, (error) => {
            console.error("Error fetching suggestions:", error);
            if (loadingIndicator) loadingIndicator.textContent = "Failed to load suggestions.";
        });
    };

    const displayMessage = (message, bgColor) => {
        const msgElement = document.getElementById('form-message');
        msgElement.textContent = message;
        msgElement.className = `p-3 mb-4 rounded text-sm font-medium ${bgColor} text-white`;
        msgElement.classList.remove('hidden');
        setTimeout(() => msgElement.classList.add('hidden'), 3000);
    };

    // --- INITIALIZATION ---
    
    // 1. Hook up the form submit listener
    const suggestionForm = document.getElementById('suggestionForm');
    if (suggestionForm) {
        suggestionForm.addEventListener('submit', handleSuggestionSubmit);
    }
    
    // 2. Load and partition all video content
    const videoContentData = partitionVideos();
    loadAllVideoContent(videoContentData);
    
    // 3. Set initial page view
    window.navigate('home');

    // 4. Subscribe to real-time suggestion updates
    subscribeToSuggestions();
};

document.addEventListener('DOMContentLoaded', () => {
    // Attach navigation clicks after DOM is ready
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.addEventListener('click', () => window.navigate(btn.getAttribute('data-page')));
    });

    if (typeof window.app === 'undefined') {
        window.initializeAppScript(); 
    }
});