document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       THEME MANAGER & PANEL TUNER
       ========================================================================== */
    const themeButtons = document.querySelectorAll('.theme-option');
    const htmlElement = document.documentElement;
    
    // Command Center Panel Selectors
    const panelEnterprise = document.getElementById('panel-enterprise');
    const panelCyber = document.getElementById('panel-cyber');
    const panelCorporate = document.getElementById('panel-corporate');
    const consoleTitle = document.getElementById('console-title');
    const terminalInputField = document.getElementById('terminal-input-field');

    function setActivePanel(theme) {
        // Hide all panels
        panelEnterprise.classList.add('hidden');
        panelCyber.classList.add('hidden');
        panelCorporate.classList.add('hidden');

        if (theme === 'enterprise') {
            panelEnterprise.classList.remove('hidden');
            consoleTitle.textContent = 'it-operations-dashboard --status=active';
        } else if (theme === 'cyber') {
            panelCyber.classList.remove('hidden');
            consoleTitle.textContent = 'noc-terminal --interface=wan0 --secure=true';
            // Refocus terminal input on panel activation
            setTimeout(() => {
                terminalInputField.focus();
            }, 100);
        } else if (theme === 'corporate') {
            panelCorporate.classList.remove('hidden');
            consoleTitle.textContent = 'it-service-desk --portal=external';
        }
    }

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTheme = btn.getAttribute('data-theme-target');
            
            // Update active button UI (radiogroup attributes)
            themeButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-checked', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-checked', 'true');
            
            // Set the theme on the HTML element
            htmlElement.setAttribute('data-theme', targetTheme);
            
            // Enable corresponding console panel
            setActivePanel(targetTheme);
            
            // Save preference to localStorage
            localStorage.setItem('jonathan-portfolio-theme', targetTheme);
        });
    });

    // Load saved theme preference
    const savedTheme = localStorage.getItem('jonathan-portfolio-theme') || 'enterprise';
    const targetBtn = document.querySelector(`[data-theme-target="${savedTheme}"]`);
    if (targetBtn) {
        targetBtn.click();
    } else {
        setActivePanel('enterprise');
    }

    /* ==========================================================================
       ENTERPRISE LIVE FEED SIMULATOR
       ========================================================================== */
    const logFeed = document.getElementById('enterprise-log-feed');
    const logPool = [
        { type: 'SYS', text: 'DHCP leases synchronized for 410 workstation endpoints.' },
        { type: 'SEC', text: 'Weekly firewall configuration audit: 0 critical vulnerabilities flagged.' },
        { type: 'AD', text: 'Corporate GPO policies successfully replicated across active nodes.' },
        { type: 'SYS', text: 'Labcorp barcode peripherals checked. Interface status: OPERATIONAL.' },
        { type: 'NET', text: 'Regional L3 router routes converged. Static route optimization: COMPLETED.' },
        { type: 'SEC', text: 'Access control audit triggered. Automated full database backup completed.' },
        { type: 'SYS', text: 'Field dispatch alert: Dell spare inventory audit synced in 24h cycle.' },
        { type: 'NET', text: 'VOIP/IPTV provisioning template successfully loaded for node clusters.' }
    ];

    function getRandomTime() {
        const now = new Date();
        const hrs = String(now.getHours()).padStart(2, '0');
        const mins = String(now.getMinutes()).padStart(2, '0');
        const secs = String(now.getSeconds()).padStart(2, '0');
        return `[${hrs}:${mins}:${secs}]`;
    }

    function rotateFeedLogs() {
        if (!logFeed) return;
        
        // Remove the oldest log item (first in list)
        if (logFeed.children.length >= 4) {
            logFeed.removeChild(logFeed.firstElementChild);
        }

        // Pick a random entry
        const entry = logPool[Math.floor(Math.random() * logPool.length)];
        
        // Determine styling class based on type
        let badgeClass = 'bg';
        if (entry.type === 'AD') badgeClass = 'ad';
        if (entry.type === 'NET') badgeClass = 'net';
        if (entry.type === 'SEC') badgeClass = 'sec';

        // Append new element
        const li = document.createElement('li');
        li.style.opacity = '0';
        li.innerHTML = `<span class="time">${getRandomTime()}</span> <span class="tag ${badgeClass}">${entry.type}</span> ${entry.text}`;
        logFeed.appendChild(li);
        
        // Fade in
        setTimeout(() => {
            li.style.transition = 'opacity 0.5s ease';
            li.style.opacity = '1';
        }, 50);
    }

    // Run syslog rotator every 7 seconds
    setInterval(rotateFeedLogs, 7000);

    /* ==========================================================================
       CORPORATE SELF-DIAGNOSE AUDIT
       ========================================================================== */
    const btnDiagnose = document.getElementById('btn-self-diagnose');
    const diagSpinner = document.getElementById('diag-spinner');
    const diagResult = document.getElementById('diag-result');

    if (btnDiagnose) {
        btnDiagnose.addEventListener('click', () => {
            btnDiagnose.disabled = true;
            btnDiagnose.textContent = 'Running Integrity Audit...';
            diagSpinner.classList.remove('hidden');
            diagResult.classList.add('hidden');

            setTimeout(() => {
                btnDiagnose.disabled = false;
                btnDiagnose.textContent = 'Run Interactive Integrity Audit';
                diagSpinner.classList.add('hidden');
                
                // Show result with checkmarks
                diagResult.classList.remove('hidden');
                diagResult.innerHTML = '🛡️ SLA Check: 100% Met | Backups: Safe | AD Directory: Secure';
            }, 1800);
        });
    }

    /* ==========================================================================
       NOC TERMINAL CONSOLE LOGIC
       ========================================================================== */
    const terminalOutputPane = document.getElementById('terminal-output-pane');
    const terminalInputFieldForm = document.getElementById('terminal-input-field');

    // Portfolio Data in Text Format
    const JONATHAN_BIO = 
        `Highly skilled IT Specialist with a decade of experience ensures high-availability operations. ` +
        `Proven record in executing regional workstation deployments, domain directory administration, and ` +
        `diagnosing complex network issues under rigid service-level metrics.`;

    const SKILLS_TEXT = 
        `------------------------------------------------------------\n` +
        `| CATEGORY                | TECHNOLOGIES                   |\n` +
        `------------------------------------------------------------\n` +
        `| Systems & AD            | Win 10/11 Enterprise, AD, GPOs|\n` +
        `| Infrastructure & WAN    | LANs, Routers, L2/L3 Switches  |\n` +
        `| Communications & Telecom| VOIP, IPTV, GPON Fiber Fibers  |\n` +
        `| Hardening & Backup      | Access Control, Firewalls, ACLs|\n` +
        `| Remote webinar/support  | LogMeIn Central, WebEx, Teams  |\n` +
        `| Logistical Engineering  | Spares Logistics, Inventory    |\n` +
        `------------------------------------------------------------`;

    const EXPERIENCE_TEXT = 
        `1. Computer System Specialist (Full-time) @ Labcorp (2024 - Present)\n` +
        `   - Deployed, managed and troubleshooted high-density Windows 10/11 Enterprise fleets.\n` +
        `   - Handled logistical ordering, inventories, and return cycles under strict SLAs.\n` +
        `   - Utilized Active Directory for PC management, OU organization, and security groups.\n` +
        `\n` +
        `2. Service Desk Analyst (Full-time) @ VileTech Computer Solutions (2023 - 2024)\n` +
        `   - Administered network servers, system updates, and automated server backups.\n` +
        `   - Hardened system perimeter through rigorous firewalls, access controls, and ACLs.\n` +
        `   - Established first internal knowledge wiki to housing documentation and IT policies.\n` +
        `\n` +
        `3. NOC Technical Analyst Tier II (Full-time) @ Hotwire Communications Ltd (2015 - 2018)\n` +
        `   - Escalation gateway resolving tier-1, tier-2, and tier-3 outage events.\n` +
        `   - Provisioned VOIP, IPTV media systems, and advanced optical data pipelines remotely.\n` +
        `\n` +
        `4. Information Technology Analyst (Contract) @ Davis Vision (2014 - 2014)\n` +
        `   - Managed regional corporate system migrations, peripheral mapping, and server installations.\n` +
        `\n` +
        `5. Field Services Engineer (Contract) @ Dell Technologies (2013 - 2014)\n` +
        `   - Performed hardware components diagnostics and parts swaps within 24h SLAs.\n` +
        `\n` +
        `6. Field Services Engineer (Contract) @ Unisys (2013 - 2013)\n` +
        `   - Managed enterprise storage disk array replacements and server certifications.`;

    const EDUCATION_TEXT = 
        `Bachelor of Science Degree (B.S.), Network Security & Technology Forensic\n` +
        `University of Advancing Technology (Class of 2014)\n` +
        `Curriculum focuses: Cryptography, penetration testing, database security, systems forensics, and WAN disaster recovery strategies.`;

    function appendTerminalLine(text, isCommand = false) {
        if (!terminalOutputPane) return;

        const div = document.createElement('div');
        div.className = 'terminal-line';
        
        if (isCommand) {
            div.innerHTML = `<span class="terminal-user-command">visitor@jonathan-lim:~$ ${text}</span>`;
        } else {
            div.innerHTML = text.replace(/\n/g, '<br>').replace(/ /g, '&nbsp;');
        }
        
        terminalOutputPane.appendChild(div);
        
        // Autoscroll
        terminalOutputPane.scrollTop = terminalOutputPane.scrollHeight;
    }

    if (terminalInputFieldForm) {
        terminalInputFieldForm.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const commandText = terminalInputFieldForm.value.trim();
                terminalInputFieldForm.value = '';

                if (commandText === '') return;

                // 1. Output command line
                appendTerminalLine(commandText, true);

                // 2. Parse command
                const lowerCmd = commandText.toLowerCase();
                
                setTimeout(() => {
                    if (lowerCmd === 'help') {
                        appendTerminalLine(
                            `Available diagnostic operations:\n` +
                            `  about            - Executive summary of Jonathan Lim's profile\n` +
                            `  skills           - Technical capabilities matrices\n` +
                            `  experience       - Full career history details\n` +
                            `  education        - Academic records and degrees\n` +
                            `  system-health    - Perform automated network and server self-diagnostics\n` +
                            `  contact          - Service portal dispatch channels\n` +
                            `  sudo             - Run advanced root privileges scan (Easter Egg!)\n` +
                            `  clear            - Clear console log history`
                        );
                    } else if (lowerCmd === 'about') {
                        appendTerminalLine(JONATHAN_BIO);
                    } else if (lowerCmd === 'skills') {
                        appendTerminalLine(SKILLS_TEXT);
                    } else if (lowerCmd === 'experience') {
                        appendTerminalLine(EXPERIENCE_TEXT);
                    } else if (lowerCmd === 'education') {
                        appendTerminalLine(EDUCATION_TEXT);
                    } else if (lowerCmd === 'clear') {
                        terminalOutputPane.innerHTML = '';
                    } else if (lowerCmd === 'contact') {
                        appendTerminalLine(
                            `Service Portal Dispatch Channels:\n` +
                            `  Email Dispatch:  jlimportfolio@gmail.com\n` +
                            `  LinkedIn Card:   linkedin.com/in/jonathan-lim-77a9256a\n` +
                            `  Territory:       Philadelphia, PA / Southern NJ Tri-state`
                        );
                    } else if (lowerCmd === 'system-health') {
                        appendTerminalLine(`[!] Initiating system audit scan sequence...`);
                        
                        setTimeout(() => {
                            appendTerminalLine(`[+] Pinging WAN Router gateway (192.168.122.1)... SUCCESS (0.8ms)`);
                        }, 200);

                        setTimeout(() => {
                            appendTerminalLine(`[+] Checking Active Directory synchronization status... OPERATIONAL`);
                        }, 500);

                        setTimeout(() => {
                            appendTerminalLine(`[+] Verifying GPO policies replication checksum... VALID`);
                        }, 800);

                        setTimeout(() => {
                            appendTerminalLine(
                                `[+] Memory Integrity: 32GiB RAM | Swap: 8GB ZRAM configured\n` +
                                `[+] Core BBR Congestion Control: ACTIVE\n` +
                                `[✔] OVERALL PORTFOLIO STATUS: EXTREMELY HEALTHY`
                            );
                        }, 1200);
                        
                    } else if (lowerCmd.startsWith('sudo')) {
                        appendTerminalLine(`[!] CRITICAL WARNING: DECRYPTING LOCAL PRIVILEGED PORT PORTS...`);
                        
                        setTimeout(() => {
                            appendTerminalLine(`[+] ROOT KEY REPLICATED. INITIALIZING SECURE SHELL SYSTEM SWEEP...`);
                        }, 300);

                        setTimeout(() => {
                            appendTerminalLine(
                                `=====================================================\n` +
                                `        JONATHAN LIM SECURITY SWEEP DETECTED         \n` +
                                `=====================================================\n` +
                                `  [+] Threat Signature audit:  CLEAN (Mini Shai-Hulud worm excluded)\n` +
                                `  [+] Active DMZ Firewalls:   ENFORCED (NFTables active)\n` +
                                `  [+] Port Probe bans active:  FAIL2BAN active on vm-dmz\n` +
                                `  [✔] SYSTEM SECURED: Regional endpoints certified.`
                            );
                        }, 1000);

                    } else {
                        appendTerminalLine(`command not found: '${commandText}'. Type 'help' to review directory triggers.`);
                    }
                }, 150);
            }
        });
    }

    /* ==========================================================================
       SUPPORT PORTAL INCIDENT FORM HANDLER
       ========================================================================== */
    const supportForm = document.getElementById('support-incident-form');
    const submitBtn = document.getElementById('btn-submit-ticket');
    const submitSpinner = document.getElementById('submit-spinner');
    const successReceipt = document.getElementById('ticket-success-receipt');
    
    // Receipt element targets
    const receiptTicketId = document.getElementById('receipt-ticket-id');
    const receiptUrgencyVal = document.getElementById('receipt-urgency-val');
    const receiptCreatedTime = document.getElementById('receipt-created-time');
    const resetTicketFormBtn = document.getElementById('btn-reset-ticket-form');

    if (supportForm) {
        supportForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Disable button and show spinner
            submitBtn.disabled = true;
            submitSpinner.classList.remove('hidden');

            const requesterName = document.getElementById('requester-name').value;
            const requesterEmail = document.getElementById('requester-email').value;
            const ticketCategory = document.getElementById('ticket-category').value;
            const ticketUrgency = document.getElementById('ticket-urgency').value;

            // Generate Randomized Ticket ID: INC-YYYY-MMDD-XXXX
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const randomCode = Math.floor(1000 + Math.random() * 9000);
            const ticketId = `INC-${year}-${month}${day}-${randomCode}`;

            // Create timestamp
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const formattedTime = `${year}-${month}-${day} ${hours}:${minutes}`;

            setTimeout(() => {
                // Hide spinner
                submitSpinner.classList.add('hidden');
                submitBtn.disabled = false;

                // Pop success details on receipt
                receiptTicketId.textContent = ticketId;
                receiptCreatedTime.textContent = formattedTime;
                
                // Urgency style on badge
                receiptUrgencyVal.textContent = ticketUrgency.toUpperCase();
                receiptUrgencyVal.className = 'badge';
                if (ticketUrgency === 'low') {
                    receiptUrgencyVal.classList.add('badge-success');
                } else if (ticketUrgency === 'medium') {
                    receiptUrgencyVal.style.backgroundColor = 'rgba(245, 158, 11, 0.15)';
                    receiptUrgencyVal.style.color = 'var(--secondary-color)';
                } else if (ticketUrgency === 'high' || ticketUrgency === 'critical') {
                    receiptUrgencyVal.style.backgroundColor = 'rgba(239, 68, 68, 0.15)';
                    receiptUrgencyVal.style.color = 'var(--accent-error)';
                }

                // Smoothly fade out form and fade in receipt
                supportForm.classList.add('hidden');
                successReceipt.classList.remove('hidden');
            }, 1200);
        });
    }

    if (resetTicketFormBtn) {
        resetTicketFormBtn.addEventListener('click', () => {
            // Reset form input values
            supportForm.reset();
            
            // Switch panels
            successReceipt.classList.add('hidden');
            supportForm.classList.remove('hidden');
        });
    }

    /* ==========================================================================
       ACTIVE NAVIGATION SCROLL TRACKER
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 160; // adjust offsets for navbar heights

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Corner-case: if scrolled to bottom
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
            currentSectionId = 'contact';
        }

        navItems.forEach(item => {
            item.classList.remove('active');
            const href = item.getAttribute('href');
            
            if (href === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });

    // Update Footer Copyright Year automatically
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
