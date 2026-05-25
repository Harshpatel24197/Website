/* ==========================================================================
   PREMIUM RESUME APPLICATION ENGINE
   Features: Dual-theme manager, intersection scroll observer, filter system,
   bidirectional on-page & sidebar live editing engine, dynamic nodes manager,
   pristine PDF exports, and contact validations.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --------------------------------------------------------------------------
  // A. CORE STATE & CONFIGURATION
  // --------------------------------------------------------------------------
  const state = {
    theme: localStorage.getItem('resume-theme') || 'dark',
    accentColor: localStorage.getItem('resume-accent') || 'indigo',
    liveEditMode: false,
    experiences: [
      {
        id: 0,
        role: "Tech Analyst Consultant",
        company: "Telstra",
        date: "March 2025 – Present",
        desc: "Analysing operational and customer data to identify trends and improve business performance. Collaborating with cross-functional teams to improve workflows, processes, and technical data visibility.",
        bullets: [
          "Built and maintained interactive dashboards (Power BI / Excel) to track KPIs, service performance, and operational metrics for leadership reporting.",
          "Designed visual reports highlighting trends, bottlenecks, and performance insights to support strategic decision-making.",
          "Gathered and translated business requirements into reporting solutions and dashboard enhancements.",
          "Performed root cause analysis to support issue resolution and reduce recurring operational problems.",
          "Managed and resolved incidents using ITSM ticketing systems (e.g., ServiceNow/JIRA), ensuring timely resolution within SLA targets."
        ]
      },
      {
        id: 1,
        role: "Web Development Specialist",
        company: "Remote king",
        date: "Aug 2025 – Nov 2025",
        desc: "Developed and optimized scalable web applications with a focus on load performance, responsive layouts, and modern security patterns.",
        bullets: [
          "Developed scalable web applications using React.js, Node.js, and MongoDB, improving load performance and user experience.",
          "Built RESTful APIs and integrated third-party services, ensuring seamless communication between systems.",
          "Deployed and managed applications on AWS (EC2, S3, Lambda, RDS) with a focus on high availability and security.",
          "Implemented CI/CD pipelines, automated testing, and code review practices to maintain code quality.",
          "Troubleshot production issues, optimised backend processes, and improved system response times."
        ]
      },
      {
        id: 2,
        role: "Business Analyst",
        company: "Medallia",
        date: "August 2021 – March 2022",
        desc: "Managed high-value corporate client transitions to next-generation SaaS reporting solutions, conducting deep metrics calculations on client datasets.",
        bullets: [
          "Managed the transition from legacy reporting systems to Next Generation Reports (NGR) and Custom Reports, improving data visualization, reporting accuracy, and business insight delivery.",
          "Conducted detailed issue investigations and data analysis across enterprise client datasets, including large-scale customer feedback and operational data, to identify trends, root causes, and improvement opportunities.",
          "Collaborated with cross-functional teams and enterprise clients such as Google, Apple, and Nike to understand key business requirements, KPIs, project deadlines, and reporting expectations.",
          "Supported improvements to feedback products and reporting processes by contributing to implementation design, configuration, and setup, helping improve customer satisfaction and product quality.",
          "Worked closely with customers, product teams, and technical teams to translate business needs into SQL reporting solutions and Medallia SaaS IDE setups (MEC, Conversations)."
        ]
      },
      {
        id: 3,
        role: "Software Tester and Analyst",
        company: "OM Tech Software's",
        date: "September 2020 – July 2021",
        desc: "Conducted robust quality assurance procedures, piloted technical mentoring, and led automated scripts implementation to accelerate workflows.",
        bullets: [
          "Developed proficiency in front-end technologies including HTML, CSS, Node.js, and Angular, as well as back-end languages such as PHP and Python.",
          "Conducted bug testing for a web-based auction application (Bid path), reducing system glitches and increasing user satisfaction and retention rates.",
          "Revamped the bug tracking and resolution workflow by integrating JIRA software, improving efficiency and accountability.",
          "Led the integration of Python for data manipulation and automation, streamlining data processing workflows.",
          "Piloted a mentorship program, increasing technical proficiency and project innovation among team members."
        ]
      }
    ],
    skills: [
      { id: "fe-1", name: "React, Angular & Node.js", val: "90%", cat: "frontend" },
      { id: "fe-2", name: "HTML, CSS & Bootstrap", val: "95%", cat: "frontend" },
      { id: "fe-3", name: "JavaScript & ES6+", val: "92%", cat: "frontend" },
      
      { id: "be-1", name: "Python, C# & PHP", val: "88%", cat: "backend" },
      { id: "be-2", name: "Django & Frameworks", val: "82%", cat: "backend" },
      { id: "be-3", name: "AWS & Azure DevOps (Docker)", val: "85%", cat: "backend" },
      
      { id: "db-1", name: "SQL, Oracle & MongoDB", val: "92%", cat: "database" },
      { id: "db-2", name: "Power BI & Tableau", val: "95%", cat: "database" },
      { id: "db-3", name: "R & Machine Learning", val: "80%", cat: "database" },
      
      { id: "st-1", name: "Selenium & Postman Testing", val: "90%", cat: "sectest" },
      { id: "st-2", name: "Security Tools & Steg", val: "80%", cat: "sectest" },
      { id: "st-3", name: "JIRA & ServiceNow ITSM", val: "88%", cat: "sectest" }
    ],
    projects: [
      {
        id: 0,
        title: "Deakin Detonator Tool",
        tag: "Web App",
        cat: "web",
        desc: "Developed advanced tools using React and TypeScript, integrating cybersecurity protocols, optimizing application security and stability, and strategically assessing industry tools for project enhancement.",
        tech: ["React", "TypeScript", "Cybersecurity", "UI/UX"]
      },
      {
        id: 1,
        title: "Smart College Portal",
        tag: "Web App",
        cat: "web",
        desc: "Engineered web application portals to automate workflow processes, boosting cross-functional team productivity by ~30% and significantly raising client satisfaction.",
        tech: ["ASP.NET", "JavaScript", "MySQL", "C#"]
      },
      {
        id: 2,
        title: "House Renting Services Data Analysis",
        tag: "Data Analysis",
        cat: "data",
        desc: "Analysed large-scale U.S. rental market data including demographics, regional prices, and lease trends via predictive modelling, improving market forecasting accuracy by 12% and driving revenue growth.",
        tech: ["Data Mining", "Predictive Modelling", "Python", "Tableau"]
      },
      {
        id: 3,
        title: "ISP Performance & Payment Analysis",
        tag: "Data Analysis",
        cat: "data",
        desc: "Processed transactional data to identify delayed payment behaviours, boosting ROI forecasting accuracy by 10% and training machine learning models to identify exception risks.",
        tech: ["Machine Learning", "Financial Forecasting", "SQL", "Python"]
      },
      {
        id: 4,
        title: "Stock Prediction Engine",
        tag: "Data Analysis",
        cat: "data",
        desc: "Built a risk evaluation machine learning model to evaluate stock market datasets, predicting growth curves and assisting investment portfolios with solid risk insights.",
        tech: ["Machine Learning", "Risk Analysis", "Python", "R"]
      }
    ]
  };

  // --------------------------------------------------------------------------
  // B. STICKY HEADER & SCROLL TRACKER
  // --------------------------------------------------------------------------
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --------------------------------------------------------------------------
  // C. DYNAMIC THEME SELECTOR & SYSTEM PERSISTENCE
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('theme-toggle');
  
  const applyTheme = (themeName) => {
    document.documentElement.setAttribute('data-theme', themeName);
    state.theme = themeName;
    localStorage.setItem('resume-theme', themeName);
  };

  themeToggle.addEventListener('click', () => {
    const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  // Apply initial theme
  applyTheme(state.theme);

  // Accent Colors Manager
  const themeColorSelect = document.getElementById('theme-color-select');
  const applyAccent = (colorName) => {
    document.body.className = document.body.className.replace(/\baccent-\w+/g, '');
    document.body.classList.add(`accent-${colorName}`);
    state.accentColor = colorName;
    localStorage.setItem('resume-accent', colorName);
    if (themeColorSelect) {
      themeColorSelect.value = colorName;
    }
  };

  themeColorSelect.addEventListener('change', (e) => {
    applyAccent(e.target.value);
  });

  // Apply initial accent color
  applyAccent(state.accentColor);

  // --------------------------------------------------------------------------
  // D. SCROLL REVEALS & ACTIVE SECTION INDICATOR
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (elTop < windowHeight - 100) {
        el.classList.add('active');
      }
    });
  };
  
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger once on load to reveal hero / above-fold

  // Navigation Highlights Observer
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const navObserverOptions = {
    root: null,
    rootMargin: '-30% 0px -65% 0px', // Matches mid-viewport
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        
        // Desktop Links
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        // Mobile Links
        drawerLinks.forEach(link => {
          if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(sec => navObserver.observe(sec));

  // --------------------------------------------------------------------------
  // E. DYNAMIC PROJECTS GALLERY FILTERING SYSTEM
  // --------------------------------------------------------------------------
  const filterPanel = document.getElementById('project-filters');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterPanel) {
    filterPanel.addEventListener('click', (e) => {
      if (!e.target.classList.contains('filter-btn')) return;
      
      // Toggle button states
      filterPanel.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      const filterVal = e.target.getAttribute('data-filter');

      // Filter cards
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        
        if (filterVal === 'all' || cat === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // F. MOBILE NAVIGATION DRAWER
  // --------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('mobile-drawer-close');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerPrint = document.getElementById('drawer-print-btn');

  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  // Link closing behaviors
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // --------------------------------------------------------------------------
  // G. INTERACTIVE LIVE CUSTOMIZER (THE ENGINE)
  // --------------------------------------------------------------------------
  const customizerToggle = document.getElementById('customizer-toggle');
  const customizerPanel = document.getElementById('customizer-panel');
  const customizerClose = document.getElementById('customizer-close');
  const customizerOverlay = document.getElementById('customizer-overlay');

  // Input Field Connectors
  const inputName = document.getElementById('input-name');
  const inputTagline = document.getElementById('input-tagline');
  const inputSummary = document.getElementById('input-summary');
  const inputEmail = document.getElementById('input-email');
  const inputPhone = document.getElementById('input-phone');
  const inputLocation = document.getElementById('input-location');
  const inputGithub = document.getElementById('input-github');

  // Document Fields to modify
  const domName = document.getElementById('resume-name');
  const domTagline = document.getElementById('resume-tagline');
  const domSummary = document.getElementById('resume-summary');
  const domEmail = document.getElementById('resume-email');
  const domPhone = document.getElementById('resume-phone');
  const domLocation = document.getElementById('resume-location');
  const domGithub = document.getElementById('resume-github');
  const footerName = document.getElementById('footer-name');
  const logoText = document.getElementById('resume-logo-text');

  // Toggle Live Edit Customizer Drawers
  const toggleEditMode = (forceState) => {
    const nextState = forceState !== undefined ? forceState : !state.liveEditMode;
    state.liveEditMode = nextState;

    if (state.liveEditMode) {
      customizerPanel.classList.add('open');
      customizerOverlay.classList.add('open');
      document.body.classList.add('live-edit-active');
      enableOnPageEditing();
      syncDomToInputs();
      renderCustomizerLists();
    } else {
      customizerPanel.classList.remove('open');
      customizerOverlay.classList.remove('open');
      document.body.classList.remove('live-edit-active');
      disableOnPageEditing();
    }
  };

  if (customizerToggle) customizerToggle.addEventListener('click', () => toggleEditMode());
  if (customizerClose) customizerClose.addEventListener('click', () => toggleEditMode(false));
  if (customizerOverlay) customizerOverlay.addEventListener('click', () => toggleEditMode(false));

  // Sync DOM elements content to Customizer input fields
  const syncDomToInputs = () => {
    if (inputName) inputName.value = domName.textContent.trim();
    if (inputTagline) inputTagline.value = domTagline.textContent.trim();
    if (inputSummary) inputSummary.value = domSummary.textContent.trim();
    if (inputEmail) inputEmail.value = domEmail.textContent.trim();
    if (inputPhone) inputPhone.value = domPhone.textContent.trim();
    if (inputLocation) inputLocation.value = domLocation.textContent.trim();
    if (inputGithub) inputGithub.value = domGithub.textContent.trim();
  };

  // Two-way synchronization: Input change triggers DOM updates
  const syncInputToDom = (inputElement, domElement, isAttributeName = false) => {
    inputElement.addEventListener('input', (e) => {
      const val = e.target.value;
      domElement.textContent = val;
      if (isAttributeName) {
        if (footerName) footerName.textContent = val;
        if (logoText) {
          // Format logo as First.Last
          const first = val.split(' ')[0] || '';
          const last = val.split(' ')[1] || '';
          logoText.textContent = last ? `${first}.${last}` : first;
        }
      }
    });
  };

  if (inputName && domName) syncInputToDom(inputName, domName, true);
  if (inputTagline && domTagline) syncInputToDom(inputTagline, domTagline);
  if (inputSummary && domSummary) syncInputToDom(inputSummary, domSummary);
  if (inputEmail && domEmail) syncInputToDom(inputEmail, domEmail);
  if (inputPhone && domPhone) syncInputToDom(inputPhone, domPhone);
  if (inputLocation && domLocation) syncInputToDom(inputLocation, domLocation);
  if (inputGithub && domGithub) syncInputToDom(inputGithub, domGithub);

  // Enable direct on-page editing using contenteditable
  const enableOnPageEditing = () => {
    const editables = document.querySelectorAll('.editable-text');
    editables.forEach(node => {
      node.setAttribute('contenteditable', 'true');
      node.setAttribute('spellcheck', 'false');

      // Bind dynamic input synchronization back to Customizer sidebar on changes
      node.addEventListener('input', handleOnPageInput);
      node.addEventListener('blur', handleOnPageBlur);
    });
  };

  const disableOnPageEditing = () => {
    const editables = document.querySelectorAll('.editable-text');
    editables.forEach(node => {
      node.removeAttribute('contenteditable');
      node.removeAttribute('spellcheck');
      node.removeEventListener('input', handleOnPageInput);
      node.removeEventListener('blur', handleOnPageBlur);
    });
  };

  const handleOnPageInput = (e) => {
    const node = e.target;
    const val = node.textContent.trim();

    // 1. Identify static personal profile fields
    const staticField = node.getAttribute('data-field');
    if (staticField) {
      const input = document.getElementById(`input-${staticField}`);
      if (input) input.value = val;
      
      if (staticField === 'name') {
        if (footerName) footerName.textContent = val;
        if (logoText) {
          const parts = val.split(' ');
          logoText.textContent = parts[1] ? `${parts[0]}.${parts[1]}` : parts[0];
        }
      }
      return;
    }

    // 2. Identify experience dynamic fields
    const expId = node.getAttribute('data-exp-id');
    const expField = node.getAttribute('data-exp-field');
    const expBulletId = node.getAttribute('data-exp-bullet-id');

    if (expId !== null) {
      const expIdx = state.experiences.findIndex(x => x.id == expId);
      if (expIdx !== -1) {
        if (expBulletId !== null) {
          state.experiences[expIdx].bullets[expBulletId] = val;
        } else if (expField) {
          state.experiences[expIdx][expField] = val;
        }
        // Sync to customizer controls if open
        renderCustomizerLists();
      }
      return;
    }

    // 3. Identify skills dynamic fields
    const skillId = node.getAttribute('data-skill-id');
    const skillField = node.getAttribute('data-skill-field');
    if (skillId !== null) {
      const skillIdx = state.skills.findIndex(x => x.id == skillId);
      if (skillIdx !== -1) {
        if (skillField === 'name') {
          state.skills[skillIdx].name = val;
        } else if (skillField === 'val') {
          state.skills[skillIdx].val = val;
          // Dynamically adjust skill bar filling
          const barParent = node.closest('.skill-item');
          if (barParent) {
            const fill = barParent.querySelector('.skill-bar-fill');
            if (fill) fill.style.width = val;
          }
        }
        renderCustomizerLists();
      }
      return;
    }

    // 4. Identify projects dynamic fields
    const projId = node.getAttribute('data-proj-id');
    const projField = node.getAttribute('data-proj-field');
    if (projId !== null) {
      const projIdx = state.projects.findIndex(x => x.id == projId);
      if (projIdx !== -1 && projField) {
        state.projects[projIdx][projField] = val;
        renderCustomizerLists();
      }
    }
  };

  const handleOnPageBlur = (e) => {
    // Trims nodes cleanly when they lose focus
    const node = e.target;
    if (node.textContent.trim() === '') {
      // Restore fallback placeholder text if left empty
      node.textContent = node.getAttribute('placeholder') || '';
    }
  };

  // --------------------------------------------------------------------------
  // H. LIST NODES RENDERER (EXPERIENCE, SKILLS, PROJECTS)
  // --------------------------------------------------------------------------
  const sidebarExpContainer = document.getElementById('editor-exp-items');
  const sidebarSkillContainer = document.getElementById('editor-skill-items');
  const sidebarProjContainer = document.getElementById('editor-proj-items');

  const timelineDom = document.getElementById('experience-timeline');
  const skillsDom = document.getElementById('skills-matrix');
  const projectsDom = document.getElementById('projects-grid');

  // 1. Renders the DOM lists on page based on local state
  const renderOnPageLists = () => {
    // RENDER WORK EXPERIENCE
    if (timelineDom) {
      timelineDom.innerHTML = state.experiences.map((exp) => `
        <div class="timeline-item animate-card" data-exp-card-id="${exp.id}">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-header">
              <div>
                <h3 class="role-title editable-text" data-exp-field="role" data-exp-id="${exp.id}">${exp.role}</h3>
                <span class="company-name editable-text" data-exp-field="company" data-exp-id="${exp.id}">${exp.company}</span>
              </div>
              <span class="timeline-date editable-text" data-exp-field="date" data-exp-id="${exp.id}">${exp.date}</span>
            </div>
            <div class="timeline-body">
              <p class="experience-desc editable-text" data-exp-field="desc" data-exp-id="${exp.id}" data-type="textarea">${exp.desc}</p>
              <ul class="experience-bullets" data-exp-id="${exp.id}">
                ${exp.bullets.map((b, bIdx) => `
                  <li class="editable-text" data-exp-bullet-id="${bIdx}" data-exp-id="${exp.id}">${b}</li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>
      `).join('');
    }

    // RENDER SKILLS MATRIX (Grouped by categories in grid cards)
    if (skillsDom) {
      const cats = {
        frontend: { title: "Frontend Architecture", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>' },
        backend: { title: "Backend & Systems", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>' },
        database: { title: "Databases & Data Analytics", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>' },
        sectest: { title: "Quality & Security Systems", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' }
      };

      skillsDom.innerHTML = Object.keys(cats).map(catKey => {
        const catSkills = state.skills.filter(s => s.cat === catKey);
        return `
          <div class="skills-card">
            <h3 class="skills-card-title flex-center gap-2">
              ${cats[catKey].icon}
              <span>${cats[catKey].title}</span>
            </h3>
            <div class="skills-list" data-category="${catKey}">
              ${catSkills.map(s => `
                <div class="skill-item" data-skill-id="${s.id}">
                  <div class="skill-header">
                    <span class="skill-name editable-text" data-skill-field="name" data-skill-id="${s.id}">${s.name}</span>
                    <span class="skill-percentage editable-text" data-skill-field="val" data-skill-id="${s.id}">${s.val}</span>
                  </div>
                  <div class="skill-bar"><div class="skill-bar-fill" style="width: ${s.val}"></div></div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    // RENDER SELECTED PROJECTS
    if (projectsDom) {
      projectsDom.innerHTML = state.projects.map((proj) => `
        <div class="project-card animate-card" data-category="${proj.cat}" data-proj-card-id="${proj.id}">
          <div class="project-card-header">
            <span class="project-tag">${proj.tag}</span>
            <div class="project-links flex-center gap-2">
              <a href="#" aria-label="GitHub Repository"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg></a>
              <a href="#" aria-label="Live Demo"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg></a>
            </div>
          </div>
          <h3 class="project-title editable-text" data-proj-field="title" data-proj-id="${proj.id}">${proj.title}</h3>
          <p class="project-desc editable-text" data-proj-field="desc" data-proj-id="${proj.id}" data-type="textarea">${proj.desc}</p>
          <div class="project-tech">
            ${proj.tech.map(t => `<span>${t}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    // Re-bind contenteditable handlers if live editing is active
    if (state.liveEditMode) {
      enableOnPageEditing();
    }
  };

  // 2. Renders Customizer Form controls based on state arrays
  const renderCustomizerLists = () => {
    // RENDER EXPERIENCE FORM LIST IN SIDEBAR
    if (sidebarExpContainer) {
      sidebarExpContainer.innerHTML = state.experiences.map((exp, idx) => `
        <div class="editor-card-item" data-exp-idx="${idx}">
          <div class="card-item-header">
            <span class="card-item-title">Position #${idx + 1}</span>
            <button class="delete-item-btn" data-action="delete-exp" data-id="${exp.id}" title="Remove Position">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
          <div class="form-group-flat">
            <input type="text" class="custom-input sidebar-exp-field" data-field="role" data-id="${exp.id}" placeholder="Role Title" value="${exp.role}">
          </div>
          <div class="form-group-flat">
            <input type="text" class="custom-input sidebar-exp-field" data-field="company" data-id="${exp.id}" placeholder="Company Name" value="${exp.company}">
          </div>
          <div class="form-group-flat">
            <input type="text" class="custom-input sidebar-exp-field" data-field="date" data-id="${exp.id}" placeholder="Dates" value="${exp.date}">
          </div>
        </div>
      `).join('');
    }

    // RENDER SKILLS FORM LIST IN SIDEBAR
    if (sidebarSkillContainer) {
      sidebarSkillContainer.innerHTML = state.skills.map((s, idx) => `
        <div class="editor-card-item" data-skill-idx="${idx}">
          <div class="card-item-header">
            <span class="card-item-title">Skill Entry #${idx + 1}</span>
            <button class="delete-item-btn" data-action="delete-skill" data-id="${s.id}" title="Remove Skill">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
          <div class="form-group-flat">
            <input type="text" class="custom-input sidebar-skill-field" data-field="name" data-id="${s.id}" placeholder="Skill Name" value="${s.name}">
          </div>
          <div class="form-group-flat">
            <input type="text" class="custom-input sidebar-skill-field" data-field="val" data-id="${s.id}" placeholder="Proficiency (e.g. 90%)" value="${s.val}">
          </div>
        </div>
      `).join('');
    }

    // RENDER PROJECTS FORM LIST IN SIDEBAR
    if (sidebarProjContainer) {
      sidebarProjContainer.innerHTML = state.projects.map((proj, idx) => `
        <div class="editor-card-item" data-proj-idx="${idx}">
          <div class="card-item-header">
            <span class="card-item-title">Project #${idx + 1}</span>
            <button class="delete-item-btn" data-action="delete-proj" data-id="${proj.id}" title="Remove Project">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
          <div class="form-group-flat">
            <input type="text" class="custom-input sidebar-proj-field" data-field="title" data-id="${proj.id}" placeholder="Project Title" value="${proj.title}">
          </div>
          <div class="form-group-flat">
            <input type="text" class="custom-input sidebar-proj-field" data-field="desc" data-id="${proj.id}" placeholder="Short Description" value="${proj.desc}">
          </div>
        </div>
      `).join('');
    }

    // Re-bind all event listeners for sidebar inputs and buttons
    bindSidebarControls();
  };

  // 3. Bind dynamic list-inputs events to state
  const bindSidebarControls = () => {
    // Bind Experience input changes
    document.querySelectorAll('.sidebar-exp-field').forEach(input => {
      input.addEventListener('input', (e) => {
        const id = e.target.getAttribute('data-id');
        const field = e.target.getAttribute('data-field');
        const idx = state.experiences.findIndex(x => x.id == id);
        if (idx !== -1) {
          state.experiences[idx][field] = e.target.value;
          renderOnPageLists();
        }
      });
    });

    // Bind Skill input changes
    document.querySelectorAll('.sidebar-skill-field').forEach(input => {
      input.addEventListener('input', (e) => {
        const id = e.target.getAttribute('data-id');
        const field = e.target.getAttribute('data-field');
        const idx = state.skills.findIndex(s => s.id == id);
        if (idx !== -1) {
          state.skills[idx][field] = e.target.value;
          renderOnPageLists();
        }
      });
    });

    // Bind Projects input changes
    document.querySelectorAll('.sidebar-proj-field').forEach(input => {
      input.addEventListener('input', (e) => {
        const id = e.target.getAttribute('data-id');
        const field = e.target.getAttribute('data-field');
        const idx = state.projects.findIndex(p => p.id == id);
        if (idx !== -1) {
          state.projects[idx][field] = e.target.value;
          renderOnPageLists();
        }
      });
    });

    // Bind Delete item button clicks
    document.querySelectorAll('.delete-item-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('.delete-item-btn');
        if (!actionBtn) return;
        const action = actionBtn.getAttribute('data-action');
        const id = actionBtn.getAttribute('data-id');

        if (action === 'delete-exp') {
          state.experiences = state.experiences.filter(x => x.id != id);
        } else if (action === 'delete-skill') {
          state.skills = state.skills.filter(s => s.id != id);
        } else if (action === 'delete-proj') {
          state.projects = state.projects.filter(p => p.id != id);
        }

        renderOnPageLists();
        renderCustomizerLists();
      });
    });
  };

  // Add position / item callbacks
  const addExpBtn = document.getElementById('add-experience-btn');
  const addSkillBtn = document.getElementById('add-skill-btn');
  const addProjBtn = document.getElementById('add-proj-btn');

  if (addExpBtn) {
    addExpBtn.addEventListener('click', () => {
      const nextId = state.experiences.length > 0 ? Math.max(...state.experiences.map(x => x.id)) + 1 : 0;
      state.experiences.push({
        id: nextId,
        role: "New Professional Title",
        company: "Company Name",
        date: "Year - Year",
        desc: "Summarize key accomplishments and projects solved in this position.",
        bullets: [
          "Delivered outstanding software products in highly competitive fast-paced cycles.",
          "Established standards for code review systems."
        ]
      });
      renderOnPageLists();
      renderCustomizerLists();
    });
  }

  if (addSkillBtn) {
    addSkillBtn.addEventListener('click', () => {
      const nextId = `sk-${Date.now()}`;
      state.skills.push({
        id: nextId,
        name: "New Skill Entry",
        val: "85%",
        cat: "frontend" // Default to frontend, user can edit values and place in categories
      });
      renderOnPageLists();
      renderCustomizerLists();
    });
  }

  if (addProjBtn) {
    addProjBtn.addEventListener('click', () => {
      const nextId = state.projects.length > 0 ? Math.max(...state.projects.map(p => p.id)) + 1 : 0;
      state.projects.push({
        id: nextId,
        title: "Spectacular Web App Prototype",
        tag: "Frontend",
        cat: "frontend",
        desc: "A premium software interface that delivers exceptional responsive metrics, resolving core digital bottlenecks.",
        tech: ["HTML5", "CSS3", "JavaScript"]
      });
      renderOnPageLists();
      renderCustomizerLists();
    });
  }

  // --------------------------------------------------------------------------
  // I. EXPORT PRISTINE PRINT PDF
  // --------------------------------------------------------------------------
  const printAction = () => {
    // Turn off Live Edit mode overlay elements before triggering print layout
    toggleEditMode(false);
    closeDrawer();
    window.print();
  };

  const desktopPrintBtn = document.getElementById('print-resume');
  const panelPrintBtn = document.getElementById('panel-print-btn');

  if (desktopPrintBtn) desktopPrintBtn.addEventListener('click', printAction);
  if (panelPrintBtn) panelPrintBtn.addEventListener('click', printAction);
  if (drawerPrint) drawerPrint.addEventListener('click', printAction);

  // --------------------------------------------------------------------------
  // J. CONTACT FORM METRICS VALIDATION
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;
      const inputs = contactForm.querySelectorAll('input, textarea');

      inputs.forEach(input => {
        const val = input.value.trim();
        const parent = input.closest('.form-group');

        // Reset state
        parent.classList.remove('invalid');

        // Simple validation checks
        if (input.required && val === '') {
          isFormValid = false;
          parent.classList.add('invalid');
        } else if (input.type === 'email' && val !== '') {
          // Check standard email format regex
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(val)) {
            isFormValid = false;
            parent.classList.add('invalid');
          }
        }
      });

      if (isFormValid) {
        // Successful message submission feedback animation
        const originalHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.style.backgroundColor = 'rgb(var(--emerald-primary))';
        submitBtn.style.boxShadow = '0 0 20px rgba(var(--emerald-primary), 0.3)';
        submitBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span>Message Sent Successfully!</span>
        `;

        // Clear form fields
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.style.backgroundColor = '';
          submitBtn.style.boxShadow = '';
          submitBtn.innerHTML = originalHtml;
        }, 3000);
      }
    });

    // Real-time input cleaning alerts
    contactForm.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('blur', (e) => {
        const parent = e.target.closest('.form-group');
        if (e.target.value.trim() !== '') {
          parent.classList.remove('invalid');
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // K. RUN INITIALIZATION PROCEDURES
  // --------------------------------------------------------------------------
  // Triggers lists mapping based on original setup values
  renderOnPageLists();
});
