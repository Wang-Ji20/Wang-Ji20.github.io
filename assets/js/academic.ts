document.addEventListener("DOMContentLoaded", () => {
    // Print CV Handler
    const printBtns = document.querySelectorAll(".btn-print");
    printBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            window.print();
        });
    });

    // BibTeX Drawer Toggle
    const bibtexToggleBtns = document.querySelectorAll(".btn-toggle-bibtex");
    bibtexToggleBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute("data-target");
            const drawer = targetId && document.getElementById(targetId);
            if (drawer) {
                const isOpen = drawer.classList.contains("is-open");
                drawer.classList.toggle("is-open", !isOpen);
                btn.setAttribute("aria-expanded", String(!isOpen));
            }
        });
    });

    // Copy BibTeX to Clipboard
    const copyBibtexBtns = document.querySelectorAll<HTMLElement>(".btn-copy-bibtex");
    copyBibtexBtns.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const codeEl = btn
                .closest(".bibtex-drawer")
                ?.querySelector(".bibtex-code");
            if (!codeEl) return;
            const textToCopy = codeEl.textContent.trim();

            try {
                await navigator.clipboard.writeText(textToCopy);
                const originalText = btn.textContent;
                btn.textContent =
                    btn.getAttribute("data-copied-text") || "Copied!";
                btn.style.backgroundColor = "var(--color-accent-life)";
                btn.style.color = "#ffffff";
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = "";
                    btn.style.color = "";
                }, 2000);
            } catch (err) {
                console.error("Failed to copy BibTeX: ", err);
            }
        });
    });

    // Publication Category Filters
    const filterBtns = document.querySelectorAll(".filter-btn");
    const pubCards = document.querySelectorAll<HTMLElement>(".pub-card");
    if (filterBtns.length > 0 && pubCards.length > 0) {
        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const filter = btn.getAttribute("data-filter");
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                pubCards.forEach((card) => {
                    const cardType = card.getAttribute("data-type");
                    if (filter === "all" || cardType === filter) {
                        card.style.display = "";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }
});
