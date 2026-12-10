document.addEventListener("DOMContentLoaded", () => {
    const altButtons = document.querySelectorAll(".alt-toggle-btn");
    altButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const figure = btn.closest(".bauhaus-figure");
            if (!figure) return;
            const panel = figure.querySelector<HTMLElement>(".alt-panel");
            if (!panel) return;
            const isExpanded = btn.getAttribute("aria-expanded") === "true";
            btn.setAttribute("aria-expanded", String(!isExpanded));
            panel.classList.toggle("is-open", !isExpanded);
            if (!isExpanded) {
                panel.focus();
            }
        });
    });

    const tocLinks = document.querySelectorAll(".distill-toc nav a, .mobile-toc-details nav a");
    const headings = Array.from(document.querySelectorAll(".distill-middle h2, .distill-middle h3"));

    if (headings.length > 0 && tocLinks.length > 0) {
        let isClickScrolling = false;
        let clickTimeout: ReturnType<typeof setTimeout> | undefined;

        const setActiveLink = (targetHref: string) => {
            if (!targetHref) return;
            tocLinks.forEach((link) => {
                if (link.getAttribute("href") === targetHref) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        };

        tocLinks.forEach((link) => {
            link.addEventListener("click", () => {
                const href = link.getAttribute("href");
                setActiveLink(href ?? "");
                isClickScrolling = true;
                clearTimeout(clickTimeout);
                clickTimeout = setTimeout(() => {
                    isClickScrolling = false;
                }, 800);
            });
        });

        let ticking = false;
        const updateOnScroll = () => {
            if (isClickScrolling) return;

            const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
            if (isBottom) {
                const last = headings[headings.length - 1];
                if (last && last.id) {
                    setActiveLink("#" + last.id);
                    return;
                }
            }

            const readingThreshold = 130;
            let activeId = null;

            for (let i = 0; i < headings.length; i++) {
                const rect = headings[i].getBoundingClientRect();
                if (rect.top <= readingThreshold) {
                    activeId = "#" + headings[i].id;
                } else {
                    break;
                }
            }

            if (!activeId && headings.length > 0) {
                activeId = "#" + headings[0].id;
            }

            if (activeId) {
                setActiveLink(activeId);
            }
        };

        window.addEventListener("scroll", () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateOnScroll();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        if (window.location.hash) {
            try {
                setActiveLink(decodeURIComponent(window.location.hash));
            } catch (err) {
                setActiveLink(window.location.hash);
            }
        } else {
            updateOnScroll();
        }
    }

    const footnotes = document.querySelector(".footnotes");
    const distillRight = document.querySelector(".distill-right");
    const distillGrid = document.querySelector(".distill-grid");
    if (footnotes && distillRight) {
        const fnItems = footnotes.querySelectorAll("ol > li");
        if (fnItems.length > 0) {
            distillRight.classList.add("has-content");
            if (distillGrid) {
                distillGrid.classList.add("has-sidenotes");
            }
            const container = document.createElement("div");
            container.className = "sidenotes-list";
            fnItems.forEach((li, idx) => {
                const item = document.createElement("div");
                item.className = "sidenote-item";
                const num = idx + 1;
                const clone = li.cloneNode(true) as Element;
                const backref = clone.querySelector(".footnote-backref");
                if (backref) backref.remove();
                item.innerHTML = `<span class="sidenote-num">[${num}]</span> ${clone.innerHTML}`;
                container.appendChild(item);
            });
            distillRight.appendChild(container);
        }
    }

    const segmentedControl = document.querySelector(".segmented-control");
    if (segmentedControl) {
        const tabs = segmentedControl.querySelectorAll<HTMLElement>(".tab-btn");
        const panels = document.querySelectorAll(".life-shell .tab-panel");

        const switchTab = (tabName: string, updateHash = true) => {
            if (!tabName) return;
            const targetBtn = segmentedControl.querySelector(`[data-tab="${tabName}"]`);
            const targetPanel = document.getElementById(`panel-${tabName}`);
            if (!targetBtn || !targetPanel) return;

            tabs.forEach((btn) => {
                const isActive = btn === targetBtn;
                btn.classList.toggle("is-active", isActive);
                btn.setAttribute("aria-selected", isActive ? "true" : "false");
            });

            panels.forEach((panel) => {
                const isActive = panel === targetPanel;
                panel.classList.toggle("is-active", isActive);
                if (isActive) {
                    panel.removeAttribute("hidden");
                } else {
                    panel.setAttribute("hidden", "true");
                }
            });

            if (updateHash && window.location.hash !== `#${tabName}`) {
                history.replaceState(null, "", `#${tabName}`);
            }
        };

        tabs.forEach((btn) => {
            btn.addEventListener("click", () => {
                const tabName = btn.getAttribute("data-tab");
                switchTab(tabName ?? "", true);
            });
        });

        const initialHash = window.location.hash.replace("#", "");
        if (initialHash && ["travel", "reviews", "interests"].includes(initialHash)) {
            switchTab(initialHash, false);
        }

        segmentedControl.addEventListener("keydown", (event) => {
            const e = event as KeyboardEvent;
            const tabsArray = Array.from(tabs);
            const currentIndex = tabsArray.indexOf(document.activeElement as HTMLElement);
            if (currentIndex === -1) return;

            let nextIndex = null;
            if (e.key === "ArrowRight") {
                nextIndex = (currentIndex + 1) % tabsArray.length;
            } else if (e.key === "ArrowLeft") {
                nextIndex = (currentIndex - 1 + tabsArray.length) % tabsArray.length;
            }

            if (nextIndex !== null) {
                e.preventDefault();
                tabsArray[nextIndex].focus();
                const tabName = tabsArray[nextIndex].getAttribute("data-tab");
                switchTab(tabName ?? "", true);
            }
        });
    }
});
