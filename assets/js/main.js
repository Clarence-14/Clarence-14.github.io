// main.js - Modern Interaction System

document.addEventListener('DOMContentLoaded', () => {
    // 0. Theme Toggle System
    const themeToggleBtn = document.getElementById('themeToggle');
    const updateToggleIcon = (theme) => {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('.theme-toggle-icon');
        if (icon) {
            if (theme === 'dark') {
                icon.className = 'fas fa-sun theme-toggle-icon';
                themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
                themeToggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
            } else {
                icon.className = 'fas fa-moon theme-toggle-icon';
                themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
                themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
            }
        }
    };

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateToggleIcon(currentTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const activeTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateToggleIcon(newTheme);
        });
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newSystemTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newSystemTheme);
            updateToggleIcon(newSystemTheme);
        }
    });

    // 1. Current Year for Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Navbar shrink function (reduces padding on scroll)
    const navbarCollapsible = document.querySelector('#mainNav');
    const navbarShrink = () => {
        if (!navbarCollapsible) return;
        if (window.scrollY > 50) {
            navbarCollapsible.classList.add('navbar-shrink');
        } else {
            navbarCollapsible.classList.remove('navbar-shrink');
        }
    };

    navbarShrink(); // Initial check
    document.addEventListener('scroll', navbarShrink, { passive: true });

    // 3. Collapse mobile menu on click of nav items
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navLinks = document.querySelectorAll('#navbarResponsive .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // 4. Back to Top Button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        const toggleBackToTop = () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        };
        window.addEventListener('scroll', toggleBackToTop, { passive: true });
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 5. Intersection Observer for Scroll Reveals (Fade Up animations)
    // Add reveal class to targets programmatically to keep HTML readable
    const revealTargets = document.querySelectorAll(
        '.fade-up, .skill-card, .portfolio-item, .contact-form-card, .social-item-link, .page-section h2, .page-section hr.divider'
    );
    
    // Setup initial state for target elements
    revealTargets.forEach(el => {
        if (!el.classList.contains('fade-up')) {
            el.classList.add('fade-up');
        }
    });

    // Stagger delay helper for adjacent items inside layout rows
    const rows = document.querySelectorAll('.row, .social-card-container');
    rows.forEach(row => {
        const children = row.querySelectorAll('.skill-card, .portfolio-item, .social-item-link');
        children.forEach((child, index) => {
            // Distribute animation delays to achieve a wave effect
            child.style.transitionDelay = `${index * 0.1}s`;
        });
    });

    // Observer options
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after showing to prevent repeat trigger
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealTargets.forEach(target => {
        revealObserver.observe(target);
    });

    // Trigger reveal for elements that might already be in viewport on load
    const mainRevealElements = document.querySelectorAll('.fade-up');
    mainRevealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('visible');
        }
    });

    // 6. Spotify Currently Listening Card System
    const initSpotifyCard = () => {
        const titleEl = document.getElementById('spotifyTitle');
        if (!titleEl) return;

        // Set your Discord User ID here to fetch your REAL-TIME Spotify activity automatically via Lanyard API!
        const DISCORD_USER_ID = '1536063952956686487';
        const SPOTIFY_PROFILE_URL = 'https://open.spotify.com/user/31cs7gvnspgyjpfrhz2rwxertj7a?si=41d05cad49054bad';

        const artistEl = document.getElementById('spotifyArtist');
        const albumEl = document.getElementById('spotifyAlbum');
        const genreEl = document.getElementById('spotifyGenre');
        const coverEl = document.getElementById('spotifyCover');
        const linkEl = document.getElementById('spotifyLink');
        const progressFill = document.getElementById('spotifyProgressFill');
        const progressBar = document.getElementById('spotifyProgressBar');
        const currentTimeEl = document.getElementById('spotifyCurrentTime');
        const totalTimeEl = document.getElementById('spotifyTotalTime');
        const playBtn = document.getElementById('spotifyPlayBtn');
        const playIcon = document.getElementById('spotifyPlayIcon');
        const prevBtn = document.getElementById('spotifyPrevBtn');
        const nextBtn = document.getElementById('spotifyNextBtn');
        const equalizer = document.getElementById('spotifyEqualizer');
        const vinylDisc = document.getElementById('vinylDisc');
        const statusText = document.getElementById('spotifyStatusText');

        // Curated Spotify Tracks Playlist (Used as fallback or interactive demo)
        const playlist = [
            {
                title: "Starboy",
                artist: "The Weeknd ft. Daft Punk",
                album: "Starboy (2016)",
                genre: "Synthpop",
                duration: 230,
                cover: "assets/img/spotify-cover.png",
                url: "https://open.spotify.com/track/7lQWRAA9vB38vu3wqvoY4r"
            },
            {
                title: "Blinding Lights",
                artist: "The Weeknd",
                album: "After Hours (2020)",
                genre: "Synthwave",
                duration: 200,
                cover: "assets/img/spotify-cover.png",
                url: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b"
            },
            {
                title: "Midnight City",
                artist: "M83",
                album: "Hurry Up, We're Dreaming (2011)",
                genre: "Electronic / Dream Pop",
                duration: 243,
                cover: "assets/img/spotify-cover.png",
                url: "https://open.spotify.com/track/1FD2v43w61i5cWbWfHnS3G"
            },
            {
                title: "Instant Crush",
                artist: "Daft Punk ft. Julian Casablancas",
                album: "Random Access Memories (2013)",
                genre: "Electro-Pop",
                duration: 337,
                cover: "assets/img/spotify-cover.png",
                url: "https://open.spotify.com/track/2cGxU1V31aUVher9BxE6F6"
            }
        ];

        let currentIndex = 0;
        let isPlaying = true;
        let currentSeconds = 84;
        let progressInterval = null;
        let isLiveSpotify = false;

        const formatTime = (secs) => {
            const m = Math.floor(secs / 60);
            const s = Math.floor(secs % 60);
            return `${m}:${s < 10 ? '0' : ''}${s}`;
        };

        // Real-Time Spotify status via Lanyard WebSocket + REST API
        let lanyardWs = null;

        const pulseDot = document.getElementById('spotifyPulseDot');
        const volumeLabel = document.getElementById('spotifyVolumeLabel');
        const coverPlaceholder = document.getElementById('spotifyCoverPlaceholder');

        const handleLanyardSpotifyData = (spotifyData) => {
            if (!spotifyData) {
                isLiveSpotify = false;
                if (titleEl) titleEl.textContent = 'Not Currently Playing';
                if (artistEl) artistEl.textContent = 'Play a track on Spotify to display live stream';
                if (albumEl) albumEl.innerHTML = `<i class="fas fa-compact-disc me-1"></i> Spotify Standby`;
                if (genreEl) genreEl.innerHTML = `<i class="fas fa-pause-circle me-1"></i> Offline`;
                if (coverPlaceholder) coverPlaceholder.classList.remove('d-none');
                if (coverEl) {
                    coverEl.src = '';
                    coverEl.classList.add('d-none');
                }
                if (linkEl) linkEl.href = SPOTIFY_PROFILE_URL;
                if (currentTimeEl) currentTimeEl.textContent = '0:00';
                if (totalTimeEl) totalTimeEl.textContent = '0:00';
                if (progressFill) progressFill.style.width = '0%';
                if (statusText) statusText.textContent = 'Offline';
                if (equalizer) equalizer.classList.remove('playing');
                if (vinylDisc) vinylDisc.classList.remove('spinning');
                if (volumeLabel) volumeLabel.textContent = 'Spotify Offline';
                return false;
            }

            isLiveSpotify = true;
            if (titleEl) titleEl.textContent = spotifyData.song;
            if (artistEl) artistEl.textContent = spotifyData.artist;
            if (albumEl) albumEl.innerHTML = `<i class="fas fa-compact-disc me-1"></i> ${spotifyData.album || 'Single'}`;
            
            if (spotifyData.album_art_url && coverEl) {
                coverEl.src = spotifyData.album_art_url;
                coverEl.classList.remove('d-none');
                if (coverPlaceholder) coverPlaceholder.classList.add('d-none');
            } else if (coverPlaceholder) {
                coverPlaceholder.classList.remove('d-none');
                if (coverEl) coverEl.classList.add('d-none');
            }

            if (linkEl) linkEl.href = spotifyData.track_id ? `https://open.spotify.com/track/${spotifyData.track_id}` : SPOTIFY_PROFILE_URL;
            if (genreEl) genreEl.innerHTML = `<i class="fas fa-signal me-1"></i> Real-Time Live`;
            if (volumeLabel) volumeLabel.textContent = 'Live Spotify Sync';

            const totalMs = (spotifyData.timestamps && spotifyData.timestamps.end && spotifyData.timestamps.start)
                ? (spotifyData.timestamps.end - spotifyData.timestamps.start)
                : 0;
            const elapsedMs = (spotifyData.timestamps && spotifyData.timestamps.start)
                ? (Date.now() - spotifyData.timestamps.start)
                : 0;

            if (totalMs > 0) {
                const durationSecs = Math.floor(totalMs / 1000);
                const currentSecs = Math.floor(elapsedMs / 1000);
                if (totalTimeEl) totalTimeEl.textContent = formatTime(durationSecs);
                if (currentTimeEl) currentTimeEl.textContent = formatTime(currentSecs);
                const pct = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100));
                if (progressFill) progressFill.style.width = `${pct}%`;
            } else {
                if (currentTimeEl) currentTimeEl.textContent = 'Live';
                if (totalTimeEl) totalTimeEl.textContent = 'Stream';
                if (progressFill) progressFill.style.width = '100%';
            }

            if (statusText) statusText.textContent = 'Live on Spotify';
            if (equalizer) equalizer.classList.add('playing');
            if (vinylDisc) vinylDisc.classList.add('spinning');
            return true;
        };

        let heartbeatTimer = null;
        const connectLanyardWs = () => {
            if (!DISCORD_USER_ID) return;
            try {
                lanyardWs = new WebSocket('wss://api.lanyard.rest/socket');
                lanyardWs.onopen = () => {
                    lanyardWs.send(JSON.stringify({
                        op: 2,
                        d: { subscribe_to_id: DISCORD_USER_ID }
                    }));
                };

                lanyardWs.onmessage = (event) => {
                    const msg = JSON.parse(event.data);
                    if (msg.op === 1) {
                        const interval = msg.d.heartbeat_interval || 30000;
                        if (heartbeatTimer) clearInterval(heartbeatTimer);
                        heartbeatTimer = setInterval(() => {
                            if (lanyardWs && lanyardWs.readyState === WebSocket.OPEN) {
                                lanyardWs.send(JSON.stringify({ op: 3 }));
                            }
                        }, interval);
                    } else if (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE') {
                        const spotify = msg.d.spotify;
                        handleLanyardSpotifyData(spotify);
                    }
                };

                lanyardWs.onclose = () => {
                    if (heartbeatTimer) clearInterval(heartbeatTimer);
                    setTimeout(connectLanyardWs, 5000);
                };
            } catch (e) {
                setInterval(checkLiveSpotify, 5000);
            }
        };

        const checkLiveSpotify = async () => {
            if (!DISCORD_USER_ID) return false;
            try {
                const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`);
                const data = await res.json();
                if (data.success && data.data) {
                    return handleLanyardSpotifyData(data.data.spotify);
                }
            } catch (err) {}
            return false;
        };

        if (DISCORD_USER_ID) {
            connectLanyardWs();
            checkLiveSpotify();
        }


        const updateTrackDisplay = () => {
            const track = playlist[currentIndex];
            if (titleEl) titleEl.textContent = track.title;
            if (artistEl) artistEl.textContent = track.artist;
            if (albumEl) albumEl.innerHTML = `<i class="fas fa-compact-disc me-1"></i> ${track.album}`;
            if (genreEl) genreEl.innerHTML = `<i class="fas fa-music me-1"></i> ${track.genre}`;
            if (coverEl) coverEl.src = track.cover;
            if (linkEl) linkEl.href = track.url;
            if (totalTimeEl) totalTimeEl.textContent = formatTime(track.duration);

            currentSeconds = Math.min(currentSeconds, track.duration);
            updateProgress();
        };

        const updateProgress = () => {
            const track = playlist[currentIndex];
            const pct = (currentSeconds / track.duration) * 100;
            if (progressFill) progressFill.style.width = `${pct}%`;
            if (currentTimeEl) currentTimeEl.textContent = formatTime(currentSeconds);
        };

        const startPlayback = () => {
            if (progressInterval) clearInterval(progressInterval);
            isPlaying = true;

            if (playIcon) playIcon.className = 'fas fa-pause';
            if (equalizer) equalizer.classList.add('playing');
            if (vinylDisc) vinylDisc.classList.add('spinning');
            if (statusText) statusText.textContent = 'Playing on Spotify';

            progressInterval = setInterval(() => {
                const track = playlist[currentIndex];
                currentSeconds++;
                if (currentSeconds >= track.duration) {
                    currentIndex = (currentIndex + 1) % playlist.length;
                    currentSeconds = 0;
                    updateTrackDisplay();
                } else {
                    updateProgress();
                }
            }, 1000);
        };

        const pausePlayback = () => {
            if (progressInterval) clearInterval(progressInterval);
            isPlaying = false;

            if (playIcon) playIcon.className = 'fas fa-play';
            if (equalizer) equalizer.classList.remove('playing');
            if (vinylDisc) vinylDisc.classList.remove('spinning');
            if (statusText) statusText.textContent = 'Paused';
        };

        const togglePlay = () => {
            if (isPlaying) {
                pausePlayback();
            } else {
                startPlayback();
            }
        };

        // Button Controls
        if (playBtn) playBtn.addEventListener('click', togglePlay);

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % playlist.length;
                currentSeconds = 0;
                updateTrackDisplay();
                if (isPlaying) startPlayback();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
                currentSeconds = 0;
                updateTrackDisplay();
                if (isPlaying) startPlayback();
            });
        }

        // Seek on Progress Bar Click
        if (progressBar) {
            progressBar.addEventListener('click', (e) => {
                const rect = progressBar.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const width = rect.width;
                const clickPct = Math.max(0, Math.min(1, clickX / width));
                const track = playlist[currentIndex];
                currentSeconds = Math.floor(clickPct * track.duration);
                updateProgress();
            });
        }

        // Initialize display (only load demo playlist if DISCORD_USER_ID is not provided)
        if (!DISCORD_USER_ID) {
            updateTrackDisplay();
            startPlayback();
        }
    };

    initSpotifyCard();

});

