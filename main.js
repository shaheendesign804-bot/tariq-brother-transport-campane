/**
 * TARIQ AND BROTHERS - Transport & Logistics Website
 * Interactive JavaScript for Navigation, Auto-Scroll Previews, Forms & Counters
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. STICKY NAVBAR & BACK TO TOP BUTTON
  const navbar = document.querySelector('.navbar');
  const backToTop = document.querySelector('.back-to-top-clean');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    if (scrollPos > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (scrollPos > 350) {
      backToTop?.classList.add('visible');
    } else {
      backToTop?.classList.remove('visible');
    }
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 2. MOBILE MENU DRAWER
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerOverlay = document.querySelector('.mobile-drawer-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-menu-link');

  const toggleDrawer = () => {
    mobileToggle?.classList.toggle('active');
    mobileDrawer?.classList.toggle('active');
    drawerOverlay?.classList.toggle('active');
    document.body.style.overflow = mobileDrawer?.classList.contains('active') ? 'hidden' : '';
  };

  mobileToggle?.addEventListener('click', toggleDrawer);
  drawerOverlay?.addEventListener('click', toggleDrawer);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer?.classList.contains('active')) {
        toggleDrawer();
      }
    });
  });

  // 3. HERO LIVE DISPATCH WIDGET ROWS
  const widgetRows = document.querySelectorAll('.widget-service-row');
  widgetRows.forEach(row => {
    row.addEventListener('click', () => {
      widgetRows.forEach(r => r.classList.remove('active'));
      row.classList.add('active');
    });
  });

  // 4. ANIMATED SKILLS PROGRESS BARS
  const skillBars = document.querySelectorAll('.skill-bar-fill-dynamic');
  let skillsAnimated = false;

  const animateSkills = () => {
    skillBars.forEach(bar => {
      const target = bar.getAttribute('data-percent') || '0%';
      bar.style.width = target;
    });
  };

  const skillsSection = document.querySelector('.skills-section');
  if (skillsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
          skillsAnimated = true;
          animateSkills();
        }
      });
    }, { threshold: 0.25 });
    observer.observe(skillsSection);
  } else {
    animateSkills();
  }

  // 5. PROJECT PREVIEW VERTICAL AUTO-SCROLL ANIMATION
  // Requirement:
  // - When the user moves the mouse cursor over any project image, the image should automatically
  //   scroll vertically from top to bottom, showing the complete image like a live website preview.
  // - Smooth scrolling animation should start on hover and stop when the cursor leaves.
  const previewWindows = document.querySelectorAll('.portfolio-scroll-window');

  previewWindows.forEach(win => {
    const img = win.querySelector('.portfolio-scroll-tall-img');
    if (!img) return;

    const calcMaxScroll = () => {
      const frameHeight = win.clientHeight || 360;
      const imgHeight = img.clientHeight || (frameHeight * 2.5);
      return Math.max(0, imgHeight - frameHeight);
    };

    win.addEventListener('mouseenter', () => {
      const maxScroll = calcMaxScroll();
      img.style.transition = 'transform 6s cubic-bezier(0.25, 1, 0.5, 1)';
      img.style.transform = `translateY(-${maxScroll}px)`;
    });

    win.addEventListener('mouseleave', () => {
      img.style.transition = 'transform 2s cubic-bezier(0.25, 1, 0.5, 1)';
      img.style.transform = 'translateY(0px)';
    });

    // Touch tap for mobile preview
    let isTouched = false;
    win.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        isTouched = !isTouched;
        const maxScroll = calcMaxScroll();
        if (isTouched) {
          img.style.transition = 'transform 4.5s ease-in-out';
          img.style.transform = `translateY(-${maxScroll}px)`;
        } else {
          img.style.transition = 'transform 1.5s ease-out';
          img.style.transform = 'translateY(0px)';
        }
      }
    });
  });

  // 6. PORTFOLIO FILTER
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const projectCards = document.querySelectorAll('.portfolio-preview-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter') || 'all';

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filterVal === 'all' || cat === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // 7. TOAST NOTIFICATION UTILITY
  const showToast = (message, title = 'TARIQ AND BROTHERS') => {
    let toast = document.querySelector('.toast-banner');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-banner';
      toast.style.cssText = `
        position: fixed;
        top: 25px;
        right: 25px;
        background: #161f38;
        border-left: 5px solid #0fb5b3;
        color: #ffffff;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 35px rgba(0,0,0,0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 14px;
        font-family: 'Plus Jakarta Sans', sans-serif;
        transform: translateX(140%);
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      `;
      document.body.appendChild(toast);
    }

    toast.innerHTML = `
      <i class="fa-solid fa-circle-check" style="color: #0fb5b3; font-size: 1.5rem;"></i>
      <div>
        <strong style="display:block; font-size: 1rem; color: #ffffff;">${title}</strong>
        <span style="font-size: 0.88rem; color: #b7c7de;">${message}</span>
      </div>
    `;

    toast.style.transform = 'translateX(0)';
    setTimeout(() => {
      toast.style.transform = 'translateX(140%)';
    }, 5500);
  };

  // 8. REQUEST A QUOTE FORM SUBMIT
  const quoteForm = document.getElementById('quoteForm');
  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('quoteName')?.value || 'Client';
    const city = document.getElementById('quoteDeliveryCity')?.value || 'Karachi';
    const freight = document.getElementById('quoteFreightType')?.value || 'General Freight';
    const phone = document.getElementById('quotePhone')?.value || '03018462935';

    showToast(`Thank you, ${name}! Your quote request for ${freight} to ${city} is registered. We will call you at ${phone} promptly.`);
    
    // Auto prompt WhatsApp option
    const waMsg = encodeURIComponent(
      `Hello Tariq and Brothers!\nQuote Request:\n- Client: ${name}\n- Destination: ${city}\n- Freight Type: ${freight}\n- Phone: ${phone}\nPlease provide your best freight rates.`
    );
    setTimeout(() => {
      if (confirm('Would you also like to open WhatsApp to send these quotation details immediately to 03018462935?')) {
        window.open(`https://wa.me/923018462935?text=${waMsg}`, '_blank');
      }
    }, 1000);

    quoteForm.reset();
  });

  // 9. CONTACT FORM SUBMIT (Also saves to Dashboard Inquiries)
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('formName')?.value || 'Client';
    const phone = document.getElementById('formPhone')?.value || '03018462935';
    const service = document.getElementById('formService')?.value || 'Heavy Truck Transportation';
    const message = document.getElementById('formMessage')?.value || '';

    const inquiries = JSON.parse(localStorage.getItem('tb_inquiries') || '[]');
    inquiries.unshift({
      id: Date.now(),
      name,
      phone,
      service,
      message,
      date: new Date().toLocaleDateString()
    });
    localStorage.setItem('tb_inquiries', JSON.stringify(inquiries));
    if (typeof window.renderDashboardData === 'function') window.renderDashboardData();

    showToast(`Thank you, ${name}! Our Karachi dispatch team will call you at ${phone} shortly.`, 'Message Received!');
    contactForm.reset();
  });

  // 10. ACTIVE LINK HIGHLIGHT ON SCROLL
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  });

  // 11. ADMIN & FLEET DISPATCH DASHBOARD (Password: tariq shaheen)
  const defaultDispatches = [
    { id: 1, truck: 'TJB-4092', route: 'KPT Karachi -> Lahore', cargo: '40ft High Cube Container', status: 'In Transit' },
    { id: 2, truck: 'KHI-8814', route: 'Port Qasim -> Islamabad', cargo: 'Industrial Transformer (85T)', status: 'In Transit' },
    { id: 3, truck: 'TJB-2209', route: 'Hawksbay -> Chaman Border', cargo: 'Bonded Commercial Cargo', status: 'Pending' },
    { id: 4, truck: 'KHI-5530', route: 'Karachi -> Torkham', cargo: '20ft Container Chassis', status: 'Delivered' }
  ];

  const getDispatches = () => {
    const raw = localStorage.getItem('tb_dispatches');
    if (!raw) {
      localStorage.setItem('tb_dispatches', JSON.stringify(defaultDispatches));
      return defaultDispatches;
    }
    return JSON.parse(raw);
  };

  window.renderDashboardData = () => {
    const dispatches = getDispatches();
    const inquiries = JSON.parse(localStorage.getItem('tb_inquiries') || '[]');

    const statTrips = document.getElementById('statActiveTrips');
    const statInq = document.getElementById('statInquiriesCount');
    if (statTrips) statTrips.textContent = dispatches.filter(d => d.status !== 'Delivered').length;
    if (statInq) statInq.textContent = inquiries.length;

    const dBody = document.getElementById('dashDispatchTableBody');
    if (dBody) {
      dBody.innerHTML = dispatches.length ? dispatches.map(d => {
        const cls = d.status === 'Delivered' ? 'delivered' : (d.status === 'Pending' ? 'pending' : 'transit');
        return `
          <tr>
            <td><strong>${d.truck}</strong></td>
            <td>${d.route}</td>
            <td>${d.cargo}</td>
            <td><span class="dash-badge ${cls}">${d.status}</span></td>
            <td>
              <button type="button" onclick="cycleDispatchStatus(${d.id})" style="background:#e8f0fe; color:#1d4ed8; border:none; padding:5px 10px; border-radius:6px; font-weight:700; cursor:pointer; margin-right:6px;">Update</button>
              <button type="button" onclick="deleteDispatch(${d.id})" style="background:#fee2e2; color:#dc2626; border:none; padding:5px 10px; border-radius:6px; font-weight:700; cursor:pointer;">Delete</button>
            </td>
          </tr>
        `;
      }).join('') : '<tr><td colspan="5" style="text-align:center; color:#51688f;">No dispatches added yet.</td></tr>';
    }

    const iBody = document.getElementById('dashInquiriesTableBody');
    if (iBody) {
      iBody.innerHTML = inquiries.length ? inquiries.map(q => `
        <tr>
          <td><strong>${q.name}</strong></td>
          <td><a href="tel:${q.phone}" style="color:#1d4ed8; font-weight:700;">${q.phone}</a></td>
          <td>${q.service}</td>
          <td style="max-width:260px;">${q.message}</td>
          <td>
            <button type="button" onclick="deleteInquiry(${q.id})" style="background:#fee2e2; color:#dc2626; border:none; padding:5px 10px; border-radius:6px; font-weight:700; cursor:pointer;">Delete</button>
          </td>
        </tr>
      `).join('') : '<tr><td colspan="5" style="text-align:center; color:#51688f;">No customer inquiries yet. Submissions from the Contact form will appear here.</td></tr>';
    }
  };

  window.cycleDispatchStatus = (id) => {
    const order = ['Pending', 'In Transit', 'Delivered'];
    const list = getDispatches().map(d => {
      if (d.id === id) {
        const nextIdx = (order.indexOf(d.status) + 1) % order.length;
        return { ...d, status: order[nextIdx] };
      }
      return d;
    });
    localStorage.setItem('tb_dispatches', JSON.stringify(list));
    window.renderDashboardData();
  };

  window.deleteDispatch = (id) => {
    const list = getDispatches().filter(d => d.id !== id);
    localStorage.setItem('tb_dispatches', JSON.stringify(list));
    window.renderDashboardData();
  };

  window.deleteInquiry = (id) => {
    const list = JSON.parse(localStorage.getItem('tb_inquiries') || '[]').filter(q => q.id !== id);
    localStorage.setItem('tb_inquiries', JSON.stringify(list));
    window.renderDashboardData();
  };

  const dashAddForm = document.getElementById('dashAddDispatchForm');
  dashAddForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const truck = document.getElementById('dashTruckNo').value.trim();
    const route = document.getElementById('dashRoute').value.trim();
    const cargo = document.getElementById('dashCargo').value.trim();
    const status = document.getElementById('dashStatus').value;
    const list = getDispatches();
    list.unshift({ id: Date.now(), truck, route, cargo, status });
    localStorage.setItem('tb_dispatches', JSON.stringify(list));
    dashAddForm.reset();
    window.renderDashboardData();
  });

  const dashLoginForm = document.getElementById('dashLoginForm');
  dashLoginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const pass = document.getElementById('dashPasswordInput').value.trim();
    const errBox = document.getElementById('dashLoginError');
    if (pass === 'tariq shaheen') {
      errBox.style.display = 'none';
      sessionStorage.setItem('tb_dash_auth', '1');
      document.getElementById('dashLoginCard').style.display = 'none';
      document.getElementById('dashPanelCard').classList.add('active');
      window.renderDashboardData();
      if (typeof window.populateCmsEditors === 'function') window.populateCmsEditors();
    } else {
      errBox.style.display = 'block';
    }
  });
  // 12. FULL WEBSITE CMS EDITOR (Edit Every Page Text & Image Live)
  const getCmsData = () => JSON.parse(localStorage.getItem('tb_cms_data') || '{}');

  window.applyCmsToWebsite = () => {
    const data = getCmsData();

    // Home
    if (data.home) {
      const badge = document.querySelector('#home .hero-badge-pill span');
      const comp = document.querySelector('#home .hero-company-super');
      const titleEl = document.querySelector('#home .hero-main-title');
      const desc = document.querySelector('#home .hero-desc');
      const btn = document.getElementById('heroBookNowBtn');
      const img = document.querySelector('#home .hero-fullwidth-bg');
      if (badge && data.home.badge) badge.textContent = data.home.badge;
      if (comp && data.home.company) comp.textContent = data.home.company;
      if (titleEl && (data.home.title1 || data.home.title2)) {
        const t1 = data.home.title1 || 'Providing Consistently';
        const t2 = data.home.title2 || 'Excellent Logistics';
        titleEl.innerHTML = `${t1}<br><span class="hero-title-highlight">${t2}</span>`;
      }
      if (desc && data.home.desc) desc.textContent = data.home.desc;
      if (btn && data.home.btn) btn.innerHTML = `<i class="fa-solid fa-calendar-check"></i> ${data.home.btn} <span class="btn-check-box"><i class="fa-solid fa-arrow-right"></i></span>`;
      if (img && data.home.img) img.src = data.home.img;
    }

    // About
    if (data.about) {
      const tag = document.querySelector('#about .safe-logistics-tag');
      const title = document.querySelector('#about .about-corp-title');
      const exp = document.querySelector('#about .exp-years-num');
      const desc = document.querySelector('#about .about-corp-lead');
      const img = document.querySelector('#about .about-showcase-img');
      if (tag && data.about.tag) tag.textContent = data.about.tag;
      if (title && data.about.title) title.textContent = data.about.title;
      if (exp && data.about.exp) exp.textContent = data.about.exp;
      if (desc && data.about.desc) desc.innerHTML = data.about.desc;
      if (img && data.about.img) img.src = data.about.img;
    }

    // Services
    if (data.services) {
      const sTitle = document.querySelector('#services .section-title-large');
      const sSub = document.querySelector('#services .section-head-center p');
      if (sTitle && data.services.title) sTitle.textContent = data.services.title;
      if (sSub && data.services.sub) sSub.textContent = data.services.sub;
      const cards = document.querySelectorAll('#services .service-item-card');
      if (Array.isArray(data.services.cards)) {
        cards.forEach((card, i) => {
          const item = data.services.cards[i];
          if (!item) return;
          const t = card.querySelector('.service-card-title');
          const im = card.querySelector('.service-card-img');
          if (t && item.title) t.textContent = item.title;
          if (im && item.img) im.src = item.img;
        });
      }
    }

    // Coverage
    if (data.coverage) {
      const cTitle = document.querySelector('#coverage .section-title-large');
      const cSub = document.querySelector('#coverage .section-head-center p');
      if (cTitle && data.coverage.title) cTitle.textContent = data.coverage.title;
      if (cSub && data.coverage.sub) cSub.textContent = data.coverage.sub;
      const cells = document.querySelectorAll('#coverage .coverage-route-cell');
      if (Array.isArray(data.coverage.cities)) {
        cells.forEach((cell, i) => {
          const item = data.coverage.cities[i];
          if (!item) return;
          const n = cell.querySelector('.route-city-name');
          const s = cell.querySelector('.route-city-sub');
          if (n && item.name) n.textContent = item.name;
          if (s && item.sub) s.textContent = item.sub;
        });
      }
    }

    // Operations & Fleet Gallery
    if (data.operations) {
      const oTitle = document.querySelector('#skills .section-title-large');
      const oSub = document.querySelector('#skills .section-head-center p');
      if (oTitle && data.operations.title) oTitle.textContent = data.operations.title;
      if (oSub && data.operations.sub) oSub.textContent = data.operations.sub;
      const fleetImgs = document.querySelectorAll('#skills img');
      const fleetTitles = document.querySelectorAll('#skills img + div h4');
      if (Array.isArray(data.operations.gallery)) {
        data.operations.gallery.forEach((g, i) => {
          if (fleetImgs[i] && g.img) fleetImgs[i].src = g.img;
          if (fleetTitles[i] && g.title) fleetTitles[i].textContent = g.title;
        });
      }
    }

    // Contact
    if (data.contact) {
      const ct = document.querySelector('#contact .section-title-large');
      const hub = document.querySelector('#contact .contact-box-title');
      const loc = document.querySelector('#contact .contact-location-text');
      if (ct && data.contact.title) ct.textContent = data.contact.title;
      if (hub && data.contact.hub) hub.textContent = data.contact.hub;
      if (loc && data.contact.location) loc.textContent = data.contact.location;
      if (data.contact.phone) {
        document.querySelectorAll('a[href^="tel:"]').forEach(a => {
          a.setAttribute('href', `tel:${data.contact.phone}`);
          if (/\d{7,}/.test(a.textContent)) {
            a.textContent = a.textContent.replace(/\d{7,}/, data.contact.phone);
          }
        });
      }
    }
  };

  window.populateCmsEditors = () => {
    // Home
    document.getElementById('cmsHomeBadge').value = document.querySelector('#home .hero-badge-pill span')?.textContent.trim() || '';
    document.getElementById('cmsHomeCompany').value = document.querySelector('#home .hero-company-super')?.textContent.trim() || '';
    const titleParts = (document.querySelector('#home .hero-main-title')?.innerText || '').split('\n');
    document.getElementById('cmsHomeTitle1').value = titleParts[0]?.trim() || 'Providing Consistently';
    document.getElementById('cmsHomeTitle2').value = document.querySelector('#home .hero-title-highlight')?.textContent.trim() || 'Excellent Logistics';
    document.getElementById('cmsHomeDesc').value = document.querySelector('#home .hero-desc')?.textContent.trim() || '';
    document.getElementById('cmsHomeBtn').value = document.getElementById('heroBookNowBtn')?.textContent.trim() || 'Book Now';
    document.getElementById('cmsHomeImg').value = document.querySelector('#home .hero-fullwidth-bg')?.getAttribute('src') || '';

    // About
    document.getElementById('cmsAboutTag').value = document.querySelector('#about .safe-logistics-tag')?.textContent.trim() || '';
    document.getElementById('cmsAboutTitle').value = document.querySelector('#about .about-corp-title')?.innerText.replace(/\n/g, ' ').trim() || '';
    document.getElementById('cmsAboutExp').value = document.querySelector('#about .exp-years-num')?.textContent.trim() || '';
    document.getElementById('cmsAboutDesc').value = document.querySelector('#about .about-corp-lead')?.textContent.trim() || '';
    document.getElementById('cmsAboutImg').value = document.querySelector('#about .about-showcase-img')?.getAttribute('src') || '';

    // Services
    document.getElementById('cmsServicesTitle').value = document.querySelector('#services .section-title-large')?.textContent.trim() || '';
    document.getElementById('cmsServicesSub').value = document.querySelector('#services .section-head-center p')?.textContent.trim() || '';
    const sWrap = document.getElementById('cmsServicesCardsList');
    if (sWrap) {
      const cards = Array.from(document.querySelectorAll('#services .service-item-card'));
      sWrap.innerHTML = cards.map((card, i) => `
        <div style="background:#f8fafc; border:1px solid #d6e4f7; border-radius:12px; padding:12px;">
          <label class="dash-field-label">Service ${i + 1} Title</label>
          <input type="text" id="cmsSrvTitle_${i}" class="contact-input-styled" value="${(card.querySelector('.service-card-title')?.textContent.trim() || '').replace(/"/g, '&quot;')}">
          <label class="dash-field-label">Service ${i + 1} Image (URL or Upload)</label>
          <div class="dash-upload-box">
            <input type="text" id="cmsSrvImg_${i}" class="contact-input-styled" style="margin-bottom:0;" value="${card.querySelector('.service-card-img')?.getAttribute('src') || ''}">
            <label class="dash-file-btn">Upload <input type="file" accept="image/*" style="display:none;" onchange="handleCmsImageUpload(this, 'cmsSrvImg_${i}')"></label>
          </div>
        </div>
      `).join('');
    }

    // Coverage
    document.getElementById('cmsCovTitle').value = document.querySelector('#coverage .section-title-large')?.textContent.trim() || '';
    document.getElementById('cmsCovSub').value = document.querySelector('#coverage .section-head-center p')?.textContent.trim() || '';
    const cWrap = document.getElementById('cmsCoverageList');
    if (cWrap) {
      const cells = Array.from(document.querySelectorAll('#coverage .coverage-route-cell'));
      cWrap.innerHTML = cells.map((cell, i) => `
        <div style="background:#f8fafc; border:1px solid #d6e4f7; border-radius:12px; padding:12px;">
          <label class="dash-field-label">City ${i + 1} Name</label>
          <input type="text" id="cmsCovName_${i}" class="contact-input-styled" value="${(cell.querySelector('.route-city-name')?.textContent.trim() || '').replace(/"/g, '&quot;')}">
          <label class="dash-field-label">City ${i + 1} Subtitle</label>
          <input type="text" id="cmsCovSub_${i}" class="contact-input-styled" style="margin-bottom:0;" value="${(cell.querySelector('.route-city-sub')?.textContent.trim() || '').replace(/"/g, '&quot;')}">
        </div>
      `).join('');
    }

    // Operations & Fleet Gallery
    document.getElementById('cmsOpsTitle').value = document.querySelector('#skills .section-title-large')?.textContent.trim() || '';
    document.getElementById('cmsOpsSub').value = document.querySelector('#skills .section-head-center p')?.textContent.trim() || '';
    const fWrap = document.getElementById('cmsFleetGalleryList');
    if (fWrap) {
      const fImgs = document.querySelectorAll('#skills img');
      const fTitles = document.querySelectorAll('#skills img + div h4');
      fWrap.innerHTML = Array.from(fImgs).map((imgEl, i) => `
        <div style="background:#f8fafc; border:1px solid #d6e4f7; border-radius:12px; padding:12px;">
          <label class="dash-field-label">Fleet Card ${i + 1} Title</label>
          <input type="text" id="cmsFleetTitle_${i}" class="contact-input-styled" value="${(fTitles[i]?.textContent.trim() || '').replace(/"/g, '&quot;')}">
          <label class="dash-field-label">Fleet Card ${i + 1} Image (URL or Upload)</label>
          <div class="dash-upload-box">
            <input type="text" id="cmsFleetImg_${i}" class="contact-input-styled" style="margin-bottom:0;" value="${imgEl.getAttribute('src') || ''}">
            <label class="dash-file-btn">Upload <input type="file" accept="image/*" style="display:none;" onchange="handleCmsImageUpload(this, 'cmsFleetImg_${i}')"></label>
          </div>
        </div>
      `).join('');
    }

    // Contact
    document.getElementById('cmsContactTitle').value = document.querySelector('#contact .section-title-large')?.textContent.trim() || '';
    document.getElementById('cmsHubTitle').value = document.querySelector('#contact .contact-box-title')?.textContent.trim() || '';
    document.getElementById('cmsPhone').value = document.querySelector('#contact a[href^="tel:"]')?.textContent.trim() || '03018462935';
    document.getElementById('cmsLocation').value = document.querySelector('#contact .contact-location-text')?.textContent.trim() || '';
  };

  window.applyCmsToWebsite();

  // Auto-open Dashboard when accessed via direct link (#dashboard, #admin, #home/admin, or ?admin=1)
  const checkDirectDashboardLink = () => {
    const h = window.location.hash.toLowerCase();
    const s = window.location.search.toLowerCase();
    if (h === '#dashboard' || h.includes('admin') || s.includes('admin')) {
      if (typeof window.openDashboardModal === 'function') {
        window.openDashboardModal();
      }
    }
  };
  checkDirectDashboardLink();
  window.addEventListener('hashchange', checkDirectDashboardLink);
});

window.switchDashTab = (tabId, btnEl) => {
  document.querySelectorAll('.dash-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.dash-tab-panel').forEach(p => p.classList.remove('active'));
  btnEl?.classList.add('active');
  document.getElementById(tabId)?.classList.add('active');
};

window.handleCmsImageUpload = (fileInput, targetInputId) => {
  const file = fileInput.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const input = document.getElementById(targetInputId);
    if (input) input.value = e.target.result;
  };
  reader.readAsDataURL(file);
};

window.saveCmsSection = (section) => {
  const data = JSON.parse(localStorage.getItem('tb_cms_data') || '{}');

  if (section === 'home') {
    data.home = {
      badge: document.getElementById('cmsHomeBadge').value.trim(),
      company: document.getElementById('cmsHomeCompany').value.trim(),
      title1: document.getElementById('cmsHomeTitle1').value.trim(),
      title2: document.getElementById('cmsHomeTitle2').value.trim(),
      desc: document.getElementById('cmsHomeDesc').value.trim(),
      btn: document.getElementById('cmsHomeBtn').value.trim(),
      img: document.getElementById('cmsHomeImg').value.trim()
    };
  } else if (section === 'about') {
    data.about = {
      tag: document.getElementById('cmsAboutTag').value.trim(),
      title: document.getElementById('cmsAboutTitle').value.trim(),
      exp: document.getElementById('cmsAboutExp').value.trim(),
      desc: document.getElementById('cmsAboutDesc').value.trim(),
      img: document.getElementById('cmsAboutImg').value.trim()
    };
  } else if (section === 'services') {
    const cards = Array.from(document.querySelectorAll('#services .service-item-card')).map((_, i) => ({
      title: document.getElementById(`cmsSrvTitle_${i}`)?.value.trim() || '',
      img: document.getElementById(`cmsSrvImg_${i}`)?.value.trim() || ''
    }));
    data.services = {
      title: document.getElementById('cmsServicesTitle').value.trim(),
      sub: document.getElementById('cmsServicesSub').value.trim(),
      cards
    };
  } else if (section === 'coverage') {
    const cities = Array.from(document.querySelectorAll('#coverage .coverage-route-cell')).map((_, i) => ({
      name: document.getElementById(`cmsCovName_${i}`)?.value.trim() || '',
      sub: document.getElementById(`cmsCovSub_${i}`)?.value.trim() || ''
    }));
    data.coverage = {
      title: document.getElementById('cmsCovTitle').value.trim(),
      sub: document.getElementById('cmsCovSub').value.trim(),
      cities
    };
  } else if (section === 'operations') {
    const gallery = Array.from(document.querySelectorAll('#skills img')).map((_, i) => ({
      title: document.getElementById(`cmsFleetTitle_${i}`)?.value.trim() || '',
      img: document.getElementById(`cmsFleetImg_${i}`)?.value.trim() || ''
    }));
    data.operations = {
      title: document.getElementById('cmsOpsTitle').value.trim(),
      sub: document.getElementById('cmsOpsSub').value.trim(),
      gallery
    };
  } else if (section === 'contact') {
    data.contact = {
      title: document.getElementById('cmsContactTitle').value.trim(),
      hub: document.getElementById('cmsHubTitle').value.trim(),
      phone: document.getElementById('cmsPhone').value.trim(),
      location: document.getElementById('cmsLocation').value.trim()
    };
  }

  localStorage.setItem('tb_cms_data', JSON.stringify(data));
  if (typeof window.applyCmsToWebsite === 'function') window.applyCmsToWebsite();
  alert('Changes saved and applied live to the website!');
};

window.resetAllWebsiteEdits = () => {
  if (confirm('Reset all text and images back to original defaults?')) {
    localStorage.removeItem('tb_cms_data');
    location.reload();
  }
};

window.openDashboardModal = () => {
  const overlay = document.getElementById('dashboardOverlay');
  const loginCard = document.getElementById('dashLoginCard');
  const panelCard = document.getElementById('dashPanelCard');
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (sessionStorage.getItem('tb_dash_auth') === '1') {
    loginCard.style.display = 'none';
    panelCard.classList.add('active');
    if (typeof window.renderDashboardData === 'function') window.renderDashboardData();
    if (typeof window.populateCmsEditors === 'function') window.populateCmsEditors();
  } else {
    loginCard.style.display = 'block';
    panelCard.classList.remove('active');
    document.getElementById('dashPasswordInput').value = '';
    document.getElementById('dashLoginError').style.display = 'none';
  }
};

window.closeDashboardModal = () => {
  document.getElementById('dashboardOverlay')?.classList.remove('active');
  document.body.style.overflow = '';
};

window.lockDashboard = () => {
  sessionStorage.removeItem('tb_dash_auth');
  document.getElementById('dashPanelCard')?.classList.remove('active');
  document.getElementById('dashLoginCard').style.display = 'block';
  document.getElementById('dashPasswordInput').value = '';
};
