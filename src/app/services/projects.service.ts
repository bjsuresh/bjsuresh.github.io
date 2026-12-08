import { Injectable } from '@angular/core';

export interface Project {
  id: string;
  number: string;
  icon: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  statIcon: string;
  statLabel: string;
  /** Card / header image (16:10 WebP in public/images/projects) */
  cover: string;
  screenshots: string[];
  /** Public demo, shown as a "Live demo" button on the detail page */
  liveUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  readonly projects: Project[] = [
        {
      id: 'web-client',
      number: '01',
      icon: 'fa-laptop-code',
      category: 'Web Application',
      title: 'E-Logbook Application',
      description: 'Dynamic E-Logbook web application built with vanilla JavaScript for optimal performance. Features include responsive design, real-time updates, interactive UI components, and efficient data handling.',
      tags: ['JavaScript', 'HTML5', 'CSS3', 'REST API'],
      statIcon: 'fa-code',
      statLabel: 'Vanilla JS',
      cover: 'images/projects/web-client.webp',
      screenshots: [
        '/assets/logbook/Screenshot 2026-07-01 124128.png',
        '/assets/logbook/Screenshot 2026-07-01 124219.png',
        '/assets/logbook/Screenshot 2026-07-01 182659.png',
        '/assets/logbook/Screenshot 2026-07-01 182715.png',
        '/assets/logbook/Screenshot 2026-07-01 182736.png',
        '/assets/logbook/Screenshot 2026-07-01 182819.png',
        '/assets/logbook/Screenshot 2026-07-01 182835.png',
        '/assets/logbook/Screenshot 2026-07-01 182849.png',
        '/assets/logbook/Screenshot 2026-07-01 182908.png',
        '/assets/logbook/Screenshot 2026-07-01 182917.png',
        '/assets/logbook/Screenshot 2026-07-01 182947.png'
      ]
    },

    {
      id: 'sama-mobile-app',
      number: '02',
      icon: 'fa-mobile-alt',
      category: 'Mobile App',
      title: 'SAMA Mobile App',
      description: 'First-generation SAMA mobile app for plant operators, built with Ionic and Cordova: real-time data views, trend and historical charts, custom view pages, reports and user administration on the go.',
      tags: ['Ionic', 'Angular', 'Cordova', 'TypeScript'],
      statIcon: 'fa-rocket',
      statLabel: 'Live',
      cover: 'images/projects/sama-mobile-app.webp',
      screenshots: [
        '/assets/Mobile Apk/Screenshot 2026-07-01 234203.png',
        '/assets/Mobile Apk/Screenshot 2026-07-01 234251.png',
        '/assets/Mobile Apk/Screenshot 2026-07-01 234319.png'
      ]
    },
    {
      id: 'sama-mobile-app-v2',
      number: '03',
      icon: 'fa-mobile-alt',
      category: 'Mobile App',
      title: 'SAMA Mobile App V2',
      description: 'Second-generation SAMA mobile app rebuilt on Capacitor with a modern UI: live monitoring with real-time charts, gauges and heatmaps, a page and widget builder, offline support and push notifications, all integrated with enterprise .NET REST APIs.',
      tags: ['Ionic', 'Angular', 'Capacitor', '.NET & REST API'],
      statIcon: 'fa-rocket',
      statLabel: 'Live',
      cover: 'images/projects/sama-mobile-app-v2.webp',
      screenshots: [
        '/assets/Mobile Apk2/Screenshot 2026-07-01 145344.png',
        '/assets/Mobile Apk2/Screenshot 2026-07-01 145356.png',
        '/assets/Mobile Apk2/Screenshot 2026-07-01 145407.png',
        '/assets/Mobile Apk2/Screenshot 2026-07-01 145417.png',
        '/assets/Mobile Apk2/Screenshot 2026-07-01 145425.png',
        '/assets/Mobile Apk2/Screenshot 2026-07-01 145436.png',
        '/assets/Mobile Apk2/Screenshot 2026-07-01 145446.png',
        '/assets/Mobile Apk2/Screenshot 2026-07-01 145451.png'
      ]
    },
    {
      id: 'e-logbook',
      number: '04',
      icon: 'fa-book',
      category: 'Mobile App',
      title: 'E-Logbook Mobile App',
      description: 'Digital logbook application for efficient record-keeping and data management. Features include real-time data entry, report generation, user authentication, and seamless synchronization with backend services.',
      tags: ['Ionic', 'Angular', 'Capacitor', '.NET & REST API'],
      statIcon: 'fa-star',
      statLabel: 'Featured',
      cover: 'images/projects/e-logbook.webp',
      screenshots: [
        '/assets/elogbook apk/Screenshot 2026-07-01 182111.png',
        '/assets/elogbook apk/Screenshot 2026-07-01 182122.png',
        '/assets/elogbook apk/Screenshot 2026-07-01 182134.png',
        '/assets/elogbook apk/Screenshot 2026-07-01 182146.png',
        '/assets/elogbook apk/Screenshot 2026-07-01 182200.png',
        '/assets/elogbook apk/Screenshot 2026-07-01 182211.png',
        '/assets/elogbook apk/Screenshot 2026-07-01 182226.png'
      ]
    },
    {
      id: 'ae-web-client',
      number: '05',
      icon: 'fa-chart-line',
      category: 'Web Application',
      title: 'AE Web Client',
      description: 'Alarm and event analytics web client featuring KPI radar charts, alarm performance indicators, and steady-state/upset-state visualizations for operational monitoring and diagnostics.',
      tags: ['Angular', 'TypeScript', 'D3.js', 'REST API'],
      statIcon: 'fa-chart-line',
      statLabel: 'Analytics',
      cover: 'images/projects/ae-web-client.webp',
      screenshots: [
        '/assets/AE Webclient/login.png',
        '/assets/AE Webclient/realtime_alrms&events.png',
        '/assets/AE Webclient/alarms_tables.png',
        '/assets/AE Webclient/system_alarm.png',
        '/assets/AE Webclient/operatoraction.png',
        '/assets/AE Webclient/freq_analysis.png',
        '/assets/AE Webclient/freq_analysis2.png',
        '/assets/AE Webclient/analysis_settings.png',
        '/assets/AE Webclient/edit_control.png',
        '/assets/AE Webclient/edit_control2.png',
        '/assets/AE Webclient/reports_viewer.png',
        '/assets/AE Webclient/settings.png',
        '/assets/AE Webclient/KPI Radar Chart.jpg',
        '/assets/AE Webclient/Alarm Performance Indication Bar chart.jpg',
        '/assets/AE Webclient/SteadystateandUpsetstate.jpg'
      ]
    },
    {
      id: 'sama-website',
      number: '06',
      icon: 'fa-globe',
      category: 'Website',
      title: 'SAMA Website',
      description: 'Modern, responsive corporate website with dynamic content management, SEO optimization, interactive components, and seamless user experience across all devices and platforms.',
      tags: ['Angular', 'TypeScript', 'SCSS', 'Responsive'],
      statIcon: 'fa-desktop',
      statLabel: 'Web',
      cover: 'images/projects/sama-website.webp',
      screenshots: [
        '/assets/Website/Screenshot 2026-07-01 123708.png',
        '/assets/Website/Screenshot 2026-07-01 123755.png',
        '/assets/Website/Screenshot 2026-07-01 123847.png',
        '/assets/Website/Screenshot 2026-07-01 123907.png'
      ]
    },
    {
      id: 'logbook-assistant',
      number: '07',
      icon: 'fa-robot',
      category: 'Mobile App',
      title: 'Logbook Assistant Chatbot',
      description: 'AI-powered chatbot assistant for logbook operations. Enables operators to query records, log events, and get contextual guidance through a conversational interface built as a cross-platform Ionic mobile app.',
      tags: ['Ionic', 'Angular', 'Capacitor', 'AI Chatbot'],
      statIcon: 'fa-comments',
      statLabel: 'AI Assistant',
      cover: 'images/projects/logbook-assistant.webp',
      screenshots: [
        '/assets/logbook-assistant/Screenshot 2026-07-01 233447.png'
      ]
    },
    {
      id: 'web-reports',
      number: '08',
      icon: 'fa-chart-bar',
      category: 'Web Application',
      title: 'Web Reports',
      description: 'Comprehensive web-based reporting system with interactive dashboards, data visualization, advanced filtering capabilities, and automated report generation with export functionality.',
      tags: ['React', 'Python', 'REST API', 'Charts'],
      statIcon: 'fa-database',
      statLabel: 'Analytics',
      cover: 'images/projects/web-reports.webp',
      screenshots: [
        '/assets/Web Reports/login.png',
        '/assets/Web Reports/web reports dashboard.png',
        '/assets/Web Reports/AIZWAL Dashboard Report.png',
        '/assets/Web Reports/India Powerplants.png',
        '/assets/Web Reports/Kamudi Powerplant.png',
        '/assets/Web Reports/Kamudi Powerplant by inverter.png',
        '/assets/Web Reports/NTMAC.png',
        '/assets/Web Reports/NTMAC_MX.png',
        '/assets/Web Reports/Screenshot 2025-04-02 182449.png',
        '/assets/Web Reports/Screenshot 2025-04-02 182607.png',
        '/assets/Web Reports/Screenshot 2025-04-02 182705.png',
        '/assets/Web Reports/Screenshot 2025-05-13 185229.png',
        '/assets/Web Reports/Screenshot 2025-05-13 185320.png',
        '/assets/Web Reports/Screenshot 2025-06-08 215509.png',
        '/assets/Web Reports/Screenshot 2025-06-08 220149.png',
        '/assets/Web Reports/Screenshot 2026-03-05 104020.png',
        '/assets/Web Reports/Screenshot 2026-03-20 115828.png',
        '/assets/Web Reports/Screenshot 2026-03-20 121649.png'
      ]
    },
    {
      id: 'change-management',
      number: '09',
      icon: 'fa-tasks',
      category: 'Web Application',
      title: 'Change Management',
      description: 'Enterprise change management solution for tracking and managing organizational changes. Includes workflow automation, approval processes, audit trails, and comprehensive reporting features.',
      tags: ['Ionic', 'Angular', 'TypeScript', 'REST API'],
      statIcon: 'fa-briefcase',
      statLabel: 'Enterprise',
      cover: 'images/projects/change-management.webp',
      screenshots: [
        '/assets/Change Management/Changemanager.png',
        '/assets/Change Management/menu.png',
        '/assets/Change Management/1) home.png',
        '/assets/Change Management/2) home.png',
        '/assets/Change Management/1) method1 -hazards.png',
        '/assets/Change Management/2) method1 - time2consequences.png',
        '/assets/Change Management/3) priority-assist method1.png',
        '/assets/Change Management/4) method2 - impacts.png',
        '/assets/Change Management/5) method2- conequences.png',
        '/assets/Change Management/6) method2 - respondtime.png',
        '/assets/Change Management/7) priority-assist method2.png',
        '/assets/Change Management/3) tag-selection.png',
        '/assets/Change Management/4) compare view.png',
        '/assets/Change Management/8) add-operator-assist.png',
        '/assets/Change Management/9) view all operator assists.png',
        '/assets/Change Management/10) master-data.png',
        '/assets/Change Management/11) systems.png',
        '/assets/Change Management/12) alarms.png',
        '/assets/Change Management/13) operator-response.png',
        '/assets/Change Management/14) change-notes.png',
        '/assets/Change Management/15) add-review.png',
        '/assets/Change Management/16) alrm-reviews.png',
        '/assets/Change Management/InerlockBypass.png',
        '/assets/Change Management/Screenshot (15).png',
        '/assets/Change Management/Screenshot (16).png'
      ]
    },

    {
      id: 'boretrack',
      number: '10',
      icon: 'fa-droplet',
      category: 'Web Application',
      title: 'BoreTrack',
      description: 'Borewell business software for drilling contractors: a jobs pipeline from inquiry to payment with drilling logs, GPS site check-in, a crew schedule and site map, GST quotations and tax invoices with UPI pay QR, AMC contracts, rig bills with step rates, fuel, accounts, stock, payroll and reports. Runs in the browser, installs on Android and works offline.',
      tags: ['Angular', 'Ionic', 'Capacitor', 'PWA'],
      statIcon: 'fa-rocket',
      statLabel: 'Live demo',
      cover: 'images/projects/boretrack.webp',
      liveUrl: 'https://bjsuresh.github.io/borewell-app/',
      screenshots: [
        '/assets/BoreTrack/01-dashboard.webp',
        '/assets/BoreTrack/02-jobs-board.webp',
        '/assets/BoreTrack/03-job-file.webp',
        '/assets/BoreTrack/04-job-drilling-log.webp',
        '/assets/BoreTrack/05-schedule.webp',
        '/assets/BoreTrack/06-site-map.webp',
        '/assets/BoreTrack/07-drilling-log.webp',
        '/assets/BoreTrack/08-gst-billing.webp',
        '/assets/BoreTrack/09-tax-invoice.webp',
        '/assets/BoreTrack/10-amc-contracts.webp',
        '/assets/BoreTrack/11-amc-contract.webp',
        '/assets/BoreTrack/12-bills.webp',
        '/assets/BoreTrack/13-accounts.webp',
        '/assets/BoreTrack/14-report-gst.webp',
        '/assets/BoreTrack/15-reports.webp'
      ]
    }
  ];

  getById(id: string): Project | undefined {
    return this.projects.find(p => p.id === id);
  }
}
