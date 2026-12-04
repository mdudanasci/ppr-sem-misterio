/* Occlusal illustrations for the planning exercise. The front of each arch is at the top. */
var planningGraphicId = 0;

var PLANNING_CROWNS = {
  central: {
    outline: "M-13-9 Q-14-16-7-16 Q0-15 8-16 Q14-16 14-9 L11 3 Q8 12 1 14 Q-7 13-10 6Z",
    relief: "M-9-11 Q0-9 10-12 L7-1 Q3 7 0 7 Q-3 6-6 2Z",
    groove: "M-9-8 Q-6 1-3 4 M10-8 Q7 1 4 4",
    cusp: "M-9-12 Q-2-11 8-13 M-3 6 Q0 3 4 6",
  },
  lateral: {
    outline: "M-11-9 Q-12-14-5-15 Q1-15 7-14 Q13-13 12-6 L9 4 Q6 11 0 13 Q-7 11-9 2Z",
    relief: "M-7-10 Q0-9 8-10 Q7 0 2 6 Q-4 7-7-10Z",
    groove: "M-7-6 Q-6 1-2 4 M7-7 Q6 1 3 4",
    cusp: "M-8-12 Q-1-11 7-12 M-3 7 Q0 4 3 7",
  },
  canine: {
    outline: "M-13-5 Q-11-11-6-13 Q-3-14 0-17 Q4-15 9-12 Q14-8 14-2 L10 7 Q7 14 1 15 Q-7 15-11 8Z",
    relief: "M-10-4 Q-3-9 0-13 Q5-8 11-4 Q7 0 6 6 Q1 3-4 7 Q-6 1-10-4Z",
    groove: "M0-10 Q3-5 1 2 M-10-3 Q-5 0-5 5 M10-3 Q6 0 7 5",
    cusp: "M-9-6 Q-3-8 0-14 Q3-10 9-7 M-4 9 Q1 5 6 9",
  },
  premolar: {
    outline: "M-14-2 Q-15-11-8-15 Q-4-18 1-15 Q7-17 12-12 Q17-7 15-1 Q16 7 10 12 Q6 17 0 14 Q-6 16-11 11 Q-15 8-14-2Z",
    relief: "M-11-5 Q-6-14 0-12 Q7-15 12-5 Q8-2 1-1 Q-5-3-11-5Z M-10 5 Q-6 1 1 2 Q8 1 12 5 Q8 13 1 11 Q-5 14-10 5Z",
    groove: "M-11-2 Q-5 1 0 0 Q7 1 12-2 M0 0 L-3-5 M1 1 L4 5",
    cusp: "M-9-8 Q-5-13 0-11 Q6-13 10-8 M-7 8 Q-3 12 1 9 Q6 12 9 7",
  },
  molar: {
    outline: "M-18-6 Q-19-13-13-17 Q-8-20-2-17 Q3-20 9-17 Q17-17 18-9 Q21-4 17 2 Q21 9 15 13 Q11 19 4 16 Q-1 20-7 16 Q-15 18-17 10 Q-22 4-18-6Z",
    relief: "M-15-7 Q-11-17-3-13 L-1-3 Q-7-1-15-7Z M3-13 Q12-17 15-7 Q17-3 7-1 L1-3Z M-14 6 Q-8 3-2 3 L-4 13 Q-11 16-14 6Z M3 3 Q9 0 15 6 Q15 13 6 13 Q2 10 3 3Z",
    groove: "M-15 0 Q-10-4-4-1 L0 1 Q6-1 15 0 M-1-13 Q-3-6 0 1 Q-3 6-3 13 M5 0 L9 6",
    cusp: "M-14-10 Q-10-16-5-13 M4-12 Q11-16 14-10 M-13 8 Q-11 13-7 12 M6 12 Q12 13 14 7",
  },
};

