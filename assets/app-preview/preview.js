/* Device preview bar for the apps under apps/.
   Adds a floating three-way control: full page, iPhone 17 Pro, iPad Pro 2026 (13 inch, landscape).
   Phones and tablets do not show the control: a device has no use for a mock-up of a device.
   A device view loads the same page inside an iframe at the device's own viewport size, so the
   app's media queries and touch layout behave exactly as on that device. Switching reloads the
   app, so anything typed or played in the other view is not carried over. Nothing is stored. */
(function () {
  "use strict";
  var DEVICES = [
    { id: "iphone", label: "iPhone 17 Pro", w: 402, h: 874, pad: false },
    { id: "ipad", label: "iPad Pro 2026", w: 1376, h: 1032, pad: true },
  ];
  var base = location.pathname;
  var html = document.documentElement;
  if (window.self !== window.top) {
    // inside a device frame: no second bar
    html.classList.add("pv-inside");
    return;
  }
  if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return; // phone or tablet
  html.classList.add("device-bar");

  var bar = document.createElement("div");
  bar.className = "pv-bar";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Preview size");
  var options = [{ id: "desktop", label: "Desktop" }].concat(DEVICES);
  var buttons = options.map(function (o) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = o.label;
    b.setAttribute("aria-pressed", o.id === "desktop" ? "true" : "false");
    b.addEventListener("click", function () {
      show(o.id);
    });
    bar.appendChild(b);
    return b;
  });

  var stage = null;
  function show(id) {
    buttons.forEach(function (b, i) {
      b.setAttribute("aria-pressed", options[i].id === id ? "true" : "false");
    });
    html.classList.toggle("pv-on", id !== "desktop");
    if (stage) {
      stage.remove();
      stage = null;
    }
    var dev = DEVICES.find(function (d) {
      return d.id === id;
    });
    if (!dev) return;

    stage = document.createElement("div");
    stage.className = "pv-stage";
    var device = document.createElement("div");
    device.className = "pv-device" + (dev.pad ? " pv-pad" : ""); /* prefixed: the calculator has its own .pad */
    var screen = document.createElement("div");
    screen.className = "pv-screen";
    var frame = document.createElement("iframe");
    frame.title = dev.label + (dev.pad ? " landscape" : "") + " view of this app";
    frame.src = base;
    var island = document.createElement("div");
    island.className = "pv-island";
    screen.appendChild(frame);
    screen.appendChild(island);
    device.appendChild(screen);
    if (!dev.pad) {
      ["up", "dn"].forEach(function (pos) {
        var v = document.createElement("i");
        v.className = "pv-vol " + pos;
        device.appendChild(v);
      });
      var act = document.createElement("i");
      act.className = "pv-vol pv-act";
      device.appendChild(act);
    }
    var cap = document.createElement("span");
    cap.className = "pv-cap";
    cap.textContent = dev.w + " × " + dev.h + " pt";
    device.appendChild(cap);
    var slot = document.createElement("div");
    slot.className = "pv-slot";
    slot.appendChild(device);
    stage.appendChild(slot);
    document.body.appendChild(stage);
    fit(slot, dev);
  }

  /* shrink the whole device so it fits the window; the iframe keeps its own viewport size */
  function fit(slot, dev) {
    var bw = dev.w + (dev.pad ? 44 : 28),
      bh = dev.h + (dev.pad ? 44 : 28);
    var s = Math.min(1, (window.innerWidth - 64) / bw, (window.innerHeight - 176) / bh);
    slot.style.width = Math.round(bw * s) + "px";
    slot.style.height = Math.round(bh * s) + "px";
    slot.firstChild.style.transform = "scale(" + s + ")";
  }
  window.addEventListener("resize", function () {
    if (!stage) return;
    var id =
      options[
        buttons.findIndex(function (b) {
          return b.getAttribute("aria-pressed") === "true";
        })
      ].id;
    fit(
      stage.firstChild,
      DEVICES.find(function (d) {
        return d.id === id;
      })
    );
  });

  document.body.appendChild(bar);
})();
