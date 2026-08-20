// Architectural Blueprint Theme Scripts for Raju Kumar Portfolio

// DOM Ready Handler
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initCounters();
  initTerminal();
});

/* ----------------------------------------------------
   1. NAVBAR & SCROLL HIGHLIGHTING
   ---------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Glass blur transition on scroll
    if (window.scrollY > 20) {
      navbar.classList.add('shadow-xl', 'shadow-black/50', 'bg-blueprint-950/95');
    } else {
      navbar.classList.remove('shadow-xl', 'shadow-black/50', 'bg-blueprint-950/95');
    }

    // Active Section Detection
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ----------------------------------------------------
   2. MOBILE NAVIGATION DRAWER
   ---------------------------------------------------- */
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.replace('fa-bars', 'fa-xmark');
      } else {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.replace('fa-xmark', 'fa-bars');
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.replace('fa-xmark', 'fa-bars');
      });
    });
  }
}

/* ----------------------------------------------------
   3. ANIMATED NUMBER COUNTERS
   ---------------------------------------------------- */
function initCounters() {
  const heroSection = document.getElementById('hero');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      const c1 = document.getElementById('counter1');
      const c2 = document.getElementById('counter2');
      const c3 = document.getElementById('counter3');
      const c4 = document.getElementById('counter4');

      if (c1) animateValue(c1, 0, 4, 1200, "+");
      if (c2) animateValue(c2, 0, 2, 1000, "+");
      if (c3) c3.textContent = "6.96";
      if (c4) animateValue(c4, 0, 100, 1500, "%");
    }
  }, { threshold: 0.3 });

  if (heroSection) {
    observer.observe(heroSection);
  }
}

function animateValue(elem, start, end, duration, suffix = '') {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    elem.innerText = Math.floor(progress * (end - start) + start) + suffix;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      elem.innerText = end + suffix;
    }
  };
  window.requestAnimationFrame(step);
}

/* ----------------------------------------------------
   4. INTERACTIVE TERMINAL CLI
   ---------------------------------------------------- */
