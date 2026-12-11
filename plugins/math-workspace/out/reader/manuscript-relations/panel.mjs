function a(c, n = "", t = "") {
  const h = document.createElement(c);
  return h.textContent = n, t && (h.className = t), h;
}
const y = (c) => [c.display, c.title].filter(Boolean).join(" · ");
async function T(c, n) {
  const t = (d, s) => n.language === "zh" ? d : s, h = "/api/manuscript-relations?path=" + encodeURIComponent(n.filePath);
  let x = n.source;
  const l = a("p", "", "reader-document-stage-hint");
  l.setAttribute("role", "status");
  function b(d, s) {
    const r = a("button", d, "reader-chapter-entry");
    return r.type = "button", r.addEventListener("click", s), r;
  }
  function v(d, s) {
    return b(d, () => n.locate(s));
  }
  function C(d) {
    const s = a("section", "", "reader-chapter-list"), r = a("strong", d);
    return s.append(r), c.append(s), s;
  }
  function L(d, s) {
    const r = a("details"), p = a("summary", d), e = a("pre", s);
    return e.style.whiteSpace = "pre-wrap", e.style.overflowWrap = "anywhere", e.style.maxHeight = "180px", e.style.overflow = "auto", r.append(p, e), r;
  }
  async function w(d = "") {
    try {
      const s = await n.request(h);
      if (!s.ok) throw new Error();
      const r = await s.json();
      if (!n.current() || r.filePath !== n.filePath) return;
      if (l.textContent = d, c.replaceChildren(l), x && r.targets.length) {
        const p = x, e = C(t("保存已选草稿出处", "Save the selected draft source")), i = [p.filePath.split("/").pop(), `L${p.startLine}–${p.endLine}`].join(" · ");
        e.append(a("p", i, "reader-document-stage-hint"));
        const o = a("select", "", "reader-panel-search");
        o.setAttribute("aria-label", t("正文中的目标", "Target in this manuscript"));
        const m = a("option", t("选择正文对象", "Choose a formal object"));
        m.value = "", m.disabled = !0, o.append(m);
        for (const f of r.targets) {
          const g = a("option", y(f));
          g.value = f.id, o.append(g);
        }
        o.value = "";
        const u = b(t("记录出处", "Save source"), () => {
          const f = o.value;
          !f || u.disabled || (u.disabled = !0, o.disabled = !0, l.textContent = t("正在记录出处…", "Saving source…"), (async () => {
            try {
              const g = await n.request("/api/manuscript-relations", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ source: p, targetId: f })
              });
              if (!g.ok) {
                l.textContent = g.status === 409 ? t("草稿或目标有改动。请重新选择出处后再保存。", "The draft or target changed. Select the source again.") : t("无法记录出处。请检查所选范围和项目文件权限。", "Could not save the source. Check the selection and project file permissions.");
                return;
              }
              if (n.saved(), !n.current()) return;
              x = void 0, await w(t("已记录出处。", "Source saved."));
            } catch {
              n.current() && (l.textContent = t("无法记录出处。可以重试。", "Could not save the source. Try again."));
            } finally {
              o.disabled = !1, u.disabled = !1;
            }
          })());
        });
        u.disabled = !0, o.addEventListener("change", () => {
          u.disabled = !o.value;
        }), e.append(o, u);
      }
      if (r.sources.length) {
        const p = C(n.draft ? t("已采用到正文", "Used in the manuscript") : t("草稿出处", "Draft sources"));
        for (const e of r.sources) {
          const i = a("div"), o = `L${e.source.startLine}–${e.source.endLine}`, m = e.currentSource, u = `${e.sourceTitle} · ${o}`, f = e.target ? y(e.target) : t("原正文对象", "Original formal object") + " · " + e.targetId;
          i.append(a("strong", n.draft ? u : f)), n.draft ? e.target ? i.append(v(f, e.target)) : i.append(a("p", f, "reader-document-stage-hint")) : m ? i.append(v(u, m)) : i.append(a("p", u, "reader-document-stage-hint"));
          const g = e.source.commit ? `Git · ${e.source.commit.slice(0, 8)}` : t("保存时的草稿片段", "Draft excerpt at capture"), S = L(g, e.source.excerpt);
          e.source.commit && (S.title = e.source.commit), i.append(S), p.append(i);
        }
      }
      if (r.examples.length) {
        const p = C(t("例与反例的显式引用", "Explicit example and counterexample references"));
        for (const e of r.examples) {
          const i = a("div"), o = L(t("查看引用原文", "Read the reference in context"), e.context);
          o.append(v(
            t(`定位引用 · 第 ${e.referenceLine} 行`, `Go to reference · line ${e.referenceLine}`),
            { ...e.example, line: e.referenceLine }
          )), i.append(v(y(e.example), e.example), v(y(e.target), e.target), o), p.append(i);
        }
      }
      n.draft ? c.append(a("p", x ? t("打开正文稿件，在同一面板里选择落点。", "Open the formal manuscript and choose a target in this panel.") : t("选中草稿文字，用选区菜单里的「记为出处」选择片段。", "Select a draft passage and choose “Use as source”."), "reader-document-stage-hint")) : !r.sources.length && !r.examples.length && !(x && r.targets.length) && c.append(a("p", t("本页没有已记录的出处或例证引用。", "This page has no recorded sources or example references."), "reader-document-stage-hint")), n.reposition();
    } catch {
      if (!n.current()) return;
      l.textContent = t("无法读取来源与例证。", "Could not load sources and examples."), c.replaceChildren(l, b(t("重试", "Retry"), () => void w())), n.reposition();
    }
  }
  l.textContent = t("正在读取来源与例证…", "Loading sources and examples…"), c.replaceChildren(l), await w();
}
export {
  T as mountManuscriptRelations
};
