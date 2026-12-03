/* Figuras dos resumos. A arcada e os materiais usam a mesma anatomia do treino. */
function summarySvg(viewBox, label, draw) {
  var id = "summary-visual-" + (++planningGraphicId);
  return '<svg viewBox="' + viewBox + '" role="img" aria-label="' + esc(label) + '">' +
    planningVisualDefs(id) + '<defs><marker id="' + id + '-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto-start-reverse">' +
    '<path d="M0 0 L5 2.5 L0 5Z" fill="#206457"/></marker></defs>' + draw(id) + '</svg>';
}

function summaryPlate(title, art, text, rule) {
  var ruleHTML = rule ? '<dl class="connector-rule"><dt>Quando considerar</dt><dd>' + esc(rule.when) +
    '</dd><dt>Cuidado</dt><dd>' + esc(rule.caution) + '</dd></dl>' : "";
  return '<figure class="summary-plate"><figcaption><strong>' + esc(title) + '</strong></figcaption>' +
    '<div class="summary-plate-art">' + art + '</div>' +
    (text ? '<p>' + esc(text) + '</p>' : "") + ruleHTML + '</figure>';
}

function summaryPlates(plates, columns) {
  return '<div class="summary-plates columns-' + (columns || 2) + '">' + plates.join("") + '</div>';
}

function summaryArrow(path, id, both) {
  var marker = 'url(#' + id + '-arrow)';
  return '<path class="summary-arrow" d="' + path + '" marker-end="' + marker + '"' +
    (both ? ' marker-start="' + marker + '"' : "") + '/>';
}

function summaryPin(x, y, number) {
  return '<g class="summary-pin" transform="translate(' + x + ' ' + y + ')" aria-hidden="true">' +
    '<circle r="9"/><text y=".5">' + number + '</text></g>';
}

function summaryLegend(items) {
  return '<ol class="summary-figure-key">' + items.map(function (item, index) {
    return '<li><span class="summary-key-number" aria-hidden="true">' + (index + 1) + '</span>' +
      '<span><strong>' + esc(item[0]) + '</strong> ' + esc(item[1]) + '</span></li>';
  }).join("") + '</ol>';
}

function summaryPositions(arch) {
  return planningArchPositions(arch).filter(function (point) { return !point.id.endsWith("8"); });
}

function summaryCrown(point, id, extra) {
  return '<g transform="translate(' + point.x + ' ' + point.y + ') rotate(' + point.angle + ') scale(' + point.scale + ')">' +
    planningCrownGraphic(point.type, id) + (extra || "") + '</g>';
}

function summaryArchScene(arch, missing, id, torus) {
  var positions = summaryPositions(arch);
  return planningTissueGraphic(arch, id, torus) + planningEdentulousGraphic(positions, missing, id) +
    positions.filter(function (point) { return !missing.includes(point.id); }).map(function (point) {
      return summaryCrown(point, id);
    }).join("");
}

function summaryKennedyArt(modification) {
  var panels = modification ? [
    ["Classe III sem modificação", ["15", "16"], "Os dois dentes ausentes estão juntos. Há uma única área intercalar."],
    ["Classe III, modificação 1", ["16", "25"], "O espaço do 16 determina a classe. O espaço separado do 25 conta como uma modificação."],
  ] : [
    ["Classe I", ["16", "17", "26", "27"], "Duas extremidades livres, uma de cada lado."],
    ["Classe II", ["16", "17"], "Uma extremidade livre em apenas um lado."],
    ["Classe III", ["15", "16"], "Espaço intercalar, com dentes à frente e atrás."],
    ["Classe IV", ["12", "11", "21", "22"], "Uma única área anterior atravessa a linha média."],
  ];
  return summaryPlates(panels.map(function (panel) {
    var art = summarySvg("24 15 312 270", panel[0] + ". " + panel[2], function (id) {
      return summaryArchScene("upper", panel[1], id) + '<path class="summary-midline" d="M180 24 V274"/>';
    });
    return summaryPlate(panel[0], art, panel[2]);
  }));
}

/* Cortes simplificados. O contorno tracejado registra a posição de referência. */
function summarySectionTooth(id, x, y, scale, ligament) {
  var crown = "M-25 6 Q-28-10-20-18 Q-16-24-8-19 Q0-15 6-20 Q19-28 25-14 Q31-5 25 12 Q20 22 15 28 Q1 35-14 28 Q-23 23-25 6Z";
  var root = "M-17 25 Q-13 36-10 57 Q-8 76-1 82 Q7 84 11 67 L16 28 Q3 31-17 25Z";
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')">' +
    '<path d="' + root + '" fill="#e7caa5" stroke="' + (ligament ? "#547d85" : "#aa8062") + '" stroke-width="' + (ligament ? "4" : "1.4") + '"/>' +
    '<path d="' + crown + '" fill="' + planningPaint(id, "enamel") + '" stroke="#9b7658" stroke-width="1.3"/>' +
    '<path d="M-20-8 Q-13-18-8-13 Q-1-10 6-14 Q14-20 20-13 M-14 14 Q-5 23 10 19" class="summary-glint"/>' +
    '</g>';
}

function summarySectionRidge(id, compressed) {
  var top = compressed ? "M17 116 C56 88 102 86 144 94 C177 102 207 111 239 118 Q276 123 304 130" :
    "M17 116 C56 88 102 86 144 94 C177 99 207 102 239 106 Q276 112 304 125";
  return '<path d="' + top + ' L304 169 H17Z" fill="#e5ba91" stroke="#ba8d6d" stroke-width="1.2"/>' +
    '<path d="' + top + '" stroke="' + planningPaint(id, "ridge") + '" fill="none" stroke-width="13" stroke-linecap="round"/>' +
    '<path d="M31 146 l11 6 m-4-14 l8 5 m13 16 l10-6 m51 1 l10-6 m15 10 l11-6 m14-1 l9 5 m15 4 l9-4 m14 1 l7 6 m17-6 l8-4 m15 8 l10-4 m16 2 l6 6" stroke="#bf9571" stroke-opacity=".55" fill="none"/>';
}

function summaryRemovableBase(id) {
  return '<path d="M104 80 C145 74 191 76 233 80 Q270 83 289 98 L289 110 Q264 112 237 104 Q169 91 113 94Z" fill="' +
    planningPaint(id, "acrylic") + '" stroke="#91445a" stroke-width="1.4"/>' +
    '<path d="M119 84 Q194 75 270 91" class="summary-glint"/>' +
    '<path d="M137 78 Q128 63 132 51 Q137 44 145 48 Q154 44 162 48 Q175 45 177 54 Q177 65 168 78Z M192 79 Q180 64 184 55 Q189 46 197 51 Q205 47 214 51 Q222 48 229 55 Q234 64 225 81Z M241 82 Q232 66 237 58 Q244 53 251 59 Q265 55 270 64 Q271 75 264 86Z" fill="' +
    planningPaint(id, "enamel") + '" stroke="#9b7658" stroke-width="1.25"/>';
}

function summarySagittal(id, mode) {
  var toothSupported = mode === "tooth";
  var raised = mode === "lift";
  var settled = mode === "vertical" || mode === "functional";
  var rotation = raised ? -9 : settled ? 5 : 0;
  var axis = "M107 86 Q91 84 83 73";
  var scene = summarySectionRidge(id, settled) + summarySectionTooth(id, 84, 73, .93, true);
  if (toothSupported) {
    scene += summarySectionTooth(id, 269, 91, .82, true);
    scene += '<g transform="translate(28 9) scale(.78 .95)">' + summaryRemovableBase(id) + '</g>';
    scene += planningMetalArm("M83 70 Q92 72 105 85 M248 90 Q262 86 269 87", 5, id);
    scene += summaryArrow("M84 26 V53 M269 43 V69", id);
  } else {
    if (rotation) scene += '<path class="summary-ghost" d="M104 80 C145 74 191 76 233 80 Q270 83 289 98 L289 110 Q264 112 237 104 Q169 91 113 94Z"/>';
    scene += '<g transform="rotate(' + rotation + ' 108 84)">' + summaryRemovableBase(id) + '</g>' + planningMetalArm(axis, 5, id);
    if (mode === "vertical" || raised) {
      scene += '<circle class="summary-pivot" cx="108" cy="84" r="4.8"/>';
      scene += summaryArrow(raised ? "M289 111 Q302 89 292 63" : "M280 48 Q293 66 291 89", id);
    } else if (mode === "implant") {
      scene += planningMetalSurface("M235 107 H255 L252 152 Q246 158 239 152Z M235 111 L255 111 L255 107Z", id) +
        '<path d="M237 117 l16 4 m-16 3 l16 4 m-16 3 l15 4 m-14 3 l13 4 m-12 3 l11 4" fill="none" stroke="#576c75" stroke-width="1.3"/>' +
        planningMetalSurface("M239 98 H251 L253 109 H237Z", id) + summaryArrow("M245 37 V64", id);
    } else {
      scene += summaryArrow("M199 28 V44 M253 32 V51", id);
    }
  }
  return scene;
}