const terminalCommands = {
  help: `
  <div class="space-y-1 text-xs">
    <div class="text-white font-bold">// AVAILABLE COMMAND MATRIX:</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-slate-300">
      <div><span class="text-white font-semibold">skills</span> - Query technical skill stack</div>
      <div><span class="text-white font-semibold">projects</span> - Inspect featured software projects</div>
      <div><span class="text-white font-semibold">experience</span> - View industrial experience & training</div>
      <div><span class="text-white font-semibold">education</span> - Query academic qualifications</div>
      <div><span class="text-white font-semibold">contact</span> - Output transmission coordinates</div>
      <div><span class="text-white font-semibold">socials</span> - Direct LinkedIn & GitHub endpoints</div>
      <div><span class="text-white font-semibold">whoami</span> - Display visitor identifier</div>
      <div><span class="text-white font-semibold">hire</span> - Value proposition & hire brief</div>
      <div><span class="text-white font-semibold">clear</span> - Clear terminal viewport</div>
    </div>
  </div>`,

  skills: `
  <div class="space-y-1 text-xs">
    <div class="text-white font-bold">// TECHNICAL MATRIX SPECIFICATIONS:</div>
    <div><span class="text-slate-400 font-semibold">• Languages:</span> Java (Core, OOP, Collections, Multithreading), Python, C, JavaScript</div>
    <div><span class="text-slate-400 font-semibold">• Backend:</span> Spring Boot, RESTful APIs, MVC, Microservices Principles</div>
    <div><span class="text-slate-400 font-semibold">• Database:</span> MySQL, Relational Database Schema Design, SQL Queries</div>
    <div><span class="text-slate-400 font-semibold">• Frontend:</span> HTML5, CSS3, Responsive Architecture</div>
    <div><span class="text-slate-400 font-semibold">• Core CS:</span> Data Structures & Algorithms, OOPs, DBMS</div>
    <div><span class="text-slate-400 font-semibold">• Tooling:</span> Git, GitHub, VS Code, Postman, IntelliJ IDEA</div>
  </div>`,

  projects: `
  <div class="space-y-2 text-xs">
    <div class="text-white font-bold">// FEATURED SYSTEMS:</div>
    <div class="p-2.5 rounded-xl bg-white/5 border border-white/10">
      <span class="text-white font-bold">1. Women Safety Platform</span>
      <span class="text-slate-400 text-[11px] block font-mono">Stack: Java | Spring Boot | MySQL | HTML5 | CSS3 | JS | REST</span>
      <p class="text-slate-300 mt-1">Full stack platform featuring user auth, emergency SOS alerts, incident management, and emergency contact dispatching.</p>
    </div>
    <div class="p-2.5 rounded-xl bg-white/5 border border-white/10">
      <span class="text-white font-bold">2. TimedOps Execution & Logging System</span>
      <span class="text-slate-400 text-[11px] block font-mono">Stack: Java | Spring Boot | REST APIs | Logging Engine</span>
      <p class="text-slate-300 mt-1">Backend service for scheduled background task execution, execution status tracking, and structured event logging.</p>
    </div>
  </div>`,

  experience: `
  <div class="space-y-2 text-xs">
    <div class="text-white font-bold">// INDUSTRIAL TIMELINE:</div>
    <div>
      <span class="text-white font-semibold">• KVCH Placement, Noida</span> <span class="text-slate-500 font-mono">(Jun 2025 – Jul 2025)</span>
      <p class="text-slate-300 pl-3">Full Stack Using Java: Web components (HTML/CSS), requirement gathering & rapid prototyping.</p>
    </div>
    <div>
      <span class="text-white font-semibold">• GLA University</span> <span class="text-slate-500 font-mono">(Jun 2025 – Jul 2025)</span>
      <p class="text-slate-300 pl-3">Java/Spring Boot Training: Backend REST API architecture & TimedOps Logging System.</p>
    </div>
  </div>`,

  education: `
  <div class="space-y-1.5 text-xs">
    <div class="text-white font-bold">// ACADEMIC CREDENTIALS:</div>
    <div><span class="text-white font-semibold">1. B.Tech (CSE)</span> - GLA University, Mathura (2022-2026) | <span class="text-slate-200">CGPA: 6.96</span></div>
    <div><span class="text-white font-semibold">2. Intermediate (12th)</span> - Children's Garden School, Bihar (2019) | <span class="text-slate-200">70.6%</span></div>
    <div><span class="text-white font-semibold">3. High School (10th)</span> - DAV School, Bhabua, Bihar (2021) | <span class="text-slate-200">61.8%</span></div>
  </div>`,

  contact: `
  <div class="space-y-1 text-xs">
    <div class="text-white font-bold">// TRANSMISSION COORDINATES:</div>
    <div><span class="text-slate-400">Email:</span> <a href="mailto:raju.kumar_cs23@gla.ac.in" class="text-white underline font-mono">raju.kumar_cs23@gla.ac.in</a></div>
    <div><span class="text-slate-400">Phone:</span> <a href="tel:+917856031397" class="text-white underline font-mono">+91 7856031397</a></div>
    <div><span class="text-slate-400">Location:</span> Bihar, India</div>
  </div>`,

  socials: `
  <div class="space-y-1 text-xs">
    <div class="text-white font-bold">// DIGITAL ENDPOINTS:</div>
    <div><span class="text-slate-400">LinkedIn:</span> <a href="https://linkedin.com/in/raju-yadav" target="_blank" class="text-white underline font-mono">https://linkedin.com/in/raju-yadav</a></div>
    <div><span class="text-slate-400">GitHub:</span> <a href="https://github.com/Rajuyadav217" target="_blank" class="text-white underline font-mono">https://github.com/Rajuyadav217</a></div>
  </div>`,

  whoami: `
  <div class="text-xs text-slate-300">
    Identity verified: <span class="text-white font-semibold">Guest Engineer / Technical Recruiter</span> reviewing Raju Kumar's systems portfolio.
  </div>`,

  hire: `
  <div class="p-3 rounded-xl bg-white/5 border border-white/20 text-xs space-y-1 font-mono">
    <div class="text-white font-bold">// WHY HIRE RAJU KUMAR?</div>
    <p class="text-slate-200">✓ Strong foundation in Data Structures, Algorithms & OOPs.</p>
    <p class="text-slate-200">✓ Solid backend engineering skills with Spring Boot & REST APIs.</p>
    <p class="text-slate-200">✓ Hands-on project experience with end-to-end full-stack development.</p>
    <p class="text-slate-200">✓ Fast learner, high ownership, and communicative team player.</p>
    <div class="pt-1 text-slate-400">Call / WhatsApp: +91 7856031397 | Email: raju.kumar_cs23@gla.ac.in</div>
  </div>`
};