var PLANNING_CROWN_TYPES = ["central", "lateral", "canine", "premolar", "premolar", "molar", "molar", "molar"];
// Horizontal distance from the midline, vertical center, buccal angle, crown scale.
var PLANNING_ARCH_COORDS = {
  upper: [[15,56,8,1],[42,63,25,.93],[67,79,47,1],[86,105,64,.91],[99,133,76,.96],[108,168,84,1.02],[111,207,89,1],[111,243,94,.87]],
  lower: [[11,57,8,.79],[32,62,22,.83],[53,75,43,.92],[71,97,60,.88],[84,123,73,.93],[96,154,79,1],[103,192,84,1],[108,226,89,.83]],
};

var PLANNING_TISSUE = {
  upper: {
    outline: "M180 27 C246 24 290 58 309 113 C324 155 332 215 322 260 C319 275 304 280 285 277 C252 273 220 269 180 271 C140 269 108 273 75 277 C56 280 41 275 38 260 C28 215 36 155 51 113 C70 58 114 24 180 27Z",
    inner: "M180 72 C225 71 249 95 260 132 C272 170 253 221 264 256 C232 254 205 261 180 260 C155 261 128 254 96 256 C107 221 88 170 100 132 C111 95 135 71 180 72Z",
    ridge: "M70 250 C57 187 78 118 98 89 C138 34 222 34 262 89 C282 118 303 187 290 250",
    border: "M49 249 C44 200 50 151 65 110 C86 55 125 35 180 34 C235 35 274 55 295 110 C310 151 316 200 311 249",
  },
  lower: {
    outline: "M180 31 C242 29 280 59 302 116 C320 159 333 217 315 247 C307 259 279 259 257 247 C245 238 248 221 246 202 C242 152 220 103 180 100 C140 103 118 152 114 202 C112 221 115 238 103 247 C81 259 53 259 45 247 C27 217 40 159 58 116 C80 59 118 29 180 31Z",
    inner: "M180 84 C213 85 236 111 248 145 C260 179 266 218 262 241 C252 238 251 217 249 200 C245 151 221 101 180 100 C139 101 115 151 111 200 C109 217 108 238 98 241 C94 218 100 179 112 145 C124 111 147 85 180 84Z",
    ridge: "M74 236 C62 209 75 157 94 121 C115 78 141 53 180 53 C219 53 245 78 266 121 C285 157 298 209 286 236",
    border: "M53 234 C48 213 57 164 75 120 C95 69 135 39 180 39 C225 39 265 69 285 120 C303 164 312 213 307 234",
  },
};

function planningVisualDefs(prefix) {
  return '<defs>' +
    '<radialGradient id="' + prefix + '-gum" cx=".46" cy=".42" r=".65"><stop stop-color="#a84c48"/><stop offset=".51" stop-color="#ce7c70"/><stop offset=".77" stop-color="#efaba0"/><stop offset="1" stop-color="#9a443e"/></radialGradient>' +
    '<radialGradient id="' + prefix + '-palate" cx=".47" cy=".67" r=".66"><stop stop-color="#e9a091"/><stop offset=".64" stop-color="#c27365"/><stop offset="1" stop-color="#9a4945"/></radialGradient>' +
    '<linearGradient id="' + prefix + '-ridge" x1=".05" x2=".92" y1=".1" y2="1"><stop stop-color="#f8c5b4"/><stop offset=".53" stop-color="#e69b89"/><stop offset="1" stop-color="#b76b61"/></linearGradient>' +
    '<radialGradient id="' + prefix + '-gap" cx=".4" cy=".4" r=".68"><stop stop-color="#df9984"/><stop offset=".64" stop-color="#cf826e"/><stop offset="1" stop-color="#9e5049"/></radialGradient>' +
    '<radialGradient id="' + prefix + '-enamel" cx=".34" cy=".29" r=".78"><stop stop-color="#fff9e9"/><stop offset=".55" stop-color="#f4e2c3"/><stop offset=".84" stop-color="#dfc09b"/><stop offset="1" stop-color="#b78c69"/></radialGradient>' +
    '<linearGradient id="' + prefix + '-cusp" x2=".3" y2="1"><stop stop-color="#fffdf3" stop-opacity=".86"/><stop offset="1" stop-color="#fcf2dc" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="' + prefix + '-metal" x1=".16" y1="0" x2=".77" y2="1"><stop stop-color="#576670"/><stop offset=".19" stop-color="#d4dde1"/><stop offset=".33" stop-color="#f6fcff"/><stop offset=".50" stop-color="#8296a1"/><stop offset=".65" stop-color="#dee7eb"/><stop offset=".84" stop-color="#eef3f5"/><stop offset="1" stop-color="#586872"/></linearGradient>' +
    '<linearGradient id="' + prefix + '-acrylic" x2=".8" y2="1"><stop stop-color="#f0acaf"/><stop offset=".29" stop-color="#d97482"/><stop offset=".7" stop-color="#ba4b61"/><stop offset="1" stop-color="#7c2c41"/></linearGradient>' +
    '<filter id="' + prefix + '-grain" x="0" y="0" width="100%" height="100%"><feTurbulence baseFrequency=".64" numOctaves="3" seed="8" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
    '</defs>';
}

