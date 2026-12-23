        const navToggle = document.querySelector('.nav-toggle');
        const navLinks = document.querySelector('.nav-links');
        const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
        const navSections = navAnchors
            .map((link) => document.querySelector(link.getAttribute('href')))
            .filter(Boolean);

        function closeNavigation() {
            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.setAttribute('aria-label', 'Open navigation');
            navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }

        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
            navToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navAnchors.forEach((link) => {
            link.addEventListener('click', closeNavigation);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeNavigation();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 700) {
                closeNavigation();
            }
        });

        window.addEventListener('scroll', () => {
            let currentSection = '';
            navSections.forEach((section) => {
                if (window.scrollY >= section.offsetTop - 150) {
                    currentSection = `#${section.id}`;
                }
            });

            navAnchors.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === currentSection);
            });
        });

        document.querySelectorAll('.image-slider').forEach((slider) => {
            let isDragging = false;
            let startX = 0;
            let startScrollLeft = 0;

            slider.addEventListener('pointerdown', (event) => {
                if (event.pointerType === 'touch') return;

                isDragging = true;
                startX = event.clientX;
                startScrollLeft = slider.scrollLeft;
                slider.classList.add('dragging');
                slider.setPointerCapture(event.pointerId);
            });

            slider.addEventListener('pointermove', (event) => {
                if (!isDragging) return;

                const distance = event.clientX - startX;
                slider.scrollLeft = startScrollLeft - distance;
            });

            function stopDragging(event) {
                if (!isDragging) return;

                isDragging = false;
                slider.classList.remove('dragging');
                if (slider.hasPointerCapture(event.pointerId)) {
                    slider.releasePointerCapture(event.pointerId);
                }
            }

            slider.addEventListener('pointerup', stopDragging);
            slider.addEventListener('pointercancel', stopDragging);
        });

        const mouseHoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');

        document.querySelectorAll('.photo-editing-slider img[data-hover-src]').forEach((image) => {
            const editedPhoto = image.src;
            const editedAlt = image.alt;
            const originalAlt = editedAlt.replace('Edited photo', 'Original photo');
            const originalPhoto = new URL(image.dataset.hoverSrc, document.baseURI).href;
            let showingOriginal = false;
            image.setAttribute('role', 'button');
            image.setAttribute('tabindex', '0');
            image.setAttribute('aria-pressed', 'false');
            image.title = mouseHoverAvailable.matches
                ? 'Hover to view the original photo'
                : 'Tap to view the original photo';

            function setPhoto(showOriginal) {
                showingOriginal = showOriginal;
                image.src = showingOriginal ? originalPhoto : editedPhoto;
                image.alt = showingOriginal ? originalAlt : editedAlt;
                image.setAttribute('aria-pressed', String(showingOriginal));
                image.title = showingOriginal
                    ? mouseHoverAvailable.matches
                        ? 'Move away to view the edited photo'
                        : 'Tap to view the edited photo'
                    : mouseHoverAvailable.matches
                        ? 'Hover to view the original photo'
                        : 'Tap to view the original photo';
            }

            image.addEventListener('mouseenter', () => {
                if (mouseHoverAvailable.matches) setPhoto(true);
            });

            image.addEventListener('mouseleave', () => {
                if (mouseHoverAvailable.matches) setPhoto(false);
            });

            image.addEventListener('click', () => {
                if (!mouseHoverAvailable.matches) setPhoto(!showingOriginal);
            });

            image.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setPhoto(!showingOriginal);
                }
            });
        });
    
