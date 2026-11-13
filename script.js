// 스크롤 시 요소가 부드럽게 나타나는 효과
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach((el) => io.observe(el));

// 숫자 카운트 업
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  const counter = new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    const start = performance.now();
    const duration = 1200;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * p);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.5 });
  counter.observe(el);
});

// 막대 그래프 채우기
document.querySelectorAll(".bar > i").forEach((bar) => {
  const bio = new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    bar.style.width = bar.dataset.width + "%";
    obs.disconnect();
  }, { threshold: 0.5 });
  bio.observe(bar);
});

// 카테고리 필터 (건강식 페이지)
const filterBtns = document.querySelectorAll(".filters button");
const items = document.querySelectorAll("[data-cat]");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("on"));
    btn.classList.add("on");
    const cat = btn.dataset.filter;
    items.forEach((item) => {
      item.classList.toggle("hide", cat !== "all" && item.dataset.cat !== cat);
    });
  });
});