function planningPaint(prefix, name) {
  return "url(#" + prefix + "-" + name + ")";
}

function planningTissueGraphic(arch, prefix, torus) {
  var tissue = PLANNING_TISSUE[arch];
  var folds = [
    "M173 87 Q154 76 131 93 M187 87 Q206 77 228 93",
    "M174 99 Q158 91 145 96 T122 108 M187 100 Q199 93 211 97 T238 109",
    "M173 111 Q159 103 143 109 T115 121 M188 112 Q201 103 216 110 T244 123",
    "M172 124 Q153 114 135 124 T110 135 M187 124 Q202 115 222 125 T249 138",
  ];
  return '<g aria-hidden="true">' +
    '<path class="arch-tissue-shadow" d="' + tissue.outline + '" transform="translate(0 4)"/>' +
    '<path class="arch-tissue" d="' + tissue.outline + '" fill="' + planningPaint(prefix, "gum") + '"/>' +
    '<path class="arch-tissue-inner" d="' + tissue.inner + '" fill="' + planningPaint(prefix, "palate") + '"/>' +
    '<path class="arch-ridge" d="' + tissue.ridge + '" stroke="' + planningPaint(prefix, "ridge") + '"/>' +
    '<path class="arch-tissue-rim" d="' + tissue.border + '"/>' +
    (arch === "upper" ? '<path class="arch-raphe-shadow" d="M180 89 C177 126 181 147 179 180 Q177 223 181 254"/>' +
      '<path class="arch-raphe" d="M178 93 C176 128 179 145 177 180 Q175 223 179 253"/>' +
      folds.map(function (fold) {
        return '<path class="arch-fold-shadow" d="' + fold + '" transform="translate(0 2)"/><path class="arch-fold" d="' + fold + '"/>';
      }).join("") + '<ellipse cx="180" cy="83" rx="5" ry="8" fill="#eeb1a1" opacity=".72"/>' : "") +
    (torus ? '<path d="M178 130 C192 129 203 145 205 164 C209 184 216 200 208 220 C201 239 185 248 172 242 C156 235 151 217 152 198 C151 180 157 166 159 151 Q163 134 178 130Z" fill="' + planningPaint(prefix, "ridge") + '" stroke="#995149" stroke-width="1.7" transform="rotate(-4 180 185)"/>' +
      '<path d="M174 141 C162 160 171 175 163 190 Q158 209 168 223" fill="none" stroke="#ffd4bf" stroke-width="5" opacity=".45" stroke-linecap="round"/>' : "") +
    '<path class="arch-tissue-grain" d="' + tissue.outline + '" filter="' + planningPaint(prefix, "grain") + '"/></g>';
}

function planningArchPositions(arch) {
  return planningToothList(arch).map(function (id, index) {
    var side = index < 8 ? -1 : 1;
    var distal = Number(id[1]) - 1;
    var point = PLANNING_ARCH_COORDS[arch][distal];
    return { id: id, x: 180 + side * point[0], y: point[1], angle: side * point[2],
      scale: point[3], side: side, type: PLANNING_CROWN_TYPES[distal] };
  });
}