function summarySupport() {
  return summaryPlates([
    summaryPlate("Dentossuportada", summarySvg("10 18 304 158", "Base intercalar com um pilar em cada extremidade", function (id) {
      return summarySagittal(id, "tooth");
    }), "Os apoios transmitem a carga aos pilares nos dois extremos do espaço."),
    summaryPlate("Dentomucossuportada", summarySvg("10 18 304 158", "Base de extremidade livre apoiada por dente e por mucosa", function (id) {
      return summarySagittal(id, "vertical");
    }), "O dente sustenta o apoio. Atrás dele, a mucosa cede sob a base. O tracejado mostra a posição inicial."),
  ]);
}

function summaryPressure() {
  return summaryPlates(["Base curta", "Base bem estendida"].map(function (title, index) {
    return summaryPlate(title, summarySvg("10 32 304 145", title + " sob a mesma carga", function (id) {
      var start = index ? 79 : 124;
      var end = index ? 263 : 214;
      return summarySectionRidge(id) + '<path d="M' + start + ' 96 Q160 87 ' + end + ' 106" fill="none" stroke="' + planningPaint(id, "acrylic") + '" stroke-width="13" stroke-linecap="round"/>' +
        summaryArrow("M165 40 V77", id) + '<path d="M' + start + ' 105 Q164 98 ' + end + ' 116" fill="none" stroke="#a63e51" stroke-opacity="' +
        (index ? ".42" : ".9") + '" stroke-width="10" stroke-linecap="round"/>';
    }), index ? "A mesma força se distribui numa área maior do rebordo." : "Para a mesma força, a área menor recebe maior pressão média.");
  }));
}

var SUMMARY_FREE_ENDS = ["36", "37", "46", "47"];
var SUMMARY_SADDLE = "M74 140 Q90 137 100 151 Q110 171 110 200 Q113 225 103 240 Q82 251 61 240 Q50 218 55 185 Q58 155 74 140Z";

function summaryFramework(id, bare) {
  var positions = summaryPositions("lower");
  var rightSaddle = '<g>' + (bare ? planningMetalSurface(
    "M65 147 Q91 145 101 168 L107 219 Q101 237 74 235 L59 222Z M67 158 L66 170 L84 170 L83 158Z M65 180 L64 193 L85 193 L84 180Z M63 203 L62 216 L87 218 L86 203Z", id) :
    '<path d="' + SUMMARY_SADDLE + '" fill="' + planningPaint(id, "acrylic") + '" stroke="#924055" stroke-width="1.7"/>' +
    '<path d="M64 161 Q53 211 67 232 Q84 240 101 232" class="summary-glint"/>') +
    planningMetalArm("M100 209 Q110 206 119 204 M107 173 Q106 144 110 130 Q112 118 104 114", 7, id) +
    planningMetalArm("M60 161 Q51 139 62 125 L79 120", 4, id) + '</g>';
  var arch = planningTissueGraphic("lower", id) + planningMetalSurface(PLANNING_CONNECTOR_SHAPES.barra_lingual, id) +
    rightSaddle + '<g transform="translate(360 0) scale(-1 1)">' + rightSaddle + '</g>';
  arch += positions.filter(function (point) { return !bare || !SUMMARY_FREE_ENDS.includes(point.id); }).map(function (point) {
    var extra = "";
    if (["35", "45", "33", "43"].includes(point.id)) {
      extra = '<g transform="scale(' + point.side + ' 1)">' + planningRestGraphic(id, point.id.endsWith("3")) + '</g>';
    }
    return summaryCrown(point, id, extra);
  }).join("");
  return arch + planningMetalArm("M140 132 Q131 108 132 88 M220 132 Q229 108 228 88", 5, id);
}

function summaryComponents(bare) {
  var art = summarySvg("20 18 320 244", bare ? "Armação com grades metálicas de retenção para a resina" : "PPR inferior com componentes localizados por números", function (id) {
    return summaryFramework(id, bare) + (bare ? summaryPin(87, 194, 1) + summaryPin(103, 206, 2) + summaryPin(180, 107, 3) :
      summaryPin(181, 113, 1) + summaryPin(107, 153, 2) + summaryPin(105, 113, 3) +
      summaryPin(56, 137, 4) + summaryPin(222, 87, 5) + summaryPin(56, 219, 6) + summaryPin(284, 193, 7));
  });
  var items = bare ? [
    ["Grade retentiva", "Fica envolvida pela resina da futura base."],
    ["Conector menor", "Liga a grade à barra lingual."],
    ["Conector maior", "Une os lados da armação."],
  ] : [
    ["Conector maior", "A barra lingual une os dois lados da armação."],
    ["Conector menor", "Liga o conjunto do pilar e a base ao conector maior."],
    ["Apoio oclusal", "Assenta no nicho do pilar e recebe carga vertical."],
    ["Retentor direto", "O braço do grampo resiste à remoção da prótese."],
    ["Retentor indireto", "O apoio anterior ajuda a limitar o levantamento das bases."],
    ["Base de resina", "Cobre o rebordo e carrega os dentes artificiais."],
    ["Dente artificial", "Repõe um dente ausente sobre a base."],
  ];
  return '<div class="summary-annotated">' + art + summaryLegend(items) + '</div>';
}

function summaryFulcrum() {
  var panels = [
    ["Classe I · eixo transversal", ["36", "37", "46", "47"], "M100 111 H260", [[100, 111], [260, 111]], "O eixo passa pelos apoios dos dois pilares terminais."],
    ["Classe II · eixo diagonal", ["46", "47"], "M100 111 L283 188", [[100, 111], [283, 188]], "O eixo liga o apoio da extremidade livre ao apoio posterior do lado oposto."],
    ["Classe IV · eixo anterior", ["12", "11", "21", "22"], "M117 82 H243", [[117, 82], [243, 82]], "O eixo ilustrado passa pelos apoios junto ao espaço anterior."],
  ];
  return summaryPlates(panels.map(function (panel, index) {
    var art = summarySvg("24 16 312 264", panel[0] + ". " + panel[4], function (id) {
      return summaryArchScene(index === 2 ? "upper" : "lower", panel[1], id) +
        '<path class="summary-axis" d="' + panel[2] + '"/>' +
        panel[3].map(function (point) {
          return '<circle class="summary-pivot" cx="' + point[0] + '" cy="' + point[1] + '" r="5"/>';
        }).join("");
    });
    return summaryPlate(panel[0], art, panel[4]);
  }), 3);
}

function summaryMovements() {
  var vertical = summarySvg("12 22 300 154", "Corte lateral. Sob carga, a base desce em torno do apoio", function (id) {
    return summarySagittal(id, "vertical");
  });
  var longitudinal = summarySvg("14 20 292 156", "Corte transversal. A base tomba de um lado para o outro ao redor da crista", function (id) {
    var edge = "M86 99 Q107 64 158 64 Q200 63 237 99 L231 114 Q191 78 157 80 Q118 80 93 114Z";
    return '<path d="M38 139 Q75 123 98 102 Q119 76 160 76 Q199 76 228 104 Q245 123 282 139 L282 164 H38Z" fill="#e6ba91" stroke="#b48562"/>' +
      '<path d="M38 139 Q75 123 98 102 Q119 76 160 76 Q199 76 228 104 Q245 123 282 139" fill="none" stroke="' +
      planningPaint(id, "ridge") + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path class="summary-ghost" d="' + edge + '"/><path transform="rotate(12 160 78)" d="' + edge +
      '" fill="' + planningPaint(id, "acrylic") + '" stroke="#93435b" stroke-width="1.8"/>' +
      '<circle class="summary-pivot" cx="160" cy="78" r="5"/>' + summaryArrow("M246 62 Q255 84 248 110", id);
  });
  var horizontal = summarySvg("20 18 320 240", "Vista oclusal. A base gira para o lado em torno do eixo vertical", function (id) {
    return summaryArchScene("lower", SUMMARY_FREE_ENDS, id) + '<path class="summary-ghost" d="' + SUMMARY_SADDLE + '"/>' +
      '<path d="' + SUMMARY_SADDLE + '" transform="rotate(-9 180 140)" fill="' + planningPaint(id, "acrylic") + '" stroke="#93435b" stroke-width="1.6"/>' +
      '<circle class="summary-pivot" cx="180" cy="140" r="5"/>' + summaryArrow("M157 190 Q177 206 203 190", id);
  });
  return summaryPlates([
    summaryPlate("A base afunda ou levanta", vertical, "Vista lateral. A base se aproxima ou se afasta do rebordo ao redor da linha de fulcro."),
    summaryPlate("A base tomba para um lado", longitudinal, "Corte transversal. O giro ocorre ao redor do eixo que acompanha a crista do rebordo."),
    summaryPlate("A prótese gira no plano horizontal", horizontal, "Vista de cima. O ponto marca o eixo vertical ao redor do qual ocorre o giro."),
  ], 3);
}