let commandHistory = [];
let historyIndex = -1;

function initTerminal() {
  const terminalInput = document.getElementById('terminalInput');
  if (!terminalInput) return;

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      submitTerminalCommand();
    } else if (e.key === 'ArrowUp') {
      if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[commandHistory.length - 1 - historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[commandHistory.length - 1 - historyIndex];
      } else if (historyIndex === 0) {
        historyIndex = -1;
        terminalInput.value = '';
      }
    }
  });
}

function submitTerminalCommand() {
  const input = document.getElementById('terminalInput');
  const output = document.getElementById('terminalOutput');
  const command = input.value.trim().toLowerCase();

  if (!command) return;

  commandHistory.push(command);
  historyIndex = -1;

  // Append user command line
  const cmdLine = document.createElement('div');
  cmdLine.className = 'flex items-center gap-2 text-slate-400 text-xs pt-1';
  cmdLine.innerHTML = `<span class="text-white font-bold">$</span> <span class="text-white font-mono">${escapeHtml(input.value)}</span>`;
  output.appendChild(cmdLine);

  // Process command
  const resLine = document.createElement('div');
  resLine.className = 'text-xs pb-1';

  if (command === 'clear') {
    output.innerHTML = `
      <div class="text-white text-xs font-mono">
        Terminal cleared. Type 'help' for available commands.
      </div>
    `;
    input.value = '';
    return;
  } else if (terminalCommands[command]) {
    resLine.innerHTML = terminalCommands[command];
  } else if (command === 'sudo' || command.startsWith('sudo ')) {
    resLine.innerHTML = terminalCommands.hire;
  } else {
    resLine.innerHTML = `<div class="text-slate-400 text-xs font-mono">Command not recognized: '${escapeHtml(command)}'. Type <span class="text-white font-semibold cursor-pointer underline" onclick="runCommandFromChip('help')">help</span> for options.</div>`;
  }

  output.appendChild(resLine);
  input.value = '';
  output.scrollTop = output.scrollHeight;
}

function runCommandFromChip(cmd) {
  const input = document.getElementById('terminalInput');
  input.value = cmd;
  submitTerminalCommand();
  const terminal = document.getElementById('terminal');
  if (terminal) {
    terminal.scrollIntoView({ behavior: 'smooth' });
  }
}

function clearTerminal() {
  const output = document.getElementById('terminalOutput');
  output.innerHTML = `
    <div class="text-white text-xs font-mono">
      Terminal cleared. Type 'help' for available commands.
    </div>
  `;
}

