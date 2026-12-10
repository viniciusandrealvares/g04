// Ao recarregar, a página volta ao topo em vez de reabrir onde estava.
history.scrollRestoration = "manual";

const observadorDeEntrada = new IntersectionObserver((entradas) => {
  for (const { target, isIntersecting } of entradas) {
    if (!isIntersecting) continue;
    target.classList.add("visivel");
    observadorDeEntrada.unobserve(target);
  }
}, { threshold: 0.25 });
document.querySelectorAll(".integrantes, .demandante").forEach((secao) => observadorDeEntrada.observe(secao));
document.documentElement.classList.add("anima");