function summaryIndirect() {
  var art = summarySvg("20 18 320 242", "Linha de fulcro e distância perpendicular até o apoio anterior", function (id) {
    return summaryFramework(id, false) + '<path class="summary-axis" d="M102 113 H258"/>' +
      summaryArrow("M134 86 V108", id, true) + summaryPin(146, 88, 1) + summaryPin(178, 113, 2) +
      summaryArrow("M93 198 Q119 166 98 149", id) + summaryPin(77, 183, 3);
  });
  return '<div class="summary-annotated">' + art + summaryLegend([
    ["Apoio anterior", "Sua distância perpendicular ao eixo aumenta o braço de resistência."],
    ["Linha de fulcro", "Une os apoios principais nesta Classe I."],
    ["Base posterior", "Quando tende a levantar, o apoio anterior se assenta no nicho e se opõe ao giro."],
  ]) + '</div>';
}

function summaryLever() {
  return summaryPlates(["Apoio distal", "Apoio mesial"].map(function (title, index) {
    var pivot = index ? 70 : 104;
    var art = summarySvg("12 18 300 157", title + " em corte lateral, com a extremidade livre à direita", function (id) {
      return summarySectionRidge(id) + summarySectionTooth(id, 87, 69, 1.02, true) + summaryRemovableBase(id) +
        planningMetalArm(index ? "M70 67 Q80 78 98 82 L110 86" : "M105 68 Q101 74 109 83", 5, id) +
        '<path class="summary-axis" d="M' + pivot + ' 25 V49"/>' +
        '<circle class="summary-pivot" cx="' + pivot + '" cy="64" r="5"/>' + summaryArrow("M246 26 V49", id);
    });
    return summaryPlate(title, art, index ? "O fulcro se desloca para a frente do pilar. No RPI, o apoio mesial, a placa e o braço em I atuam em conjunto para reduzir o torque." :
      "O apoio fica do lado da extremidade livre. Sob carga, a rotação de um conjunto rígido pode inclinar o pilar.");
  }));
}

function summaryComponentFunctions() {
  return summaryPlates([
    summaryPlate("Suporte", summarySvg("12 18 300 157", "Corte lateral com setas em direção aos apoios", function (id) {
      return summarySagittal(id, "tooth");
    }), "Resiste à carga que empurra a prótese em direção aos tecidos."),
    summaryPlate("Retenção", summarySvg("12 18 300 157", "Corte lateral com seta de levantamento da base", function (id) {
      return summarySagittal(id, "lift");
    }), "Resiste às forças que tentam levantar ou remover a prótese."),
    summaryPlate("Estabilidade", summarySvg("21 19 318 239", "Vista de cima com uma seta dupla entre os lados da arcada", function (id) {
      return summaryFramework(id, false) + summaryArrow("M122 173 H238", id, true);
    }), "Limita o movimento lateral. O conector rígido ajuda a unir os dois lados."),
  ], 3);
}

function summaryCingulumConnector(id, doubleBar) {
  var arch = summaryArchScene("lower", [], id);
  if (doubleBar) {
    arch += planningMetalSurface(PLANNING_CONNECTOR_SHAPES.barra_lingual, id, "arch-connector") +
      planningMetalArm("M117 97 Q121 121 135 139 M243 97 Q239 121 225 139", 6, id);
  }
  return arch + planningMetalArm("M111 94 Q116 103 123 92 Q139 72 158 69 Q180 65 202 69 Q221 72 237 92 Q244 103 249 94", 6, id) +
    planningMetalSurface("M107 88 Q112 86 116 90 L118 96 Q113 101 108 98 Q105 95 107 88Z M253 88 Q248 86 244 90 L242 96 Q247 101 252 98 Q255 95 253 88Z", id);
}

function summarySwingLockGraphic(id, open) {
  var saddle = '<path d="' + SUMMARY_SADDLE + '" fill="' + planningPaint(id, "acrylic") + '" stroke="#93435b" stroke-width="1.5"/>';
  var arch = planningTissueGraphic("lower", id) + saddle + '<g transform="translate(360 0) scale(-1 1)">' + saddle + '</g>' +
    summaryPositions("lower").map(function (point) { return summaryCrown(point, id); }).join("") +
    planningMetalSurface(PLANNING_CONNECTOR_SHAPES.placa_lingual, id, "arch-connector") +
    planningMetalArm("M58 176 H70 M289 176 H303", 8, id);
  var gate = planningMetalArm("M56 176 C51 148 62 116 83 89 Q121 38 180 40 Q239 38 277 89 C298 116 309 148 304 176", 7, id) +
    planningMetalArm("M116 56 L128 66 M145 45 L150 51 M168 40 L169 46 M192 40 L191 46 M215 45 L210 51 M244 56 L232 66", 4, id);
  return arch + '<g' + (open ? ' transform="rotate(-27 56 176)"' : '') + '>' + gate + '</g>' +
    '<circle cx="56" cy="176" r="6.3" fill="' + planningPaint(id, "metal") + '" stroke="#4b606b" stroke-width="2"/>' +
    '<rect x="298" y="170" width="12" height="12" rx="2.8" fill="' + planningPaint(id, "metal") + '" stroke="#4b606b" stroke-width="2"/>' +
    (open ? summaryArrow("M308 157 Q310 115 288 91", id) : summaryPin(44, 189, 1) + summaryPin(316, 189, 2));
}

function summaryConnectorFigure(arch, connector, label) {
  if (connector === "barra_dupla" || connector === "grampo_continuo") {
    return summarySvg("24 16 312 250", label, function (id) {
      return summaryCingulumConnector(id, connector === "barra_dupla");
    });
  }
  if (connector === "swing_lock") {
    return summarySvg("22 16 316 250", label, function (id) {
      return summarySwingLockGraphic(id, false);
    });
  }
  return summarySvg("24 16 312 270", label, function (id) {
    return planningConnectorGraphic(arch, connector, id);
  });
}

function summaryConnectorGallery(arch, rules) {
  var panels = arch === "upper" ? [
    ["barra_palatina_simples", "Uma barra estreita atravessa o palato. Seu perfil em meia oval dá espessura à região central.", "Barra palatina simples"],
    ["cinta_simples", "Faixa larga que cruza o palato."],
    ["barra_palatina_ap", "Duas barras mais estreitas do que as cintas.", "Barra palatina anteroposterior"],
    ["cinta_ap", "Cintas anterior e posterior com abertura no centro."],
    ["placa_palatina", "Superfície metálica de cobertura mais ampla."],
    ["conector_u", "Ferradura aberta na parte posterior."],
  ] : [
    ["barra_lingual", "Percorre a face interna da arcada, abaixo das margens gengivais."],
    ["placa_lingual", "Sobe em direção às faces linguais dos dentes anteriores."],
    ["barra_sublingual", "Fica mais baixa, na região do assoalho bucal."],
    ["barra_vestibular", "Percorre a face externa da arcada, pelo vestíbulo."],
  ];
  var plates = panels.map(function (panel) {
    var title = panel[2] || planningConnectorLabel({ arch: arch }, panel[0]);
    return summaryPlate(title, summaryConnectorFigure(arch, panel[0], title + ". " + panel[1]), panel[1], rules[panel[0]]);
  });
  if (arch === "lower") {
    [
      ["Barra lingual + grampo contínuo", "A barra inferior fica abaixo da gengiva. A superior acompanha os cíngulos dos dentes anteriores.", "barra_dupla"],
      ["Grampo contínuo", "Uma faixa metálica passa pelos cíngulos, na face interna dos dentes anteriores.", "grampo_continuo"],
    ].forEach(function (panel) {
      plates.push(summaryPlate(panel[0], summaryConnectorFigure(arch, panel[2], panel[0] + ". " + panel[1]), panel[1], rules[panel[2]]));
    });
    [
      ["Swing-Lock fechado", "A barra móvel fica do lado do lábio. A figura marca a dobradiça (1) e a trava (2).", "swing_lock"],
      ["Swing-Lock aberto", "Quando se solta a trava, a barra vestibular gira na dobradiça e se afasta dos dentes."],
    ].forEach(function (panel, index) {
      plates.push(summaryPlate(panel[0], summarySvg("22 -36 316 302", panel[0] + ". " + panel[1], function (id) {
        return summarySwingLockGraphic(id, index === 1);
      }), panel[1], rules[panel[2]]));
    });
  }
  return summaryPlates(plates);
}