function escapeHtml(string) {
  return String(string).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ----------------------------------------------------
   5. PROJECT DETAILS MODAL
   ---------------------------------------------------- */
const projectData = {
  womenSafety: {
    title: 'Women Safety Platform',
    github: 'https://github.com/Rajuyadav217',
    content: `
      <div class="space-y-4">
        <div>
          <h4 class="text-base font-bold text-white mb-1">Executive Summary</h4>
          <p class="text-slate-300">
            The Women Safety Platform is a comprehensive digital architecture engineered to provide rapid emergency assistance, personal security tools, and transparent incident management.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span class="text-xs font-mono text-white block font-semibold">// Backend Architecture</span>
            <span class="text-xs text-slate-300">Spring Boot REST Controllers, JPA Repositories, MySQL Database</span>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span class="text-xs font-mono text-white block font-semibold">// Frontend Interface</span>
            <span class="text-xs text-slate-300">Responsive HTML5, CSS3, JavaScript DOM & Async Fetch APIs</span>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-bold text-white mb-2 font-mono">// Core Functional Modules:</h4>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-300">
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-circle-check text-white mt-1"></i>
              <span><strong>User Authentication & Profiles:</strong> Role-based access and secure user credentials management.</span>
            </li>
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-circle-check text-white mt-1"></i>
              <span><strong>Instant SOS Alert System:</strong> Emergency dispatch trigger notifying predefined emergency contacts.</span>
            </li>
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-circle-check text-white mt-1"></i>
              <span><strong>Complaint & Incident Tracking:</strong> Workflow for filing, reviewing, and tracking resolution status of safety incidents.</span>
            </li>
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-circle-check text-white mt-1"></i>
              <span><strong>Emergency Contact Directory:</strong> Quick dial and real-time retrieval of safety helplines.</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-bold text-white mb-1 font-mono">// Raju's Engineering Contribution:</h4>
          <p class="text-xs text-slate-400 leading-relaxed">
            Spearheaded UI design, crafted normalized MySQL database schemas, implemented Spring Boot backend business logic and REST endpoints, completed unit and integration testing, and managed repository deployment.
          </p>
        </div>
      </div>
    `
  },
  timedOps: {
    title: 'TimedOps Execution & Logging System',
    github: 'https://github.com/Rajuyadav217',
    content: `
      <div class="space-y-4">
        <div>
          <h4 class="text-base font-bold text-white mb-1">Executive Summary</h4>
          <p class="text-slate-300">
            TimedOps is an automated backend execution and operational logging engine built during Java/Spring Boot industrial training at GLA University to streamline scheduled backend task execution and real-time auditability.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span class="text-xs font-mono text-white block font-semibold">// Core Framework</span>
            <span class="text-xs text-slate-300">Java 17+, Spring Boot 3, RESTful Architecture</span>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span class="text-xs font-mono text-white block font-semibold">// Logging & Scheduling</span>
            <span class="text-xs text-slate-300">Spring Task Scheduling, SLF4J / Logback Logging Pipeline</span>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-bold text-white mb-2 font-mono">// Core Functional Modules:</h4>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-300">
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-circle-check text-white mt-1"></i>
              <span><strong>Automated Background Scheduling:</strong> Handles asynchronous operations without blocking user threads.</span>
            </li>
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-circle-check text-white mt-1"></i>
              <span><strong>Operational Logging Pipeline:</strong> Captures execution start time, duration, status codes, and error traces.</span>
            </li>
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-circle-check text-white mt-1"></i>
              <span><strong>RESTful Management Endpoints:</strong> APIs for inspecting historical execution records and triggering job cycles.</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-bold text-white mb-1 font-mono">// Raju's Engineering Contribution:</h4>
          <p class="text-xs text-slate-400 leading-relaxed">
            Constructed service architecture, configured Spring Boot REST controllers and service beans, implemented scheduled task handlers, and validated API responses.
          </p>
        </div>
      </div>
    `
  }
};

function openProjectModal(projectId) {
  const modal = document.getElementById('projectModal');
  const title = document.getElementById('modalProjectTitle');
  const content = document.getElementById('modalProjectContent');
  const githubLink = document.getElementById('modalGithubLink');

  const data = projectData[projectId];
  if (!data) return;

  title.innerText = data.title;
  content.innerHTML = data.content;
  githubLink.href = data.github;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

/* ----------------------------------------------------
   6. RESUME MODAL
   ---------------------------------------------------- */
function openResumeModal() {
  const modal = document.getElementById('resumeModal');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeResumeModal() {
  const modal = document.getElementById('resumeModal');
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

// Close modals on Escape key or backdrop click
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeResumeModal();
    closeProjectModal();
  }
});

window.addEventListener('click', (e) => {
  const resumeModal = document.getElementById('resumeModal');
  const projectModal = document.getElementById('projectModal');
  if (e.target === resumeModal) closeResumeModal();
  if (e.target === projectModal) closeProjectModal();
});

/* ----------------------------------------------------
   7. UTILITIES: CLIPBOARD TOAST & CONTACT FORM
   ---------------------------------------------------- */
function copyToClipboard(text, message = 'Copied to clipboard!') {
  navigator.clipboard.writeText(text).then(() => {
    showToast(message);
  }).catch(() => {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    showToast(message);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  toastMessage.textContent = message;

  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 3000);
}

function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;

  const mailtoLink = `mailto:raju.kumar_cs23@gla.ac.in?subject=${encodeURIComponent(`[Portfolio Transmission] ${subject}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
  
  window.open(mailtoLink, '_blank');

  const formSuccess = document.getElementById('formSuccess');
  formSuccess.classList.remove('hidden');
  document.getElementById('contactForm').reset();

  showToast('Transmission client triggered!');
}