function planningCrownGraphic(type, prefix) {
  var form = PLANNING_CROWNS[type];
  return '<path class="arch-tooth-shadow" d="' + form.outline + '" transform="translate(0 1.7)"/>' +
    '<path class="arch-enamel" d="' + form.outline + '" fill="' + planningPaint(prefix, "enamel") + '"/>' +
    '<path d="' + form.relief + '" fill="' + planningPaint(prefix, "cusp") + '"/>' +
    '<path class="arch-tooth-fissure" d="' + form.groove + '"/><path class="arch-tooth-glint" d="' + form.cusp + '"/>';
}

function planningMetalSurface(path, prefix, extra) {
  return '<path class="arch-metal ' + (extra || "") + '" d="' + path + '" fill="' + planningPaint(prefix, "metal") + '"/>';
}

function planningMetalArm(path, width, prefix) {
  return '<path class="arch-metal-arm-edge" d="' + path + '" stroke-width="' + (width + 2) + '"/>' +
    '<path class="arch-metal-arm" d="' + path + '" stroke="' + planningPaint(prefix, "metal") + '" stroke-width="' + width + '"/>';
}

function planningRestGraphic(prefix, anterior) {
  var shape = anterior ? "M-2 13 Q4 12 8 8 Q11 4 7 3 Q1 4-5 8 Q-9 12-2 13Z" :
    "M-16 9 Q-17 4-12 1 Q-7-1-3 3 Q-2 7-6 9 L-13 13 Q-16 13-16 9Z";
  return planningMetalSurface(shape, prefix, "arch-rest");
}

function planningEdentulousGraphic(positions, missing, prefix) {
  var spans = [];
  var span = [];
  positions.forEach(function (point) {
    if (missing.indexOf(point.id) >= 0) {
      span.push(point);
    } else if (span.length) {
      spans.push(span);
      span = [];
    }
  });
  if (span.length) spans.push(span);

  return spans.map(function (points) {
    if (points.length === 1) {
      var single = points[0];
      return '<ellipse class="arch-gap" cx="' + single.x + '" cy="' + single.y + '" rx="' + (single.type === "molar" ? 16 : 13) + '" ry="14" fill="' + planningPaint(prefix, "gap") + '" transform="rotate(' + single.angle + ' ' + single.x + ' ' + single.y + ')"/>';
    }
    var path = "M" + points[0].x + " " + points[0].y;
    for (var i = 1; i < points.length - 1; i++) {
      var point = points[i];
      var next = points[i + 1];
      path += " Q" + point.x + " " + point.y + " " + (point.x + next.x) / 2 + " " + (point.y + next.y) / 2;
    }
    var last = points[points.length - 1];
    path += " L" + last.x + " " + last.y;
    return '<path class="arch-gap-edge" d="' + path + '"/><path class="arch-gap-band" d="' + path + '" stroke="' + planningPaint(prefix, "gap") + '"/>';
  }).join("");
}