function summaryTorus() {
  return summaryPlates([
    summaryPlate("Relevo do tórus", summarySvg("24 16 312 270", "Maxila com uma elevação alongada no centro do palato", function (id) {
      return summaryArchScene("upper", ["16", "17", "26", "27"], id, true) + summaryPin(187, 181, 1);
    }), "A elevação óssea ocupa a região central do palato."),
    summaryPlate("Conector em U", summarySvg("24 16 312 270", "Conector palatino em U contornando o tórus", function (id) {
      return summaryArchScene("upper", ["16", "17", "26", "27"], id, true) +
        planningMetalSurface(PLANNING_CONNECTOR_SHAPES.conector_u, id) + summaryPin(187, 181, 1);
    }), "Neste exemplo, a ferradura contorna o tórus e deixa o centro livre."),
  ]);
}

function summaryRestSeat() {
  return summaryPlates([
    summaryPlate("Nicho na face oclusal", summarySvg("-46 -36 92 77", "Vista de cima. Triângulo arredondado com base na crista marginal e ápice voltado ao centro", function (id) {
      return '<g transform="scale(1.75)">' + planningCrownGraphic("molar", id) + '</g>' +
        '<path d="M-27-9 Q-32 0-27 10 Q-15 7-6 2 Q-2 0-6-3 Q-16-8-27-9Z" fill="#528b80" fill-opacity=".25" stroke="#206457" stroke-width="1.8"/>' +
        summaryArrow("M-44 0 H-31", id);
    }), "A base fica na crista marginal. A ponta arredondada se volta para o centro da coroa."),
    summaryPlate("Apoio assentado", summarySvg("16 16 190 154", "Corte lateral mostrando o apoio encaixado no nicho e a carga em direção à raiz", function (id) {
      return summarySectionTooth(id, 107, 70, 1.14, true) +
        planningMetalArm("M45 82 Q60 48 79 53 Q91 60 104 53", 8, id) +
        summaryArrow("M103 22 V44", id) + summaryArrow("M107 105 V147", id);
    }), "O assoalho côncavo recebe o metal, que transmite a carga em direção ao longo eixo do dente."),
  ]);
}

function summaryRestTypes(prepared) {
  var panels = [
    ["Oclusal", "molar", "M-17-6 Q-19 0-17 6 Q-9 5-4 1 Q-2 0-4-2 Q-10-5-17-6Z",
      "Depressão triangular arredondada junto à crista marginal.", "O metal fica na superfície mastigatória do dente posterior."],
    ["Lingual", "canine", "M-7 8 Q-5 8-2 4 Q0 1 2 4 Q6 8 8 8 L7 11 Q3 11 0 8 Q-3 11-6 11Z",
      "Preparo em V arredondado na região do cíngulo.", "O metal se assenta na face interna do canino, junto ao cíngulo."],
    ["Incisal", "canine", "M-6-14 Q-3-18 1-17 Q4-15 5-13 Q1-10-4-11Z",
      "Chanfro arredondado junto à borda incisal.", "O metal alcança a borda incisal e fica mais distante do centro de rotação."],
  ];
  return summaryPlates(panels.map(function (panel) {
    var description = prepared ? panel[3] : panel[4];
    return summaryPlate(panel[0], summarySvg("-38 -36 76 74", panel[0] + ". " + description, function (id) {
      return '<g transform="scale(1.7)">' + planningCrownGraphic(panel[1], id) +
        (prepared ? '<path d="' + panel[2] + '" fill="#528b80" fill-opacity=".35" stroke="#206457" stroke-width="1.2"/>' :
          planningMetalSurface(panel[2], id)) + '</g>';
    }), description);
  }), 3);
}

function summaryOcclusalRestSeatComparison() {
  var molar = 'M64 38 C75 24 96 17 112 22 C118 24 122 23 128 21 C150 15 177 27 187 44 C195 57 194 69 191 75 C196 82 195 101 185 114 C173 130 152 134 135 128 C126 125 123 126 115 130 C97 137 75 130 64 117 C54 105 52 91 55 80 C57 74 54 72 54 65 C53 56 58 45 64 38Z';
  var molarGrooves = 'M63 75 Q73 72 82 75 Q93 79 105 74 Q115 69 125 76 Q143 84 153 74 Q165 66 183 76 M108 72 Q104 57 113 35 M151 75 Q151 57 166 47 M128 77 Q121 89 127 116 M92 79 Q86 90 94 105';
  var conventional = 'M57 61 Q64 58 80 68 L100 76 Q107 80 99 84 Q75 96 58 94 Q55 92 58 82 Q61 76 57 68 Q55 64 57 61Z';
  var extended = 'M57 61 Q65 55 81 59 Q105 64 124 61 Q138 60 148 67 Q157 76 147 85 Q137 93 119 92 Q95 89 76 95 Q63 99 57 92 Q56 86 59 79 Q61 74 57 68 Q55 64 57 61Z';
  var premolar = 'M31 47 C40 33 58 27 72 31 C90 34 102 47 108 62 C111 69 112 76 111 84 C110 100 101 112 87 120 C74 128 53 124 43 117 C33 110 22 94 22 79 C22 66 25 56 31 47Z';
  var premolarGrooves = 'M34 74 Q43 77 54 73 Q65 70 77 76 Q88 81 102 75 M57 72 Q52 60 58 49 M76 76 Q81 88 74 105';
  var adjacentMolar = 'M122 39 C135 24 154 18 167 22 C172 24 177 23 182 22 C199 19 215 28 222 42 C231 54 231 69 228 76 C233 86 232 100 224 113 C214 128 195 134 182 128 C176 126 173 127 166 129 C152 135 131 131 121 117 C112 105 111 92 112 81 C112 71 110 68 113 58 Q116 48 122 39Z';
  var adjacentMolarGrooves = 'M118 77 Q131 72 146 77 Q158 82 172 75 Q184 68 198 77 Q209 84 222 75 M149 77 Q144 65 148 49 M177 75 Q175 60 186 44 M175 76 Q169 86 174 100 Q179 109 174 118 M201 78 Q204 93 196 103';
  var interproximalSeats = 'M108 81 Q100 78 88 81 Q81 83 85 89 L95 98 Q101 104 105 112 Q109 107 110 99 Q112 92 111 85 Q111 83 108 81Z M115 81 Q123 78 136 81 Q144 83 140 89 L128 98 Q121 104 118 112 Q114 108 113 99 Q111 93 112 85 Q112 83 115 81Z';
  var viewBox = '14 -10 224 177';
  var orientation = '<g text-anchor="middle" fill="#645745" font-size="12" aria-hidden="true">' +
    '<text x="126" y="9">Vestibular</text><text x="126" y="159">Lingual</text></g>';

  function crown(outline, grooves, id) {
    return '<path class="arch-enamel" d="' + outline + '" fill="' + planningPaint(id, "enamel") + '"/>' +
      '<path d="' + grooves + '" fill="none" stroke="#9b7658" stroke-width="1.5" stroke-linecap="round"/>';
  }

  function seat(outline) {
    return '<path d="' + outline + '" fill="#9cbdad" stroke="#206457" stroke-width="2"/>';
  }

  return summaryPlates([
    summaryPlate("Oclusal convencional", summarySvg(viewBox, "Vista oclusal, com vestibular acima. Um nicho arredondado na crista marginal, com a ponta voltada para o centro do molar.", function (id) {
      return crown(molar, molarGrooves, id) + seat(conventional) + orientation;
    }), "Um nicho curto na crista marginal."),
    summaryPlate("Oclusal estendido", summarySvg(viewBox, "Vista oclusal, com vestibular acima. Um nicho que começa na crista marginal mesial e ultrapassa a metade do comprimento de um único molar.", function (id) {
      return crown(molar, molarGrooves, id) + seat(extended) +
        '<path d="M154 80 V140 M56 97 V140 M87 59 H208 M88 94 H208" fill="none" stroke="#705c49" stroke-width="1.2" stroke-dasharray="2 3"/>' +
        '<path d="M56 137 V145 M56 141 H154 M154 137 V145 M204 59 H212 M208 59 V94 M204 94 H212" fill="none" stroke="#705c49" stroke-width="1.3"/>' + orientation;
    }), "Um único molar. Mais de ½ no sentido mesiodistal, cerca de ⅓ no vestibulolingual e pelo menos 1,0 mm de metal."),
    summaryPlate("Oclusais interproximais", summarySvg(viewBox, "Vista oclusal, com vestibular acima. Cada dente tem um nicho. O tracejado marca a união metálica pelo lado lingual e o ponto escuro marca o contato preservado.", function (id) {
      return crown(premolar, premolarGrooves, id) + crown(adjacentMolar, adjacentMolarGrooves, id) +
        '<path d="M104 104 Q112 109 119 104 Q119 113 116 121 Q112 130 108 121 Q107 113 104 104Z" fill="#e1e8e8" stroke="#395d6b" stroke-width="2" stroke-dasharray="3 2"/>' +
        seat(interproximalSeats) + '<circle cx="111" cy="72" r="4" fill="#292319" stroke="#fff9e9" stroke-width="1.5"/>' + orientation;
    }), "Dois dentes vizinhos, um nicho em cada. Os apoios metálicos se unem pelo lado lingual com o ponto de contato preservado."),
  ], 3);
}

