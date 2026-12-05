const WHATSAPP_NUMBER = "5519997445456";

const GALLERY_DATA = {
  infantil: [
    { id: "inf-1", file: "ima-infantil-heroi", title: "Super-Herói (Corpo Inteiro)", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Pose de super-herói de corpo inteiro com cenário festivo e nome em destaque.", themeValue: "Super-Herói" },
    { id: "inf-2", file: "ima-infantil-princesa", title: "Princesa & Castelo (Corpo Inteiro)", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Lembrança delicada de corpo inteiro com castelo e atmosfera encantada.", themeValue: "Princesa & Castelo" },
    { id: "inf-3", file: "ima-infantil-safari", title: "Safari Baby (Corpo Inteiro)", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Enquadramento horizontal com pose de corpo inteiro e elementos de safári.", themeValue: "Safari Baby" },
    { id: "inf-4", file: "ima-infantil-jardim", title: "Jardim Encantado (Corpo Inteiro)", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Cenário floral e de jardim com pose de corpo inteiro em formato horizontal.", themeValue: "Jardim Encantado" },
    { id: "inf-5", file: "ima-infantil-astronauta", title: "Astronauta & Espaço (Corpo Inteiro)", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Tema espacial divertido de corpo inteiro com planetas e estrelas.", themeValue: "Astronauta & Espaço" },
    { id: "inf-6", file: "ima-infantil-sereia", title: "Sereia & Fundo do Mar", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Composição em tons suaves do fundo do mar com nome e idade.", themeValue: "Sereia & Fundo do Mar" },
    { id: "inf-7", file: "ima-infantil-dino", title: "Dinossauros Baby (Corpo Inteiro)", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Tema dinossauro de corpo inteiro com cores alegres e recorte limpo.", themeValue: "Dinossauros Baby" },
    { id: "inf-8", file: "ima-infantil-unicornio", title: "Unicórnio & Arco-Íris (Corpo Inteiro)", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Arco-íris e detalhes coloridos com foto de corpo inteiro.", themeValue: "Unicórnio & Arco-Íris" },
    { id: "inf-9", file: "ima-infantil-circo", title: "Circo Colorido (Corpo Inteiro)", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Clima festivo de circo em formato horizontal com corpo inteiro.", themeValue: "Circo Colorido" }
  ],
  polaroid: [
    { id: "pol-1", file: "ima-polaroid-margaridas", title: "Polaroide Margaridas", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Moldura estilo Polaroide com margaridas delicadas e legenda.", themeValue: "Polaroide Margaridas" },
    { id: "pol-2", file: "ima-polaroid-pincelada", title: "Polaroide Pincelada Azul", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Fundo com pincelada artística e retrato centralizado no estilo Polaroide.", themeValue: "Polaroide Pincelada Azul" },
    { id: "pol-3", file: "ima-polaroid-principe", title: "Polaroide Pequeno Príncipe", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Ilustração em aquarela suave com moldura Polaroide.", themeValue: "Polaroide Pequeno Príncipe" },
    { id: "pol-4", file: "ima-polaroid-rosas", title: "Polaroide Rosas & Dourado", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Composição romântica com rosas e toque dourado.", themeValue: "Polaroide Rosas & Dourado" },
    { id: "pol-5", file: "ima-polaroid-ursinho", title: "Polaroide Ursinho & Estrelas", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Estilo afetivo com estrelinhas e ursinho decorativo.", themeValue: "Polaroide Ursinho & Estrelas" },
    { id: "pol-6", file: "ima-polaroid-borboletas", title: "Polaroide Borboletas Lilás", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Delicado em tons lilás com borboletas e legenda personalizada.", themeValue: "Polaroide Borboletas Lilás" },
    { id: "pol-7", file: "ima-polaroid-marinheiro", title: "Polaroide Marinheiro", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Estilo náutico clássico para aniversários infantis.", themeValue: "Polaroide Marinheiro" },
    { id: "pol-8", file: "ima-polaroid-moranguinho", title: "Polaroide Moranguinho", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Estampa alegre inspirada em morangos com moldura clássica.", themeValue: "Polaroide Moranguinho" },
    { id: "pol-9", file: "ima-polaroid-minimalista", title: "Polaroide Coração Dourado", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Visual limpo e elegante com detalhe de coração dourado.", themeValue: "Polaroide Coração Dourado" }
  ],
  outros: [
    { id: "out-1", file: "ima-outros-savethedate", title: "Save the Date Casamento", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Ideal para convidar ou marcar a data do casamento na geladeira.", themeValue: "Save the Date" },
    { id: "out-2", file: "ima-outros-pet", title: "Pet Lover • Melhor Amigo", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Homenagem especial com a foto do pet e detalhes de patinhas.", themeValue: "Pet" },
    { id: "out-3", file: "ima-outros-familia", title: "Recordação em Família", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Guarde viagens, momentos especiais e fotos da família com estilo.", themeValue: "Família" },
    { id: "out-4", file: "ima-outros-maes", title: "Dia das Mães Floral", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Presente afetivo com peônias em aquarela e letras douradas.", themeValue: "Dia das Mães" },
    { id: "out-5", file: "ima-outros-bodas", title: "Bodas & Aniversário de Casal", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Celebração de histórias a dois com moldura elegante.", themeValue: "Bodas / Casal" },
    { id: "out-6", file: "ima-outros-pais", title: "Dia dos Pais Especial", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Composição afetiva para homenagear o pai em datas especiais.", themeValue: "Dia dos Pais" },
    { id: "out-7", file: "ima-outros-formatura", title: "Formatura & Conquista", ratio: "vertical", sizeLabel: "7 × 9,5 cm • Vertical", desc: "Lembrança marcante para celebrar formaturas e etapas vencidas.", themeValue: "Formatura" },
    { id: "out-8", file: "ima-outros-bebe", title: "Chegada do Bebê", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Lembrança suave em tons sálvia e dourado para celebrar a chegada.", themeValue: "Chegada do Bebê" },
    { id: "out-9", file: "ima-outros-celebracao", title: "Datas Especiais & Celebração", ratio: "horizontal", sizeLabel: "9,5 × 7 cm • Horizontal", desc: "Modelo versátil para aniversários de adultos, confraternizações e presentes.", themeValue: "Data Especial" }
  ]
};

const PRODUCT_CONFIG = {
  infantil: {
    label: "Lembrança Infantil (7 × 9,5 cm)",
    unitLotPrice: 55,
    artFee: 20,
    detailLabel: "Idade da Criança",
    detailPlaceholder: "Ex.: 4 Anos ou 1 Aninho",
    styles: GALLERY_DATA.infantil.map(item => ({
      value: item.id,
      label: item.title,
      img: item.file,
      ratio: item.ratio,
      theme: item.themeValue
    }))
  },
  polaroid: {
    label: "Estilo Polaroide (7 × 9,5 cm)",
    unitLotPrice: 55,
    artFee: 20,
    detailLabel: "Idade ou Data",
    detailPlaceholder: "Ex.: 1 Ano ou 10/10/2026",
    styles: GALLERY_DATA.polaroid.map(item => ({
      value: item.id,
      label: item.title,
      img: item.file,
      ratio: item.ratio,
      theme: item.themeValue
    }))
  },
  outros: {
    label: "Outros Personalizados (7 × 9,5 cm)",
    unitLotPrice: 55,
    artFee: 20,
    detailLabel: "Data ou Mensagem Curta",
    detailPlaceholder: "Ex.: 24/10/2027 ou 25 Anos",
    styles: GALLERY_DATA.outros.map(item => ({
      value: item.id,
      label: item.title,
      img: item.file,
      ratio: item.ratio,
      theme: item.themeValue
    }))
  }
};

function attachSmartImage(imgEl, baseName, altText) {
  const exts = [".jpg", ".jpeg", ".png"];
  let idx = 0;
  imgEl.alt = altText;
  imgEl.src = `assets/img/${baseName}${exts[idx]}`;
  imgEl.onerror = function () {
    idx += 1;
    if (idx < exts.length) {
      imgEl.src = `assets/img/${baseName}${exts[idx]}`;
    } else {
      imgEl.onerror = null;
      imgEl.style.background = "#EFE8DE";
    }
  };
}

function renderGalleries() {
  Object.keys(GALLERY_DATA).forEach(category => {
    const grid = document.getElementById(`grid-${category}`);
    if (!grid) return;
    grid.innerHTML = "";

    GALLERY_DATA[category].forEach(item => {
      const card = document.createElement("article");
      card.className = "magnet-card tilt-card";
      card.setAttribute("data-tilt", "");

      const shine = document.createElement("div");
      shine.className = "card-shine";

      const stage = document.createElement("div");
      stage.className = `magnet-photo-stage ratio-${item.ratio}`;

      const img = document.createElement("img");
      img.loading = "lazy";
      img.decoding = "async";
      attachSmartImage(img, item.file, `${item.title} - ${item.sizeLabel}`);
      stage.appendChild(img);

      const meta = document.createElement("div");
      meta.className = "magnet-meta";
      meta.innerHTML = `
        <span class="magnet-size">${item.sizeLabel}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <button type="button" class="magnet-select-btn" data-cat="${category}" data-id="${item.id}">
          Usar este modelo no pedido
        </button>
      `;

      card.appendChild(shine);
      card.appendChild(stage);
      card.appendChild(meta);
      grid.appendChild(card);
    });
  });

  document.querySelectorAll(".magnet-select-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-cat");
      const id = btn.getAttribute("data-id");
      selectInSimulator(cat, id);
      document.getElementById("simulador").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function setupTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      buttons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      panels.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const panel = document.getElementById(`panel-${target}`);
      if (panel) panel.classList.add("active");
    });
  });
}

function setupComparator() {
  const box = document.getElementById("compare-box");
  const range = document.getElementById("compare-range");
  const beforeLayer = document.getElementById("compare-before");
  const divider = document.getElementById("compare-divider");

  if (!box || !range || !beforeLayer || !divider) return;

  const applyValue = val => {
    const clamped = Math.max(5, Math.min(95, Number(val)));
    range.value = String(clamped);
    const rightCut = 100 - clamped;
    beforeLayer.style.clipPath = `inset(0 ${rightCut}% 0 0)`;
    divider.style.left = `${clamped}%`;
  };

  const updateFromClientX = clientX => {
    const rect = box.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    applyValue(pct);
  };

  range.addEventListener("input", () => applyValue(range.value));

  let isDragging = false;
  box.addEventListener("pointerdown", e => {
    isDragging = true;
    updateFromClientX(e.clientX);
  });

  window.addEventListener("pointermove", e => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  applyValue(range.value || 50);
}

const prodSelect = document.getElementById("prod-type");
const lotSelect = document.getElementById("lot-qty");
const styleSelect = document.getElementById("style-select");
const customThemeInput = document.getElementById("custom-theme");
const clientNameInput = document.getElementById("client-name");
const clientDetailInput = document.getElementById("client-detail");
const eventDateInput = document.getElementById("event-date");
const detailLabel = document.getElementById("detail-label");

function populateLotOptions(unitPrice) {
  const lots = [1, 2, 3, 4, 5];
  lotSelect.innerHTML = "";
  lots.forEach(multiplier => {
    const units = multiplier * 18;
    const subtotal = multiplier * unitPrice;
    const opt = document.createElement("option");
    opt.value = String(multiplier);
    opt.textContent = `${units} unidades (${multiplier} ${multiplier === 1 ? "lote" : "lotes"} • R$ ${subtotal.toFixed(2).replace(".", ",")})`;
    lotSelect.appendChild(opt);
  });
}

function populateStyleOptions(categoryKey, selectedStyleId = null) {
  const cfg = PRODUCT_CONFIG[categoryKey];
  styleSelect.innerHTML = "";
  cfg.styles.forEach((st, index) => {
    const opt = document.createElement("option");
    opt.value = st.value;
    opt.textContent = st.label;
    if ((selectedStyleId && st.value === selectedStyleId) || (!selectedStyleId && index === 0)) {
      opt.selected = true;
    }
    styleSelect.appendChild(opt);
  });
}

function updateSimulator() {
  const catKey = prodSelect.value;
  const cfg = PRODUCT_CONFIG[catKey];
  const multiplier = Number(lotSelect.value || 1);
  const units = multiplier * 18;

  const artFee = cfg.artFee;
  const prodTotal = multiplier * cfg.unitLotPrice;
  const grandTotal = artFee + prodTotal;
  const deposit = grandTotal * 0.5;

  const fmt = v => `R$ ${v.toFixed(2).replace(".", ",")}`;
  document.getElementById("q-art").textContent = fmt(artFee);
  document.getElementById("q-lot-label").textContent = `Produção (${units} unidades):`;
  document.getElementById("q-prod").textContent = fmt(prodTotal);
  document.getElementById("q-total").textContent = fmt(grandTotal);
  document.getElementById("q-deposit").textContent = fmt(deposit);

  const currentStyle = cfg.styles.find(s => s.value === styleSelect.value) || cfg.styles[0];
  const previewImg = document.getElementById("preview-img");
  attachSmartImage(previewImg, currentStyle.img, currentStyle.label);

  document.getElementById("preview-badge").textContent = `7 × 9,5 cm • ${units} un.`;
  document.getElementById("preview-title").textContent = currentStyle.label;

  const nome = clientNameInput.value.trim() || "Seu nome / homenagem";
  const detalhe = clientDetailInput.value.trim() || "Idade ou data";
  const temaLivre = customThemeInput.value.trim();
  const temaTexto = temaLivre ? ` • Tema: ${temaLivre}` : "";
  document.getElementById("preview-text").textContent = `${nome} • ${detalhe}${temaTexto}`;
}

function selectInSimulator(categoryKey, styleId) {
  prodSelect.value = categoryKey;
  const cfg = PRODUCT_CONFIG[categoryKey];
  detailLabel.textContent = cfg.detailLabel;
  clientDetailInput.placeholder = cfg.detailPlaceholder;
  populateLotOptions(cfg.unitLotPrice);
  populateStyleOptions(categoryKey, styleId);
  const selectedObj = cfg.styles.find(s => s.value === styleId);
  if (selectedObj) {
    customThemeInput.value = selectedObj.theme;
  }
  updateSimulator();
}

function setupSimulator() {
  const initialCfg = PRODUCT_CONFIG[prodSelect.value];
  detailLabel.textContent = initialCfg.detailLabel;
  clientDetailInput.placeholder = initialCfg.detailPlaceholder;
  populateLotOptions(initialCfg.unitLotPrice);
  populateStyleOptions(prodSelect.value);
  updateSimulator();

  prodSelect.addEventListener("change", () => {
    const cfg = PRODUCT_CONFIG[prodSelect.value];
    detailLabel.textContent = cfg.detailLabel;
    clientDetailInput.placeholder = cfg.detailPlaceholder;
    populateLotOptions(cfg.unitLotPrice);
    populateStyleOptions(prodSelect.value);
    updateSimulator();
  });

  [lotSelect, styleSelect, customThemeInput, clientNameInput, clientDetailInput, eventDateInput].forEach(el => {
    el.addEventListener("input", updateSimulator);
    el.addEventListener("change", updateSimulator);
  });

  document.getElementById("order-form").addEventListener("submit", e => {
    e.preventDefault();
    const catKey = prodSelect.value;
    const cfg = PRODUCT_CONFIG[catKey];
    const multiplier = Number(lotSelect.value || 1);
    const units = multiplier * 18;
    const total = cfg.artFee + multiplier * cfg.unitLotPrice;
    const sinal = total * 0.5;
    const styleLabel = styleSelect.options[styleSelect.selectedIndex]?.text || "";
    const temaExtra = customThemeInput.value.trim() || "Conforme modelo escolhido";
    const nome = clientNameInput.value.trim() || "A combinar";
    const detalhe = clientDetailInput.value.trim() || "A combinar";
    const dataEvento = eventDateInput.value.trim() || "A combinar";

    const msg = [
      "Olá! Gostaria de solicitar um orçamento de *Foto Ímãs (7 × 9,5 cm)*:",
      `• *Categoria:* ${cfg.label}`,
      `• *Quantidade:* ${units} unidades (${multiplier} ${multiplier === 1 ? "lote" : "lotes"})`,
      `• *Modelo base:* ${styleLabel}`,
      `• *Tema/Ideia:* ${temaExtra}`,
      `• *Nome:* ${nome}`,
      `• *${cfg.detailLabel}:* ${detalhe}`,
      `• *Data do evento/prazo:* ${dataEvento}`,
      `• *Estimativa:* R$ ${total.toFixed(2).replace(".", ",")} (Arte R$ ${cfg.artFee},00 + Produção R$ ${(multiplier * cfg.unitLotPrice).toFixed(2).replace(".", ",")})`,
      `• *Sinal (50%):* R$ ${sinal.toFixed(2).replace(".", ",")}`,
      "",
      "Vou enviar a foto logo em seguida para aprovação da arte (1ª alteração grátis)."
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function setupMouseEffects() {
  const spotlight = document.getElementById("cursor-spotlight");
  const canvas = document.getElementById("gold-particles");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const particles = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  window.addEventListener("mousemove", e => {
    if (spotlight) {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    }
    if (ctx && Math.random() < 0.55) {
      particles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4 - 0.4,
        r: Math.random() * 2.4 + 1.2,
        alpha: 0.85,
        decay: Math.random() * 0.02 + 0.015
      });
    }
  });

  function animateParticles() {
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = "#E5C158";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  document.addEventListener("mousemove", e => {
    const card = e.target.closest(".tilt-card");
    document.querySelectorAll(".tilt-card.is-tilting").forEach(el => {
      if (el !== card) {
        el.classList.remove("is-tilting");
        el.style.transform = "";
      }
    });
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 10;
    const rotX = (0.5 - py) * 10;

    card.classList.add("is-tilting");
    card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
    card.style.setProperty("--shine-x", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--shine-y", `${(py * 100).toFixed(1)}%`);
  });

  document.addEventListener("mouseleave", () => {
    document.querySelectorAll(".tilt-card.is-tilting").forEach(el => {
      el.classList.remove("is-tilting");
      el.style.transform = "";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const heroImg = document.querySelector('[data-smart-img="hero-foto-ima"]');
  if (heroImg) {
    attachSmartImage(heroImg, "hero-foto-ima", "Foto ímãs personalizados infantis nos temas safári, jardim e astronauta");
  }
  renderGalleries();
  setupTabs();
  setupComparator();
  setupSimulator();
  setupMouseEffects();
});