function renderPlanningArch(c, opts) {
  var arch = c.arch;
  var missing = c.missing;
  var showNumbers = opts.showNumbers !== false;
  var selected = opts.selected || [];
  var expected = opts.expected || [];
  var interactive = Boolean(opts.interactive);
  var action = opts.action || "abutment";
  var positions = planningArchPositions(arch);
  var omitted = opts.omitTeeth || c.omitTeeth;
  if (omitted) {
    positions = positions.filter(function (point) { return !omitted.includes(point.id); });
  }
  var inclined = positions.find(function (point) { return point.id === c.inclinedTooth; });
  if (inclined) {
    inclined.y -= 5;
    inclined.angle += 12;
    inclined.scale *= .94;
  }
  var prefix = "planning-visual-" + (++planningGraphicId);
  var title = arch === "upper" ? "Arcada superior" : "Arcada inferior";
  var description = showNumbers ? title + ". Dentes ausentes: " + (missing.join(", ") || "nenhum") : title + " esquemática";
  if (c.torus) description += ". Tórus palatino";
  if (inclined) description += ". Dente " + inclined.id + " inclinado";
  if (!interactive && showNumbers && selected.length) description += ". Dentes destacados: " + selected.join(", ");
  var teeth = positions.map(function (point) {
    var id = point.id;
    var isMissing = missing.indexOf(id) >= 0;
    var isSelected = selected.indexOf(id) >= 0;
    var cls = "plan-tooth " + (isMissing ? "missing" : "present") +
      (isSelected ? " selected" : "") + (expected.indexOf(id) >= 0 ? " expected" : "");
    var attrs = interactive && !isMissing ? ' data-action="toggle-' + action + '" data-tooth="' + id +
      '" tabindex="0" role="button" aria-label="Dente ' + id + '" aria-pressed="' + isSelected + '"' : "";
    var number = showNumbers ? '<text aria-hidden="true" class="arch-tooth-number" x="' + point.x + '" y="' + point.y + '">' + id + '</text>' : "";
    var form = PLANNING_CROWNS[point.type];
    var transform = "translate(" + point.x + " " + point.y + ") rotate(" + point.angle + ") scale(" + point.scale + ")";
    if (isMissing) {
      return number ? '<g class="' + cls + '" aria-hidden="true">' + number + '</g>' : "";
    }
    return '<g class="' + cls + '"' + attrs + '><g transform="' + transform + '">' +
      '<ellipse class="arch-tooth-target" cx="0" cy="0" rx="15" ry="17"/>' +
      planningCrownGraphic(point.type, prefix) + '<path class="arch-tooth-selection" d="' + form.outline + '"/>' +
      '<path class="arch-tooth-expected" d="' + form.outline + '" transform="scale(1.12)"/>' +
      (action === "rest" ? '<g class="arch-selected-rest" transform="scale(' + point.side + ' 1)">' + planningRestGraphic(prefix, Number(id[1]) <= 3) + '</g>' : "") +
      '</g>' + number + '</g>';
  }).join("");
  return '<figure class="planning-arch ' + (opts.compact ? "compact" : "") + '">' +
    '<svg viewBox="24 14 312 ' + (arch === "upper" ? "272" : "253") + '" class="planning-arch-svg ' + (interactive ? "interactive" : "static") +
    '" role="' + (interactive ? "group" : "img") + '" aria-label="' + description + '">' +
    planningVisualDefs(prefix) + planningTissueGraphic(arch, prefix, c.torus) + planningEdentulousGraphic(positions, missing, prefix) + teeth +
    (opts.overlay ? opts.overlay(positions, prefix) : "") + '</svg>' +
    (opts.compact ? '' : '<figcaption><span>Direita do paciente</span><strong>' + title + '</strong><span>Esquerda do paciente</span></figcaption>' +
      '<div class="planning-legend"><span class="lg-present">Presente</span><span class="lg-missing">Ausente</span><span class="lg-selected">Selecionado</span>' +
      (expected.length ? '<span class="lg-expected">Esperado</span>' : "") + '</div>') +
    '</figure>';
}

var PLANNING_CONNECTOR_SHAPES = {
  cinta_ap: "M115 143 Q111 103 138 94 Q179 74 222 94 Q249 103 245 143 L259 225 Q179 248 101 225Z M128 201 Q180 217 232 201 L222 131 Q221 116 208 113 Q179 102 152 113 Q139 116 136 131Z",
  placa_palatina: "M100 153 Q102 108 127 91 Q143 82 157 86 Q179 74 201 86 Q216 82 233 91 Q258 108 260 153 L265 233 Q179 250 95 233Z",
  conector_u: "M101 221 L105 158 Q106 110 135 97 Q180 75 225 97 Q254 110 255 158 L259 221 L237 219 L233 160 Q232 126 213 116 Q180 100 147 116 Q128 126 127 160 L123 219Z", 
  cinta_simples: "M103 150 Q178 169 257 150 L264 193 Q180 210 96 193Z",
  barra_palatina_simples: "M102 164 Q180 176 258 164 L260 176 Q180 191 100 176Z",
  barra_palatina_ap: "M111 147 Q113 111 141 100 Q180 83 219 100 Q247 111 249 147 L258 222 Q180 235 102 222Z M113 213 Q180 225 247 213 L239 149 Q233 119 215 111 Q180 95 145 111 Q127 119 121 149Z",
  barra_lingual: "M118 217 Q111 184 133 137 Q152 101 180 101 Q208 101 227 137 Q249 184 242 217 L234 215 Q238 182 218 144 Q200 111 180 111 Q160 111 142 144 Q122 182 126 215Z",
  placa_lingual: "M113 211 Q110 175 123 138 Q123 121 135 109 Q136 99 147 94 Q150 86 161 87 Q167 80 180 85 Q193 80 199 87 Q210 86 213 94 Q224 99 225 109 Q237 121 237 138 Q250 175 247 211 L234 217 Q239 184 218 144 Q201 111 180 111 Q159 111 142 144 Q121 184 126 217Z",
  barra_sublingual: "M117 228 Q116 198 133 156 Q154 122 180 121 Q206 122 227 156 Q244 198 243 228 L226 225 Q228 194 214 161 Q198 134 180 134 Q162 134 146 161 Q132 194 134 225Z",
  barra_vestibular: "M44 232 Q31 202 53 140 Q88 32 180 33 Q272 32 307 140 Q329 202 316 232 L307 228 Q318 203 296 143 Q266 43 180 42 Q94 43 64 143 Q42 203 53 228Z",
};