function summaryRestSeatAngle() {
  return summaryPlates([true, false].map(function (axial) {
    var title = axial ? "Menor que 90°" : "Maior que 90°";
    var description = axial ? "O assoalho desce para dentro da crista. A carga segue em direção à raiz." :
      "O assoalho desce para a crista. O apoio tende a deslizar para fora e surge uma força lateral no dente.";
    var art = summarySvg("18 5 188 151", title + ". " + description, function (id) {
      var contact = axial ? "M67 58 Q88 66 111 67 Q121 67 129 58" : "M67 58 Q100 46 129 43";
      return '<path d="M83 89 Q93 98 99 117 Q107 147 119 146 Q130 146 132 121 L143 88Z" fill="#e7caa5" stroke="#aa8062" stroke-width="1.4"/>' +
        '<path d="' + contact + ' Q142 29 163 42 Q177 54 169 76 Q163 95 143 99 Q125 104 106 103 Q82 100 72 82 Q66 72 67 58Z" fill="' + planningPaint(id, "enamel") + '" stroke="#9b7658" stroke-width="1.5"/>' +
        planningMetalArm("M67 113 V62 Q67 55 72 55 " + (axial ? "Q104 66 124 61" : "Q101 45 125 40"), 8, id) +
        '<path d="' + (axial ? "M80 62 Q78 71 71 74" : "M82 52 Q86 69 71 77") + '" fill="none" stroke="#206457" stroke-width="1.6"/>' +
        '<text x="37" y="90" fill="#206457" font-size="12" font-weight="700">' + (axial ? "&lt;90°" : "&gt;90°") + '</text>' +
        summaryArrow("M107 17 V44", id) +
        (axial ? summaryArrow("M114 83 V131", id) : summaryArrow("M89 40 L51 53", id) + summaryArrow("M117 83 H156", id));
    });
    return summaryPlate(title, art, description);
  }));
}

function summaryClaspParts(kind) {
  var rpi = kind === "rpi";
  var art = summarySvg("14 16 190 113", rpi ? "RPI em vista oclusal, com mesial à esquerda e distal à direita" : "Conjunto circunferencial em vista oclusal", function (id) {
    return planningDirectGraphic(kind, id) +
      (rpi ? summaryPin(65, 80, 1) + summaryPin(154, 75, 2) + summaryPin(97, 25, 3) :
        summaryPin(64, 81, 1) + summaryPin(156, 109, 2) + summaryPin(77, 44, 3) + summaryPin(124, 96, 4));
  });
  return '<div class="summary-annotated">' + art + summaryLegend(rpi ? [
    ["Apoio mesial", "Fica na extremidade do pilar voltada para a frente da arcada."],
    ["Placa proximal distal", "Contata o plano-guia junto à base de extremidade livre."],
    ["Braço em I", "Aproxima-se pelo lado gengival da face vestibular e toca a área retentiva pela ponta."],
  ] : [
    ["Apoio", "Assenta em um nicho para limitar o movimento em direção à gengiva."],
    ["Conector menor", "Liga o conjunto à armação."],
    ["Braço retentivo", "Sua ponta flexível alcança a região retentiva."],
    ["Braço recíproco", "O braço rígido, do lado oposto, contrabalança a força do retentivo durante a inserção e a remoção."],
  ]) + '</div>';
}

function summaryClaspGallery() {
  var panels = [
    ["circunferencial", "O braço sai de perto da superfície oclusal e abraça a coroa."],
    ["barra_i", "A ponta do braço em barra chega à face vestibular pelo lado gengival."],
    ["rpi", "Apoio mesial, placa proximal e ponta em I."],
    ["rpa", "Apoio mesial e placa proximal, com um braço circunferencial de Akers."],
    ["combinado", "O braço retentivo de fio é mais fino. Os demais componentes são fundidos."],
    ["encaixe", "Duas peças se unem por dentro do contorno da coroa."],
  ];
  return summaryPlates(panels.map(function (panel) {
    var title = planningOptionLabel("direct", panel[0]);
    if (panel[0] === "barra_i") title = "Grampo de barra em I";
    return summaryPlate(title, summarySvg("14 16 190 113", title + ". " + panel[1], function (id) {
      return planningDirectGraphic(panel[0], id);
    }), panel[1]);
  }));
}

function summarySurvey() {
  var art = summarySvg("10 7 300 174", "Delineador paralelo à via de inserção e em contato com a maior convexidade do pilar", function (id) {
    return '<path d="M39 152 H275 L284 167 H36Z" fill="#e4cdbb" stroke="#ad947e"/>' +
      summarySectionTooth(id, 123, 76, 1.05, false) +
      '<path d="M151 78 Q149 96 139 105 L151 104Z" fill="#78b6a7" stroke="#206457" stroke-width="1"/>' +
      '<path class="summary-axis" d="M86 78 Q122 87 151 78"/>' +
      planningMetalArm("M238 154 V20 H151 V105", 6, id) +
      summaryArrow("M191 28 V91", id) + summaryPin(190, 20, 1) + summaryPin(84, 78, 2) +
      summaryPin(165, 102, 3);
  });
  return '<div class="summary-annotated">' + art + summaryLegend([
    ["Via de inserção", "A haste do delineador indica a direção escolhida em relação ao modelo."],
    ["Equador protético", "Marca o maior contorno da coroa para essa direção."],
    ["Área retentiva", "A região abaixo da linha, do lado do braço retentivo, pode receber a ponta flexível."],
  ]) + '</div>';
}

function summaryGuidePlane() {
  return summaryPlates([
    summaryPlate("Superfície proximal", summarySvg("12 14 290 160", "Faces proximais de dois dentes em torno de um espaço protético", function (id) {
      return summarySectionRidge(id) + summarySectionTooth(id, 75, 68, .9, true) + summarySectionTooth(id, 245, 68, .9, true) +
        '<path d="M98 55 L98 92 M222 55 L222 92" class="summary-axis"/>' +
        summaryArrow("M159 22 V77", id);
    }), "As faces que limitam o espaço orientam o assentamento da prótese."),
    summaryPlate("Contato da placa", summarySvg("12 14 290 160", "Placas proximais assentadas e unidas pelo componente metálico", function (id) {
      return summarySectionRidge(id) + summarySectionTooth(id, 75, 68, .9, true) + summarySectionTooth(id, 245, 68, .9, true) +
        planningMetalArm("M98 59 V92 Q112 97 159 101 Q203 97 222 92 V59", 7, id);
    }), "A placa ou o conector menor contata o plano-guia e ajuda a estabilizar o conjunto."),
  ]);
}

