/**
 * Reusable DOM Component Builders (XSS-safe: uses createElement + textContent only)
 */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        const val = attrs[key];
        if (val === undefined || val === null) return;
        if (key === "className") {
          node.className = val;
        } else if (key === "text") {
          node.textContent = val;
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach((child) => {
        if (child !== null && child !== undefined) {
          node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
        }
      });
    }
    return node;
  }

  function makeIcon(name, size) {
    const px = size || 18;
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", String(px));
    svg.setAttribute("height", String(px));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const paths = {
      shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"],
      terminal: ["M4 17l6-6-6-6", "M12 19h8"],
      activity: ["M22 12h-4l-3 9L9 3l-3 9H2"],
      layers: ["M12 2L2 7l10 5 10-5-10-5z", "M2 17l10 5 10-5", "M2 12l10 5 10-5"],
      globe: ["M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z", "M2 12h20", "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],
      cpu: ["M9 9h6v6H9z", "M4 10h2", "M4 14h2", "M18 10h2", "M18 14h2", "M10 4v2", "M14 4v2", "M10 18v2", "M14 18v2", "M6 6h12v12H6z"],
      radar: ["M12 2a10 10 0 1 0 10 10", "M12 12L19 5", "M12 6a6 6 0 1 0 6 6"],
      code: ["M16 18l6-6-6-6", "M8 6l-6 6 6 6"],
      external: ["M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", "M15 3h6v6", "M10 14L21 3"],
      github: ["M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"]
    };

    (paths[name] || paths.shield).forEach((d) => {
      const p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function renderAbout(data) {
    const bioHost = document.getElementById("aboutNarrative");
    const pillarsHost = document.getElementById("aboutPillars");
    const eduHost = document.getElementById("educationList");
    const objHost = document.getElementById("careerObjectiveText");

    if (bioHost) {
      bioHost.textContent = "";
      data.about.paragraphs.forEach((text) => {
        bioHost.appendChild(el("p", { text }));
      });
    }

    if (pillarsHost) {
      pillarsHost.textContent = "";
      data.about.pillars.forEach((pillar) => {
        pillarsHost.appendChild(
          el("div", { className: "pillar-chip" }, [
            makeIcon(pillar.icon, 16),
            el("span", { text: pillar.label })
          ])
        );
      });
    }

    if (eduHost) {
      eduHost.textContent = "";
      data.about.education.forEach((edu) => {
        eduHost.appendChild(
          el("div", { className: "edu-item" }, [
            el("div", { className: "edu-degree", text: edu.degree }),
            el("div", { className: "edu-inst", text: edu.institution }),
            el("span", { className: "edu-meta", text: edu.period })
          ])
        );
      });
    }

    if (objHost) {
      objHost.textContent = data.profile.careerObjective;
    }
  }

  function renderSkills(data, filterGroup) {
    const host = document.getElementById("skillsGrid");
    if (!host) return;
    host.textContent = "";

    const activeFilter = filterGroup || "all";
    data.skills
      .filter((group) => activeFilter === "all" || group.filterGroup === activeFilter)
      .forEach((group) => {
        const tags = el(
          "div",
          { className: "skill-tags" },
          group.items.map((item) => el("span", { className: "skill-tag", text: item }))
        );

        const card = el(
          "article",
          { className: "glass-card skill-card", "data-reveal": "" },
          [
            el("div", { className: "skill-card-head" }, [
              el("div", { className: "skill-icon-box" }, [makeIcon(group.icon, 19)]),
              el("h3", { className: "skill-card-title", text: group.category })
            ]),
            tags
          ]
        );
        host.appendChild(card);
      });
  }

  function renderProjects(data, openLightbox) {
    const flagshipHost = document.getElementById("flagshipProjectHost");
    const secondaryHost = document.getElementById("secondaryProjectsHost");
    const f = data.projects.flagship;

    if (flagshipHost && f) {
      flagshipHost.textContent = "";
      let activeShotIndex = 0;

      const stageImg = el("img", {
        src: f.screenshots[0].src,
        alt: f.screenshots[0].caption,
        loading: "lazy"
      });
      const captionEl = el("div", {
        className: "gallery-caption",
        text: f.screenshots[0].caption
      });
      const tabsEl = el("div", { className: "gallery-tabs" });

      const tabButtons = f.screenshots.map((shot, idx) => {
        const btn = el("button", {
          type: "button",
          className: "gallery-tab" + (idx === 0 ? " is-active" : ""),
          text: shot.label
        });
        btn.addEventListener("click", () => {
          activeShotIndex = idx;
          stageImg.src = shot.src;
          stageImg.alt = shot.caption;
          captionEl.textContent = shot.caption;
          tabButtons.forEach((b, i) => b.classList.toggle("is-active", i === idx));
        });
        tabsEl.appendChild(btn);
        return btn;
      });

      const stageWrap = el(
        "div",
        {
          className: "gallery-stage",
          role: "button",
          tabindex: "0",
          "aria-label": "Zoom project screenshot"
        },
        [stageImg, el("span", { className: "gallery-zoom-hint", text: "Click to Inspect" })]
      );
      const triggerLightbox = () => openLightbox(f.screenshots, activeShotIndex, f.title);
      stageWrap.addEventListener("click", triggerLightbox);
      stageWrap.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerLightbox();
        }
      });

      const leftCol = el("div", null, [
        el("div", { className: "project-badge-row" }, [
          el("span", { className: "badge-flagship", text: f.badge }),
          el("span", { className: "badge-category", text: f.category })
        ]),
        el("h3", { className: "project-title", text: f.title }),
        el("div", { className: "project-block" }, [
          el("div", { className: "project-block-label", text: "Project Overview" }),
          el("p", { text: f.overview })
        ]),
        el("div", { className: "project-block" }, [
          el("div", { className: "project-block-label", text: "Problem Statement" }),
          el("p", { text: f.problemStatement })
        ]),
        el("div", { className: "soc-workflow-box" }, [
          el("div", { className: "project-block-label", text: "How It Simulates SOC Analyst L1 Workflows" }),
          el("p", { style: "font-size:0.87rem;color:#cbd5e1;margin:0;", text: f.socWorkflowExplanation }),
          el(
            "div",
            { className: "soc-workflow-steps" },
            f.workflowSteps.map((w) =>
              el("div", { className: "workflow-step" }, [
                el("strong", { text: w.step }),
                document.createTextNode(w.detail)
              ])
            )
          )
        ]),
        el("div", { className: "project-block" }, [
          el("div", { className: "project-block-label", text: "Implemented Features" }),
          el(
            "ul",
            { className: "feature-list" },
            f.features.map((feat) => el("li", { text: feat }))
          )
        ]),
        el(
          "div",
          { className: "tech-stack-row" },
          f.technologies.map((tech) => el("span", { className: "tech-pill", text: tech }))
        ),
        el("div", { className: "project-actions" }, [
          el(
            "a",
            {
              className: "btn btn-primary btn-sm",
              href: f.githubUrl,
              target: "_blank",
              rel: "noopener noreferrer"
            },
            [makeIcon("github", 16), el("span", { text: "View Source on GitHub" })]
          ),
          el(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-sm"
            },
            [makeIcon("external", 15), el("span", { text: "Browse All 5 Screenshots" })]
          )
        ])
      ]);

      leftCol.querySelector("button.btn-secondary").addEventListener("click", triggerLightbox);

      const rightCol = el("div", { className: "gallery-panel" }, [
        stageWrap,
        captionEl,
        tabsEl
      ]);

      flagshipHost.appendChild(
        el("article", { className: "glass-card flagship-project", "data-reveal": "" }, [
          el("div", { className: "flagship-layout" }, [leftCol, rightCol])
        ])
      );
    }

    if (secondaryHost) {
      secondaryHost.textContent = "";
      data.projects.secondary.forEach((proj) => {
        const previewBtn = el(
          "div",
          {
            className: "project-preview-thumb",
            role: "button",
            tabindex: "0",
            "aria-label": "Zoom " + proj.title + " preview"
          },
          [
            el("img", {
              src: proj.screenshot.src,
              alt: proj.screenshot.alt
            }),
            el("span", { className: "gallery-zoom-hint", text: "Inspect Diagram" })
          ]
        );
        const openSingle = () =>
          openLightbox(
            [{ label: proj.title, src: proj.screenshot.src, caption: proj.screenshot.caption }],
            0,
            proj.title
          );
        previewBtn.addEventListener("click", openSingle);
        previewBtn.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openSingle();
          }
        });

        const topPart = el("div", null, [
          previewBtn,
          el("div", { className: "project-badge-row" }, [
            el("span", { className: "badge-category", text: proj.badge })
          ]),
          el("h3", { className: "project-title", style: "font-size:1.3rem;", text: proj.title }),
          el("div", { className: "project-block" }, [
            el("div", { className: "project-block-label", text: "Overview" }),
            el("p", { text: proj.overview })
          ]),
          el("div", { className: "project-block" }, [
            el("div", { className: "project-block-label", text: "Problem Statement" }),
            el("p", { text: proj.problemStatement })
          ]),
          el("div", { className: "project-block" }, [
            el("div", { className: "project-block-label", text: "Key Capabilities" }),
            el(
              "ul",
              { className: "feature-list" },
              proj.features.map((item) => el("li", { text: item }))
            )
          ])
        ]);

        const bottomPart = el("div", null, [
          el(
            "div",
            { className: "tech-stack-row" },
            proj.technologies.map((tech) => el("span", { className: "tech-pill", text: tech }))
          ),
          el("div", { className: "project-actions" }, [
            el(
              "a",
              {
                className: "btn btn-secondary btn-sm",
                href: proj.githubUrl,
                target: "_blank",
                rel: "noopener noreferrer"
              },
              [makeIcon("github", 16), el("span", { text: proj.githubLabel })]
            )
          ])
        ]);

        secondaryHost.appendChild(
          el("article", { className: "glass-card project-card", "data-reveal": "" }, [
            topPart,
            bottomPart
          ])
        );
      });
    }
  }

  function renderCertifications(data, openLightbox) {
    const host = document.getElementById("certificationsGrid");
    if (!host) return;
    host.textContent = "";

    data.certifications.forEach((cert) => {
      const badgeClass =
        cert.statusType === "verified"
          ? "cert-verified"
          : cert.statusType === "progress"
          ? "cert-progress"
          : "cert-editable";

      const top = el("div", null, [
        el("span", { className: "cert-status " + badgeClass, text: cert.status }),
        el("h3", { className: "cert-title", text: cert.title }),
        el("div", { className: "cert-issuer", text: cert.issuer }),
        el("p", { className: "cert-desc", text: cert.description })
      ]);

      const footer = el("div", { className: "cert-footer" });
      if (cert.certificateImage) {
        const viewBtn = el("button", {
          type: "button",
          className: "btn btn-secondary btn-sm",
          text: "View Certificate Image"
        });
        viewBtn.addEventListener("click", () => {
          openLightbox(
            [{ label: cert.title, src: cert.certificateImage, caption: cert.issuer + " — " + cert.status }],
            0,
            cert.title
          );
        });
        footer.appendChild(viewBtn);
      } else {
        footer.appendChild(
          el("span", {
            style: "font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);",
            text: cert.statusType === "progress" ? "Exam Preparation Track" : "Attach certificate image in portfolio-data.js"
          })
        );
      }

      host.appendChild(
        el("article", { className: "glass-card cert-card", "data-reveal": "" }, [top, footer])
      );
    });
  }

  function renderExperience(data) {
    const host = document.getElementById("experienceTimeline");
    if (!host) return;
    host.textContent = "";

    data.experience.forEach((exp) => {
      const header = el("div", { className: "exp-header" }, [
        el("div", null, [
          el("h3", { className: "exp-role", text: exp.role }),
          el("div", { className: "exp-org", text: exp.organization })
        ]),
        el("span", { className: "exp-duration", text: exp.duration })
      ]);

      const cols = el("div", { className: "exp-columns" }, [
        el("div", null, [
          el("div", { className: "exp-sublabel", text: "Responsibilities" }),
          el(
            "ul",
            { className: "feature-list" },
            exp.responsibilities.map((r) => el("li", { text: r }))
          )
        ]),
        el("div", null, [
          el("div", { className: "exp-sublabel", text: "Practical Tasks Completed" }),
          el(
            "ul",
            { className: "feature-list" },
            exp.practicalTasks.map((t) => el("li", { text: t }))
          )
        ])
      ]);

      const skillsRow = el("div", { style: "margin-top:1.1rem;" }, [
        el("div", { className: "exp-sublabel", text: "Technical Skills Gained" }),
        el(
          "div",
          { className: "tech-stack-row", style: "margin-top:0.45rem;" },
          exp.skillsGained.map((s) => el("span", { className: "tech-pill", text: s }))
        )
      ]);

      host.appendChild(
        el("article", { className: "glass-card experience-card", "data-reveal": "" }, [
          header,
          cols,
          skillsRow
        ])
      );
    });
  }

  function renderLabs(data) {
    const host = document.getElementById("labsGrid");
    if (!host) return;
    host.textContent = "";

    data.labs.forEach((lab) => {
      host.appendChild(
        el("article", { className: "glass-card lab-card", "data-reveal": "" }, [
          el("span", { className: "lab-platform", text: lab.platform }),
          el("h3", { style: "font-size:1.1rem;", text: lab.title }),
          el("p", { text: lab.description }),
          el(
            "ul",
            { className: "lab-focus-list" },
            lab.focusAreas.map((area) => el("li", { text: area }))
          )
        ])
      );
    });
  }

  window.PORTFOLIO_COMPONENTS = {
    renderAbout,
    renderSkills,
    renderProjects,
    renderCertifications,
    renderExperience,
    renderLabs
  };
})();