function planningConnectorGraphic(arch, value, prefix) {
  return planningTissueGraphic(arch, prefix) + planningArchPositions(arch).map(function (point) {
    return '<g transform="translate(' + point.x + ' ' + point.y + ') rotate(' + point.angle + ') scale(' + point.scale + ')">' +
      planningCrownGraphic(point.type, prefix) + '</g>';
  }).join("") + planningMetalSurface(PLANNING_CONNECTOR_SHAPES[value], prefix, "arch-connector");
}

function planningDirectGraphic(value, prefix) {
  var tooth = '<g transform="translate(102 77) scale(2.03)">' + planningCrownGraphic("premolar", prefix) + '</g>';
  var components = "";
  if (value === "encaixe") {
    tooth = '<g transform="translate(88 76) scale(2.1)">' + planningCrownGraphic("premolar", prefix) + '</g>';
    components = planningMetalSurface("M97 58 L117 57 Q122 59 122 63 V91 Q120 97 115 97 H96 Q93 94 93 90 V64 Q93 60 97 58Z", prefix) +
      '<path d="M108 62 H115 V92 H108Z" fill="#394c56"/>' +
      planningMetalSurface("M129 71 H148 V65 Q154 61 163 66 V88 Q156 93 148 89 V83 H129Z", prefix);
  } else {
    var rest = '<g transform="translate(102 77) scale(1.68)">' + planningRestGraphic(prefix, false) + '</g>';
    var reciprocal = "M148 95 Q133 103 120 102 Q100 107 87 104";
    var akers = "M141 78 Q131 51 112 48 Q94 45 77 60";
    var iBar = "M182 111 Q185 84 164 54 Q153 35 137 29 Q115 21 105 42 L104 52";
    var proximal = "M134 62 Q145 66 147 78 Q148 92 139 100 L130 96 Q135 80 129 68Z";
    var rpaOrRpi = value === "rpa" || value === "rpi";
    components = planningMetalArm("M186 110 Q161 117 146 110 Q132 103 133 94", 9, prefix) +
      planningMetalArm("M149 108 Q127 114 104 111 Q79 110 81 93", 5, prefix) + rest;
    if (rpaOrRpi) {
      components += planningMetalSurface(proximal, prefix);
    } else {
      components += planningMetalArm(reciprocal, 5, prefix);
    }
    if (value === "rpi" || value === "barra_i") {
      components += planningMetalArm(iBar, 5, prefix) + planningMetalSurface("M100 45 Q103 41 109 44 L109 54 Q103 57 99 53Z", prefix);
    } else if (value === "combinado") {
      components += planningMetalArm(akers, 3, prefix);
    } else {
      components += planningMetalArm(akers, 7, prefix);
    }
  }
  return '<path class="component-soft-shadow" d="M31 117 Q15 97 26 65 Q50 32 102 32 Q154 29 186 55 Q204 72 204 100 Q199 122 168 124 H60 Q40 125 31 117Z"/>' +
    '<path d="M31 113 Q15 93 26 61 Q50 28 102 28 Q154 25 186 51 Q204 68 204 96 Q199 118 168 120 H60 Q40 121 31 113Z" fill="' + planningPaint(prefix, "ridge") + '" stroke="#bb776b"/>' +
    '<path d="M40 102 Q24 76 56 53 Q92 33 131 43 Q167 47 186 73" fill="none" stroke="#f3bbaa" stroke-width="8" stroke-linecap="round" opacity=".57"/>' +
    tooth + components;
}