function summaryMinorConnectors() {
  var union = summarySvg("22 17 316 243", "A seta liga a base posterior ao conector maior, passando pelo conector menor", function (id) {
    return summaryFramework(id, false) +
      '<path d="M100 209 Q110 206 119 204" fill="none" stroke="#206457" stroke-width="7" stroke-linecap="round"/>' +
      summaryArrow("M82 218 Q100 222 122 207", id) +
      summaryPin(80, 230, 1) + summaryPin(107, 194, 2) + summaryPin(130, 169, 3);
  });
  var guide = summarySvg("17 19 292 158", "A placa do conector menor encosta na face proximal preparada e limita o deslocamento lateral", function (id) {
    return summarySectionRidge(id) + summarySectionTooth(id, 112, 70, 1.02, true) +
      planningMetalArm("M142 58 V89 Q154 95 185 96 L255 103", 9, id) +
      '<path d="M137 59 V83" fill="none" stroke="#206457" stroke-width="3" stroke-linecap="round"/>' +
      summaryArrow("M237 65 H154", id) + summaryPin(139, 47, 1);
  });
  var lattice = summarySvg("16 18 288 151", "À esquerda, grade metálica com aberturas. À direita, resina envolvendo a grade e preenchendo as aberturas", function (id) {
    var grid = "M0 12 Q39 0 78 11 L81 80 Q42 93 0 77Z M10 17 Q22 12 34 13 L34 30 H10Z M44 13 Q59 11 68 17 L70 30 H44Z M10 40 H34 V54 H10Z M44 40 H70 V54 H44Z M10 64 H34 V77 L10 74Z M44 64 H70 V75 L44 79Z";
    var exposed = '<g transform="translate(40 35)">' + planningMetalSurface(grid, id) + '</g>';
    var embedded = '<g transform="translate(201 35)"><path d="M-10 9 Q37-7 85 6 Q95 42 89 86 Q43 106-12 85Z" fill="' +
      planningPaint(id, "acrylic") + '" stroke="#93435b" stroke-width="1.7"/>' +
      planningMetalSurface(grid, id) + '<path d="M-7 10 Q37-4 82 8 Q91 41 86 82 Q45 101-9 82Z" fill="#d8758c" fill-opacity=".45"/>' +
      '<path d="M-4 17 Q-8 39-5 68 M83 19 Q88 43 83 73" class="summary-glint"/></g>';
    return exposed + summaryArrow("M136 77 H181", id) + embedded +
      '<g fill="#2c3f37" font-size="11" font-weight="700" text-anchor="middle"><text x="81" y="150">Grade exposta</text><text x="242" y="150">Grade na resina</text></g>';
  });
  var crossing = summarySvg("15 10 290 166", "Vista de cima com o conector menor cruzando a margem gengival e se unindo à barra em ângulo próximo de 90 graus", function (id) {
    return '<path d="M25 66 Q156 53 295 66 L295 139 Q150 153 25 139Z" fill="' +
      planningPaint(id, "ridge") + '" stroke="#a75a50"/>' +
      '<g transform="translate(158 46) scale(1.68)">' + planningCrownGraphic("premolar", id) + '</g>' +
      '<path d="M34 82 H286" class="summary-midline"/>' +
      planningMetalSurface("M35 136 H147 Q153 136 153 129 V64 Q153 58 158 58 Q163 58 163 64 V129 Q163 136 170 136 H284 Q292 136 292 143 Q292 150 284 150 H35 Q28 150 28 143 Q28 136 35 136Z", id) +
      '<path d="M174 126 H188 V140" fill="none" stroke="#206457" stroke-width="2"/>' +
      '<text x="199" y="124" fill="#16584c" font-size="13" font-weight="800">≈ 90°</text>' + summaryPin(143, 82, 1);
  });
  var relief = summarySvg("16 17 292 154", "Corte mostrando um espaço de alívio entre a face interna do metal e a gengiva", function (id) {
    var gum = "M28 107 Q96 79 144 104 Q196 126 282 113";
    return '<path d="' + gum + ' L282 157 H28Z" fill="#e5ba91" stroke="#ba8d6d"/>' +
      '<path d="' + gum + '" stroke="' + planningPaint(id, "ridge") + '" fill="none" stroke-width="13" stroke-linecap="round"/>' +
      summarySectionTooth(id, 75, 56, .84, true) +
      planningMetalArm("M88 56 Q114 52 133 63 Q189 96 266 89", 10, id) +
      '<path d="M133 72 Q177 97 222 99 Q176 113 133 97Z" fill="#6aab9f" fill-opacity=".46"/>' +
      '<path d="M151 83 H159 M155 83 V96 M151 96 H159" fill="none" stroke="#206457" stroke-width="1.8"/>' + summaryPin(181, 99, 1);
  });
  return summaryPlates([
    summaryPlate("Une e transmite forças", union, "A carga passa da base (1) pelo conector menor (2) e chega ao conector maior (3). A armação rígida ajuda a distribuí-la aos pontos de suporte."),
    summaryPlate("Estabiliza no plano-guia", guide, "O plano-guia é a face preparada do dente (1). O metal encosta nessa face e ajuda a resistir ao movimento lateral indicado pela seta."),
    summaryPlate("Prende a base de resina", lattice, "A resina passa pelas aberturas e envolve a grade. Depois de endurecer, fica presa mecanicamente à armação."),
    summaryPlate("Cruza a gengiva a quase 90°", crossing, "O metal atravessa a margem gengival (1) pelo caminho curto e se une ao conector maior em ângulo próximo de 90°. A junção tem contorno arredondado."),
    summaryPlate("Deixa alívio sobre a gengiva", relief, "No corte, a área verde (1) mostra a folga sob o metal onde ele cruza a gengiva. A folga evita que a armação pressione o tecido."),
  ]);
}

function summaryBaseOptions() {
  return summaryPlates([
    summaryPlate("Base de resina", summarySvg("16 16 188 112", "Base rosada de resina com dentes artificiais", function (id) {
      return planningBaseGraphic("resina", id);
    }), "A resina sustenta os dentes artificiais e pode receber um reembasamento quando indicado."),
    summaryPlate("Base metálica", summarySvg("16 16 188 112", "Base metálica polida com dentes artificiais", function (id) {
      return planningBaseGraphic("metal", id);
    }), "O metal forma uma base rígida e fina. Compare o material da superfície que se apoia nos tecidos."),
  ]);
}

function summaryReline() {
  var base = "M60 91 Q159 50 257 91 L257 105 Q158 69 60 105Z";
  var ridge = "M66 127 Q160 86 254 127";
  return summaryPlates(["Perda de adaptação", "Reembasamento"].map(function (title, index) {
    return summaryPlate(title, summarySvg("20 32 280 142", title + " em corte transversal de uma base protética", function (id) {
      return '<path d="' + ridge + ' L254 162 H66Z" fill="#e5ba91" stroke="#ba8d6d"/>' +
        '<path d="' + ridge + '" stroke="' + planningPaint(id, "ridge") + '" fill="none" stroke-width="11"/>' +
        '<path d="' + base + '" fill="' + planningPaint(id, "acrylic") + '" stroke="#93435b"/>' +
        (index ? '<path d="M61 104 Q158 69 256 104 L254 124 Q160 86 66 124Z" fill="#ce7690" stroke="#a55870"/>' :
          summaryArrow("M159 88 V100", id, true));
    }), index ? "Uma camada na superfície interna volta a adaptar a base ao rebordo." :
      "A alteração do rebordo deixa um espaço entre mucosa e base, que perde contato.");
  }));
}

function summaryTrays() {
  return summaryPlates(["Moldeira de estoque", "Moldeira individual"].map(function (title, index) {
    var art = summarySvg("16 2 328 287", title + " superior sobre o contorno do rebordo", function (id) {
      var tint = index ? "#709b93" : "#929eaa";
      return '<path d="M168 30 L165 5 Q180-1 195 5 L192 31Z" fill="' + tint + '" stroke="#536d6b" stroke-width="2"/>' +
        '<g transform="' + (index ? "translate(5 5) scale(.972 .98)" : "translate(-9 -2) scale(1.05 1.02)") + '">' +
        '<path d="' + PLANNING_TISSUE.upper.outline + '" fill="' + tint + '" stroke="#536d6b" stroke-width="3"/></g>' +
        '<g transform="' + (index ? "translate(15 13) scale(.918)" : "translate(32 22) scale(.82)") + '">' +
        planningTissueGraphic("upper", id) + '</g>' +
        summaryArrow(index ? "M273 76 L284 68" : "M267 91 L294 71", id, true);
    });
    return summaryPlate(title, art, index ? "Confeccionada no modelo. A borda e o alívio podem ser ajustados à anatomia." :
      "Pré-fabricada. O tamanho escolhido deixa espaço para o material de moldagem.");
  }));
}

