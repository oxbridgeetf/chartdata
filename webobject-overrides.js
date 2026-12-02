/*
  Oxbridge ETF Academy - chart web object overrides
  -------------------------------------------------
  Loaded by every chart web object (index.html), right after chart.umd.min.js
  and before the chart code runs. Change this one file on GitHub to adjust
  all charts; no Storyline republish needed.

  Current rule: minimum font size for chart text, in Chart.js pixels on the
  1920x1080 slide (the player then scales the whole slide to the window).
  Applies to: axis tick labels, axis titles, legend labels, chart titles,
  and data labels. Sizes already larger than the minimum are left alone.
  Hover tooltips are not changed.

  If this file fails to load, charts still work, just without the minimum.
*/
(function () {
  var MIN_FONT_PX = 18;

  if (typeof window === 'undefined' || !window.Chart || window.__oeaOverridesLoaded) return;
  window.__oeaOverridesLoaded = true;

  var Base = window.Chart;

  function defaultSize() {
    return (Base.defaults && Base.defaults.font && Base.defaults.font.size) || 12;
  }

  // Raise one font setting (an object that may have a .font) to the minimum.
  function raise(holder) {
    if (!holder || typeof holder !== 'object') return;
    var f = holder.font;
    if (typeof f === 'function') {
      // Scriptable font: keep the chart's own logic, then apply the floor.
      holder.font = function (ctx) {
        var r = Object.assign({}, f(ctx) || {});
        r.size = Math.max(r.size || defaultSize(), MIN_FONT_PX);
        return r;
      };
      return;
    }
    var size = (f && f.size) || defaultSize();
    if (size < MIN_FONT_PX) holder.font = Object.assign({}, f || {}, { size: MIN_FONT_PX });
  }

  function applyFloor(config) {
    if (!config) return;
    var o = config.options = config.options || {};

    Object.keys(o.scales || {}).forEach(function (id) {
      var s = o.scales[id];
      if (!s) return;
      s.ticks = s.ticks || {};
      raise(s.ticks);
      if (s.title) raise(s.title);
      if (s.pointLabels) raise(s.pointLabels); // radar / polar charts
    });

    var p = o.plugins = o.plugins || {};
    p.legend = p.legend || {};
    p.legend.labels = p.legend.labels || {};
    raise(p.legend.labels);
    if (p.legend.title) raise(p.legend.title);
    if (p.title) raise(p.title);
    if (p.subtitle) raise(p.subtitle);
    if (p.datalabels) raise(p.datalabels);
  }

  var Patched = class extends Base {
    constructor(item, config) {
      try { applyFloor(config); } catch (e) { /* never block a chart */ }
      super(item, config);
    }
  };
  window.Chart = Patched;
})();