function planningIndirectGraphic(value, prefix) {
  var anterior = value !== "primeiros_premolares";
  var type = value === "caninos" ? "canine" : anterior ? "central" : "premolar";
  return '<path class="component-soft-shadow" d="M32 79 Q32 31 75 28 Q102 18 145 30 Q190 36 190 83 Q188 121 110 121 Q36 120 32 79Z"/>' +
    '<path d="M32 75 Q32 27 75 24 Q102 14 145 26 Q190 32 190 79 Q188 117 110 117 Q36 116 32 75Z" fill="' + planningPaint(prefix, "ridge") + '" stroke="#bb776b"/>' +
    '<g transform="translate(78 68) rotate(-14) scale(1.86)">' + planningCrownGraphic(type, prefix) + '</g>' +
    '<g transform="translate(137 68) rotate(12) scale(1.86)">' + planningCrownGraphic(type, prefix) + '</g>' +
    planningMetalArm("M46 103 Q72 115 110 112 Q146 114 175 103", 10, prefix) +
    planningMetalArm(anterior ? "M74 88 L72 110 M141 86 L146 109" : "M59 84 L57 106 M157 84 L161 107", 5, prefix) +
    '<g transform="translate(73 66) rotate(-14) scale(1.6)">' + planningRestGraphic(prefix, anterior) + '</g>' +
    '<g transform="translate(143 66) rotate(13) scale(-1.6 1.6)">' + planningRestGraphic(prefix, anterior) + '</g>';
}

function planningBaseGraphic(value, prefix) {
  var edge = "M38 84 C42 61 77 48 111 46 Q156 43 178 53 Q199 65 191 94 Q184 113 143 117 Q94 121 53 107 Q35 100 38 84Z";
  var metal = value === "metal";
  return '<path class="component-soft-shadow" d="' + edge + '" transform="translate(0 5)"/>' +
    (metal ? planningMetalSurface(edge, prefix) + '<path d="M52 99 Q98 117 145 109 Q170 105 184 94" stroke="#f4fcff" stroke-width="2" fill="none"/>' :
      '<path d="' + edge + '" fill="' + planningPaint(prefix, "acrylic") + '" stroke="#85384c" stroke-width="1.5"/><path d="M46 91 Q87 116 147 107 Q170 104 182 95" fill="none" stroke="#f6b8bd" stroke-width="2" opacity=".8"/>') +
    '<g transform="translate(84 76) rotate(-11) scale(1.54)">' + planningCrownGraphic("premolar", prefix) + '</g>' +
    '<g transform="translate(142 72) rotate(9) scale(1.55)">' + planningCrownGraphic("molar", prefix) + '</g>';
}

function renderPlanningComponent(field, value, c) {
  if (!value || value === "nao_necessaria" || value === "anel" || value === "posteriores") return "";
  var prefix = "planning-visual-" + (++planningGraphicId);
  var connector = field === "connector";
  var art;
  if (connector) art = planningConnectorGraphic(c.arch, value, prefix);
  else if (field === "direct") art = planningDirectGraphic(value, prefix);
  else if (field === "indirect") art = planningIndirectGraphic(value, prefix);
  else art = planningBaseGraphic(value, prefix);
  var viewBox = connector ? "24 14 312 272" : "16 14 188 114";
  return '<svg class="planning-component-art" viewBox="' + viewBox + '" aria-hidden="true" focusable="false">' + planningVisualDefs(prefix) + art + '</svg>';
}