function summaryFunctionalImpression() {
  return summaryPlates(["Registro anatômico", "Registro funcional"].map(function (title, index) {
    var position = index ? "M115 86 Q181 94 231 109 Q264 118 286 117" : "M115 86 Q181 90 231 99 Q264 108 286 114";
    var art = summarySvg("12 18 300 159", title + " em corte lateral", function (id) {
      return summarySectionRidge(id, index === 1) + summarySectionTooth(id, 83, 73, .86, true) +
        (index ? '<path class="summary-ghost" d="M115 91 Q181 95 231 104 Q264 113 286 119"/>' : "") +
        '<path d="' + position + '" fill="none" stroke="#579d91" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="' + position + '" transform="translate(0 -5)" fill="none" stroke="#405d63" stroke-width="4" stroke-linecap="round"/>' +
        (index ? summaryArrow("M202 45 V77 M249 55 V87", id) : "");
    });
    return summaryPlate(title, art, index ? "Em uma extremidade livre, a técnica registra o rebordo em condição controlada de pressão." :
      "O material registra a forma do rebordo com mínima deformação dos tecidos.");
  }));
}

function summaryAlteredCast() {
  return summaryPlates(["Modelo original", "Recorte posterior", "Novo registro"].map(function (title, index) {
    var art = summarySvg("14 30 296 142", title + " na técnica do modelo alterado", function (id) {
      var distal = "M135 114 Q193 117 258 134 L287 142 V161 H135Z";
      return '<path d="M29 124 L129 114 L136 119 V161 H29Z" fill="#ead6bb" stroke="#a68d75" stroke-width="1.5"/>' +
        summarySectionTooth(id, 82, 85, .67, false) +
        (index === 1 ? '<path class="summary-ghost" d="' + distal + '"/>' + summaryArrow("M208 124 V88", id) :
          '<path d="' + distal + '" fill="' + (index ? "#8fc1b5" : "#ead6bb") + '" stroke="' + (index ? "#527e75" : "#a68d75") + '" stroke-width="1.5"/>') +
        (index === 2 ? planningMetalArm("M80 73 Q113 92 148 104 L253 123", 5, id) : '<path class="summary-axis" d="M135 108 V163"/>');
    });
    var captions = ["A linha separa o segmento dentado do rebordo que será substituído.",
      "Remove-se a porção desdentada do modelo de trabalho. A referência dentária é preservada.",
      "O segmento é vazado a partir da moldagem funcional, com a armação posicionada."];
    return summaryPlate(title, art, captions[index]);
  }), 3);
}

function summaryFabrication() {
  var panels = [
    ["Padrão em cera", "Planeja-se em cera a forma que será reproduzida na fundição."],
    ["Armação metálica", "A grade fica visível antes da união com a resina e os dentes artificiais."],
    ["Prótese final", "A resina envolve a grade e prende os dentes artificiais à armação."],
  ];
  return summaryPlates(panels.map(function (panel, index) {
    return summaryPlate(panel[0], summarySvg("23 20 314 242", panel[0] + ". " + panel[1], function (id) {
      if (index === 0) {
        return '<g class="summary-wax">' + summaryFramework(id, true) + '</g>';
      }
      return summaryFramework(id, index === 1);
    }), panel[1]);
  }), 3);
}

function summaryPressureIndicator() {
  return summaryPlates(["Pasta aplicada", "Área de pressão"].map(function (title, index) {
    var surface = "M55 81 C60 49 103 37 162 43 Q231 47 260 70 Q281 102 244 124 Q191 148 111 132 Q55 120 55 81Z";
    return summaryPlate(title, summarySvg("36 21 250 135", title + " na superfície interna de uma base de resina", function (id) {
      return '<path d="' + surface + '" fill="' + planningPaint(id, "acrylic") + '" stroke="#8e4355" stroke-width="2"/>' +
        '<path d="M68 81 Q74 55 119 53 Q163 46 210 61 Q248 65 253 84 Q263 102 229 120 Q159 141 91 116 Q67 105 68 81Z" fill="#fff4de" stroke="#d7bea8"/>' +
        '<path d="M87 74 Q146 48 217 76 M80 87 Q151 65 235 87 M90 99 Q155 87 230 100 M108 111 Q157 102 205 112" fill="none" stroke="#d8bca7" stroke-width="2"/>' +
        (index ? '<ellipse cx="209" cy="86" rx="18" ry="10" transform="rotate(14 209 86)" fill="#bd6277" stroke="#8e4355"/>' + summaryArrow("M197 27 L207 70", id) : "");
    }), index ? "Depois do assentamento, o ponto onde a pasta foi removida revela contato concentrado." :
      "Uma película na superfície interna registra o contato durante o assentamento.");
  }));
}

function summaryOcclusalCheck() {
  return summaryPlates([
    summaryPlate("Marcas do papel", summarySvg("18 13 275 142", "Três coroas oclusais com pequenas marcas azuis de contato", function (id) {
      return '<path d="M37 102 Q22 73 52 49 Q85 30 143 42 Q198 40 249 56 Q273 67 272 93 Q263 122 211 126 H91 Q49 124 37 102Z" fill="' +
        planningPaint(id, "gum") + '" stroke="#b27067"/>' +
        '<g transform="translate(78 83) rotate(-10) scale(1.65)">' + planningCrownGraphic("premolar", id) + '</g>' +
        '<g transform="translate(146 80) rotate(4) scale(1.65)">' + planningCrownGraphic("molar", id) + '</g>' +
        '<g transform="translate(220 86) rotate(13) scale(1.65)">' + planningCrownGraphic("molar", id) + '</g>' +
        '<g fill="#365d97" stroke="#24416d"><ellipse cx="76" cy="82" rx="4.5" ry="3"/><ellipse cx="145" cy="74" rx="5" ry="3"/><ellipse cx="216" cy="91" rx="7" ry="4"/></g>' +
        summaryArrow("M221 31 L217 81", id);
    }), "A marca indica onde houve contato. Interprete-a com a estabilidade da prótese e com a sequência de fechamento."),
    summaryPlate("Base assentada", summarySvg("10 20 304 156", "Corte lateral com a base assentada antes da análise dos contatos", function (id) {
      return summarySagittal(id, "tooth");
    }), "Confira o assentamento da base e dos apoios antes de avaliar a oclusão."),
  ]);
}

function summaryCompleteDenture() {
  return summarySvg("24 16 312 270", "Prótese total superior com base de resina e dentes artificiais", function (id) {
    return '<path class="arch-tissue-shadow" d="' + PLANNING_TISSUE.upper.outline + '" transform="translate(0 5)"/>' +
      '<path d="' + PLANNING_TISSUE.upper.outline + '" fill="' + planningPaint(id, "acrylic") + '" stroke="#93435b" stroke-width="2"/>' +
      '<path d="' + PLANNING_TISSUE.upper.border + '" class="summary-glint"/>' +
      summaryPositions("upper").map(function (point) { return summaryCrown(point, id); }).join("");
  });
}

function summaryPprVsPt() {
  return summaryPlates([
    summaryPlate("Prótese parcial removível", summarySvg("24 16 312 250", "Mandíbula parcialmente desdentada restaurada por uma PPR bilateral", function (id) {
      return summaryFramework(id, false);
    }), "Repõe dentes ausentes em uma arcada que ainda tem dentes naturais."),
    summaryPlate("Prótese total", summaryCompleteDenture(), "Repõe toda a dentição da arcada. Na prótese total convencional, a base se apoia nos tecidos do rebordo."),
  ]);
}

