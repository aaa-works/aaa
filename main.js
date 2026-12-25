// Replace with the business number: country code, digits only
const WHATSAPP = "966534748591";

// Quote builder (contact page)
const form = document.querySelector("#quote");
form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const text = `Quote request\nService: ${d.get("service")}\nDistrict: ${d.get("district")}\nNotes: ${d.get("notes") || "None"}`;
    location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
});

// Gallery filter (projects page): buttons use data-filter, items use data-type
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((button) => {
    button.addEventListener("click", () => {
        const wanted = button.dataset.filter;
        filters.forEach((b) => b.setAttribute("aria-pressed", b === button));
        document.querySelectorAll("[data-type]").forEach((item) => {
            item.hidden = wanted !== "all" && !item.dataset.type.includes(wanted);
        });
    });
});
// Draw the line art when it scrolls into view
const seen = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        seen.unobserve(entry.target);
    });
}, { threshold: 0.3 });

document.querySelectorAll(".icon").forEach((svg) => {
    svg.querySelectorAll("path").forEach((p) => p.setAttribute("pathLength", "1"));
    svg.classList.add("draw");
    seen.observe(svg);
});