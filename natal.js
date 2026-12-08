/* =====================================================================
   PRIMAVERA SABOR — "NATAL DE SABORES" (só enfeites; não mexe em pedidos)
   Carregado pelo index.html apenas de 08/12 a 26/12 (ou com ?natal).
   ===================================================================== */
(function () {
  "use strict";
  var d = document, NS = "http://www.w3.org/2000/svg";
  var $ = function (id) { return d.getElementById(id); };
  var guarda = function (fn) { try { fn(); } catch (e) { if (window.console) console.warn("natal:", e); } };
  var calmo = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* número "aleatório" fixo, para a guirlanda sair sempre igual */
  var semente = 7;
  var acaso = function () { semente = (semente * 9301 + 49297) % 233280; return semente / 233280; };

  var el = function (nome, attrs, pai) {
    var e = d.createElementNS(NS, nome);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (pai) pai.appendChild(e);
    return e;
  };

  /* laço vermelho-vinho */
  var laco = function (g, x, y, s) {
    var b = el("g", { transform: "translate(" + x + " " + y + ") scale(" + s + ")" }, g);
    el("path", { d: "M-2 2 L-9 22 L-5 19 L-3 24 L1 4 Z", fill: "#5E2329" }, b);
    el("path", { d: "M2 2 L9 22 L5 19 L3 24 L-1 4 Z", fill: "#6B282F" }, b);
    el("path", { d: "M0 0 C-6 -10 -18 -9 -17 -2 C-16 5 -6 4 0 0 Z", fill: "#762F35" }, b);
    el("path", { d: "M0 0 C6 -10 18 -9 17 -2 C16 5 6 4 0 0 Z", fill: "#843740" }, b);
    el("path", { d: "M-1 -1 C-6 -6 -13 -6 -13 -2", stroke: "#9A4A52", "stroke-width": "1", fill: "none", opacity: ".7" }, b);
    el("ellipse", { cx: "0", cy: "0", rx: "3.6", ry: "3.2", fill: "#5E2329" }, b);
  };

  /* guirlanda de pinheiro com luzes no topo da capa */
  var guirlanda = function () {
    var hero = $("inicio");
    if (!hero || hero.querySelector(".n-guirlanda")) return;
    var W = Math.max(320, Math.round(hero.clientWidth || innerWidth)), H = 64;
    var svg = el("svg", { "class": "n-guirlanda", viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "none", "aria-hidden": "true" });
    var verdes = ["#173D32", "#1E4A3C", "#2A5C49", "#356B55", "#123128"];
    var arcos = Math.max(2, 2 * Math.round(W / 320)), larg = W / arcos, queda = W < 700 ? 18 : 24; /* número par: o laço fica no meio, acima do chapéu */
    var ramos = el("g", { "stroke-linecap": "round" }, svg), enfeites = el("g", {}, svg), luzes = el("g", {}, svg);
    var ponto = function (i, t) { /* curva de cada arco */
      var x0 = i * larg, x = x0 + t * larg;
      return { x: x, y: 6 + queda * 4 * t * (1 - t) };
    };
    for (var i = 0; i < arcos; i++) {
      for (var t = 0; t <= 1.0001; t += 2.2 / larg) {
        var p = ponto(i, t);
        for (var k = 0; k < 5; k++) {
          var ang = acaso() * Math.PI * 2, len = 6 + acaso() * 9;
          el("line", {
            x1: p.x.toFixed(1), y1: p.y.toFixed(1),
            x2: (p.x + Math.cos(ang) * len).toFixed(1), y2: (p.y + Math.sin(ang) * len * .8).toFixed(1),
            stroke: verdes[Math.floor(acaso() * verdes.length)], "stroke-width": (1.2 + acaso() * .9).toFixed(2)
          }, ramos);
        }
      }
      /* bolinhas douradas e luzes ao longo do arco */
      [.3, .7].forEach(function (tt) {
        var p = ponto(i, tt);
        el("circle", { cx: p.x, cy: p.y + 9, r: 4.2, fill: "#D6B56D" }, enfeites);
        el("circle", { cx: p.x - 1.3, cy: p.y + 7.7, r: 1.3, fill: "#F3E3B5", opacity: ".9" }, enfeites);
      });
      for (var j = 1; j < 8; j++) {
        if (j === 3 || j === 5) continue;
        var q = ponto(i, j / 8 + (acaso() - .5) * .04);
        var dy = (acaso() - .5) * 10;
        el("circle", { cx: q.x, cy: q.y + dy, r: 5.5, fill: "rgba(255,214,140,.28)", "class": "n-luz" }, luzes);
        el("circle", { cx: q.x, cy: q.y + dy, r: 2.1, fill: "#FFE6A6", "class": "n-luz" }, luzes);
      }
    }
    for (var m = 0; m <= arcos; m++) laco(enfeites, m * larg, 8, m === 0 || m === arcos ? .8 : .95);
    hero.insertBefore(svg, hero.firstChild);
  };

  /* raminho de pinheiro com bolinha (faixa das avaliações) */
  var ramo = function () {
    var alvo = $("avaliacoes");
    if (!alvo || alvo.querySelector(".n-ramo")) return;
    var svg = el("svg", { "class": "n-ramo", viewBox: "0 0 92 74", "aria-hidden": "true" });
    var g = el("g", { "stroke-linecap": "round" }, svg);
    var verdes = ["#2A5C49", "#356B55", "#1E4A3C", "#3E7A60"];
    [[8, 10, 70, 40], [30, 6, 84, 22], [18, 30, 62, 64]].forEach(function (r) {
      el("path", { d: "M" + r[0] + " " + r[1] + " L" + r[2] + " " + r[3], stroke: "#4A3A22", "stroke-width": "1.4" }, g);
      for (var t = 0; t <= 1; t += .07) {
        var x = r[0] + (r[2] - r[0]) * t, y = r[1] + (r[3] - r[1]) * t;
        [-1, 1].forEach(function (lado) {
          var ang = Math.atan2(r[3] - r[1], r[2] - r[0]) + lado * (0.9 + acaso() * .3);
          var len = 6 + 6 * Math.sin(Math.PI * t);
          el("line", { x1: x, y1: y, x2: x + Math.cos(ang) * len, y2: y + Math.sin(ang) * len, stroke: verdes[Math.floor(acaso() * 4)], "stroke-width": "1.6" }, g);
        });
      }
    });
    el("circle", { cx: 46, cy: 36, r: 8, fill: "#D6B56D" }, svg);
    el("circle", { cx: 43.5, cy: 33.5, r: 2.4, fill: "#F3E3B5", opacity: ".9" }, svg);
    el("circle", { cx: 58, cy: 44, r: 4, fill: "#762F35" }, svg);
    el("circle", { cx: 63, cy: 40, r: 3.4, fill: "#843740" }, svg);
    alvo.appendChild(svg);
  };

  /* Seu Primo de Natal e votos no fim da página */
  var rodape = function () {
    var f = d.querySelector(".rodape");
    if (!f || d.querySelector(".n-fim")) return;
    var box = d.createElement("div");
    box.className = "n-fim";
    var img = new Image();
    img.className = "n-fim__foto"; img.alt = "Seu Primo de Natal"; img.loading = "lazy"; img.decoding = "async";
    img.src = "natal-capa.webp";
    var p = d.createElement("p");
    p.className = "n-fim__titulo";
    /* "Feliz Natal" só a partir de 24/12; antes, mensagem de fim de ano */
    var md = new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(5, 10);
    p.textContent = md >= "12-24" && md <= "12-26"
      ? "Feliz Natal e um Ano Novo cheio de sabor, primo(a)!"
      : "Que o seu fim de ano seja cheio de sabor, primo(a)!";
    box.appendChild(img); box.appendChild(p);
    f.parentNode.insertBefore(box, f);
  };

  /* botões da capa */
  var botoes = function () {
    var b = $("btn-cardapio");
    if (!b) return;
    b.textContent = "Fazer meu pedido";
    b.addEventListener("click", function (e) { /* se já tem itens, abre o pedido */
      var barra = $("barra-carrinho");
      if (barra && !barra.hidden) { e.preventDefault(); barra.click(); }
    });
  };

  /* mensagens elegantes */
  var aviso = function (html, extra, ms) {
    var a = d.createElement("div");
    a.className = "n-aviso" + (extra ? " " + extra : "");
    a.setAttribute("role", "status");
    a.innerHTML = '<span class="n-aviso__estrela" aria-hidden="true"></span><span>' + html + "</span>";
    var fechar = function () { a.classList.remove("n-mostra"); setTimeout(function () { a.remove(); }, 600); };
    if (!extra) {
      var x = d.createElement("button");
      x.type = "button"; x.setAttribute("aria-label", "Fechar"); x.textContent = "×"; x.onclick = fechar;
      a.appendChild(x);
    }
    d.body.appendChild(a);
    requestAnimationFrame(function () { requestAnimationFrame(function () { a.classList.add("n-mostra"); }); });
    setTimeout(fechar, ms);
    return a;
  };

  var boasVindas = function () {
    var visto = false;
    try { visto = sessionStorage.getItem("natal-ola") === "1"; sessionStorage.setItem("natal-ola", "1"); } catch (e) {}
    if (visto) return;
    setTimeout(function () {
      aviso("<b>Ho, ho, ho!</b> O clima de Natal chegou ao Primavera Sabor.", "", 6000);
    }, 1400);
  };

  /* retorno visual ao adicionar ao pedido (só observa o carrinho, não muda nada nele) */
  var carrinho = function () {
    var qtd = $("barra-qtd"), barra = $("barra-carrinho");
    if (!qtd || !barra || !window.MutationObserver) return;
    var conta = function () { var m = /\((\d+)/.exec(barra.hidden ? "" : qtd.textContent); return m ? +m[1] : 0; };
    var antes = conta(), ultimo = null;
    var olhar = function () {
      var agora = conta();
      if (agora > antes) {
        barra.classList.remove("n-pulso"); void barra.offsetWidth; barra.classList.add("n-pulso");
        if (ultimo) ultimo.remove();
        ultimo = aviso("Adicionado ao seu pedido", "n-aviso--add", 1800);
      }
      antes = agora;
    };
    new MutationObserver(olhar).observe(qtd, { childList: true, characterData: true, subtree: true });
    new MutationObserver(olhar).observe(barra, { attributes: true, attributeFilter: ["hidden"] });
    d.addEventListener("click", function (e) {
      var p = e.target.closest && e.target.closest(".pedir");
      if (!p) return;
      p.classList.remove("n-ok"); void p.offsetWidth; p.classList.add("n-ok");
    });
  };

  /* títulos e blocos surgem suavemente ao rolar */
  var revelar = function () {
    if (calmo || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("n-visto"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    var alvos = d.querySelectorAll(".cardapio > h2, .sobre h2, .sobre > p, .destaques, .aval__card, .aval__convite, .local__mapa, .n-fim");
    [].forEach.call(alvos, function (a) {
      var r = a.getBoundingClientRect();
      if (r.top < innerHeight) return; /* o que já está na tela fica como está */
      a.classList.add("n-revela"); io.observe(a);
    });
  };

  var iniciar = function () {
    guarda(guirlanda);
    guarda(botoes);
    guarda(ramo);
    guarda(rodape);
    guarda(carrinho);
    guarda(boasVindas);
    setTimeout(function () { guarda(revelar); }, 300);
    var largura = innerWidth;
    addEventListener("resize", function () { /* refaz a guirlanda se a tela girar */
      if (Math.abs(innerWidth - largura) < 40) return;
      largura = innerWidth;
      var g = d.querySelector(".n-guirlanda"); if (g) g.remove();
      guarda(guirlanda);
    });
  };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