function summaryArticulator() {
  var art = summarySvg("16 14 292 180", "Dois modelos montados em um articulador, com a relação entre eles indicada por um registro interposto", function (id) {
    return planningMetalArm("M49 168 H271 M49 168 V50 L72 30 H252 M59 154 H260 M59 144 H257", 8, id) +
      '<circle cx="49" cy="47" r="10" fill="' + planningPaint(id, "metal") + '" stroke="#4b606b" stroke-width="2"/>' +
      '<path d="M93 43 H223 Q244 48 243 70 Q217 93 167 91 Q111 94 86 71 Q80 58 93 43Z M95 134 H223 Q241 123 235 111 Q204 96 165 101 Q113 96 84 114 Q81 125 95 134Z" fill="#e6ccac" stroke="#a7896c" stroke-width="1.4"/>' +
      '<path d="M101 96 Q162 104 224 94" fill="none" stroke="#b65d76" stroke-width="7" stroke-linecap="round"/>' +
      summaryPin(50, 47, 1) + summaryPin(168, 98, 2);
  });
  return '<div class="summary-annotated">' + art + summaryLegend([
    ["Articulador", "Mantém os modelos superior e inferior na relação registrada."],
    ["Registro intermaxilar", "Transfere ao aparelho a relação obtida na clínica."],
  ]) + '</div>';
}

function summaryLingualSpacing() {
  var art = summarySvg("14 12 292 168", "Corte da região lingual. A barra com perfil de meia pera fica abaixo da gengiva e acima do assoalho", function (id) {
    return '<path d="M22 103 Q90 74 137 83 Q158 89 170 123 Q183 147 211 147 H286 V170 H22Z" fill="#e5ba91" stroke="#ba8d6d"/>' +
      '<path d="M22 103 Q90 74 137 83 Q158 89 170 123 Q183 147 211 147 H286" fill="none" stroke="' +
      planningPaint(id, "ridge") + '" stroke-width="12" stroke-linecap="round"/>' + summarySectionTooth(id, 111, 62, 1, true) +
      planningMetalSurface("M168 113 Q175 115 184 128 Q187 137 177 139 Q169 135 168 113Z", id) +
      summaryArrow("M203 85 V113", id, true) + summaryPin(216, 98, 1) +
      summaryPin(190, 128, 2) + summaryPin(239, 147, 3);
  });
  return '<div class="summary-annotated">' + art + summaryLegend([
    ["Margem gengival", "A borda superior da barra deve ficar afastada da gengiva."],
    ["Barra em meia pera", "O corte mostra a borda superior afilada e o volume maior na borda inferior."],
    ["Assoalho bucal", "O espaço para a barra é avaliado com os tecidos em função."],
  ]) + '</div>';
}

function summaryBlockout() {
  return summaryPlates(["Bloqueio", "Alívio"].map(function (title, index) {
    return summaryPlate(title, summarySvg("18 16 285 158", title + " em corte lateral", function (id) {
      return summarySectionRidge(id) + summarySectionTooth(id, 120, 72, 1, false) +
        (index ? '<path d="M161 94 Q209 99 264 113" fill="none" stroke="#71a89d" stroke-width="7"/>' +
          planningMetalArm("M160 85 Q211 90 264 104", 6, id) + summaryArrow("M231 60 V92", id) :
          '<path d="M147 68 Q146 85 133 99 L147 98Z" fill="#71a89d" stroke="#206457"/>' +
          '<path class="summary-axis" d="M147 55 V106"/>' + summaryArrow("M169 34 V84", id));
    }), index ? "Uma camada espaçadora cria folga entre o metal e a superfície que ele não deve comprimir." :
      "A cera preenche a concavidade que prenderia uma parte rígida durante a inserção.");
  }));
}

function summaryEdentulous(arch) {
  var upper = arch === "upper";
  var art = summarySvg("22 15 316 272", upper ? "Maxila edêntula com regiões anatômicas marcadas" : "Mandíbula edêntula com regiões anatômicas marcadas", function (id) {
    return planningTissueGraphic(arch, id) + (upper ?
      '<path class="summary-axis" d="M79 252 Q176 266 282 252"/>' +
      summaryPin(178, 154, 1) + summaryPin(70, 242, 2) + summaryPin(183, 254, 3) :
      summaryPin(79, 228, 1) + summaryPin(66, 174, 2) + summaryPin(180, 106, 3));
  });
  return '<div class="summary-annotated">' + art + summaryLegend(upper ? [
    ["Palato duro", "Parte da área recoberta pela base superior."],
    ["Região da tuberosidade", "Relevo na porção posterior de cada lado da maxila."],
    ["Término posterior", "A linha ilustra a região do selamento posterior, determinada no exame clínico."],
  ] : [
    ["Região retromolar", "Referência posterior para a extensão da base inferior."],
    ["Região vestibular posterior", "Ajuda a localizar as áreas laterais de suporte e as bordas da base."],
    ["Assoalho da boca", "Os movimentos da língua e do assoalho condicionam a borda lingual."],
  ]) + '</div>';
}

function summaryWaxRims() {
  return summaryPlates(["Superior", "Inferior"].map(function (title, index) {
    return summaryPlate(title, summarySvg("24 14 312 272", "Plano de orientação " + title.toLowerCase() + " com rolete de cera sobre base de prova", function (id) {
      var arch = index ? "lower" : "upper";
      return planningTissueGraphic(arch, id) +
        '<path d="' + PLANNING_TISSUE[arch].outline + '" fill="#bd5a72" fill-opacity=".24" stroke="#93435b" stroke-width="1.8"/>' +
        '<path d="' + PLANNING_TISSUE[arch].ridge + '" transform="translate(0 3)" fill="none" stroke="#81354d" stroke-width="27" stroke-linecap="round"/>' +
        '<path d="' + PLANNING_TISSUE[arch].ridge + '" fill="none" stroke="' + planningPaint(id, "acrylic") + '" stroke-width="25" stroke-linecap="round"/>' +
        '<path d="' + PLANNING_TISSUE[arch].ridge + '" class="summary-glint"/>';
    }), "O rolete de cera segue a arcada sobre uma base de prova adaptada ao modelo.");
  }));
}

var SUMMARY_DIAGRAMS = {
  kennedy: function () { return summaryKennedyArt(false); },
  modifications: function () { return summaryKennedyArt(true); },
  support: summarySupport,
  pressure: summaryPressure,
  movements: summaryMovements,
  fulcrum: summaryFulcrum,
  lever: summaryLever,
  components: function () { return summaryComponents(false); },
  "component-functions": summaryComponentFunctions,
  framework: function () { return summaryComponents(true); },
  indirect: summaryIndirect,
  "connectors-upper": function (block) { return summaryConnectorGallery("upper", block.rules || {}); },
  "connectors-lower": function (block) { return summaryConnectorGallery("lower", block.rules || {}); },
  "lingual-spacing": summaryLingualSpacing,
  torus: summaryTorus,
  "rest-seat": summaryRestSeat,
  "rest-seat-types": function () { return summaryRestTypes(true); },
  "occlusal-rest-seat-comparison": summaryOcclusalRestSeatComparison,
  "rest-seat-angle": summaryRestSeatAngle,
  "rest-types": function () { return summaryRestTypes(false); },
  "clasp-parts": function () { return summaryClaspParts("circunferencial"); },
  "clasp-types": summaryClaspGallery,
  rpi: function () { return summaryClaspParts("rpi"); },
  survey: summarySurvey,
  "guide-plane": summaryGuidePlane,
  "minor-connectors": summaryMinorConnectors,
  blockout: summaryBlockout,
  bases: summaryBaseOptions,
  reline: summaryReline,
  trays: summaryTrays,
  "functional-impression": summaryFunctionalImpression,
  "altered-cast": summaryAlteredCast,
  fabrication: summaryFabrication,
  "pressure-indicator": summaryPressureIndicator,
  "occlusal-check": summaryOcclusalCheck,
  "ppr-vs-pt": summaryPprVsPt,
  "pt-denture": summaryCompleteDenture,
  "pt-maxilla": function () { return summaryEdentulous("upper"); },
  "pt-mandible": function () { return summaryEdentulous("lower"); },
  "wax-rims": summaryWaxRims,
  articulator: summaryArticulator,
  implant: function () {
    return summarySvg("12 24 300 150", "Um implante posterior acrescenta um ponto de suporte sob a base", function (id) {
      return summarySagittal(id, "implant") + summaryPin(264, 139, 1);
    }) + summaryLegend([["Implante", "Quando planejado para suporte, acrescenta um ponto de apoio posterior sob a base."]]);
  },
};

function renderSummaryDiagram(block) {
  var draw = SUMMARY_DIAGRAMS[block.name];
  return draw ? draw(block) : "";
}
