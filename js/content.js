/* =====================================================================
   SITE CONTENT — edit this file to update the website.
   ---------------------------------------------------------------------
   Rules the site follows automatically:
   • Any link left as "" (empty string) is hidden — no broken links.
   • Any entry with `show: false` is hidden.
   • Education / experience entries missing a required field are hidden.
   • The Publications section (and its nav link) is hidden when the
     `publications` list is empty.
   • Paths are relative (e.g. "assets/images/me.jpg") so the site works
     on GitHub Pages and when opened locally.
   ===================================================================== */

window.SITE_CONTENT = {
  /* ---------- Basic profile ---------- */
  profile: {
    name: "Boyu Yang",
    title: "M.S. Student in Electrical and Computer Engineering",
    university: "Northeastern University",
    universityUrl: "https://www.northeastern.edu/",
    college: "College of Engineering",
    collegeUrl: "https://coe.northeastern.edu/",
    location: "Boston, Massachusetts, USA",

    // Replace with your real photo, e.g. "assets/images/profile.jpg"
    // (square, ~400×400 px, under 150 KB).
    photo: "assets/images/profile-placeholder.svg",
    photoAlt: "Profile photo placeholder for Boyu Yang",

    // Biography paragraphs. Simple inline HTML (<a>, <strong>, <em>) is allowed.
    bio: [
      "I am a master's student in <strong>Electrical and Computer Engineering</strong> at <a href=\"https://www.northeastern.edu/\">Northeastern University</a>'s College of Engineering, concentrating in <strong>Machine Learning</strong> (expected May 2027). I received my B.Eng. in Electronic Information Engineering from Nanchang Hangkong University.",
      "My interests lie in <strong>machine learning and deep learning</strong>, <strong>computer vision</strong>, <strong>robot learning and reinforcement learning</strong>, <strong>visual SLAM and autonomous systems</strong>, and <strong>graph neural networks</strong>. I enjoy both sides of the work: understanding why a method works, and building systems that make it run reliably in practice.",
      "I am looking for research opportunities and PhD positions, as well as machine learning engineering roles. Feel free to reach out by email."
    ]
  },

  /* ---------- Links (leave "" to hide) ---------- */
  links: {
    email: "yang.b2@northeastern.edu",
    github: "https://github.com/bruceyang1217",
    linkedin: "https://www.linkedin.com/in/boyuyang1217",
    googleScholar: "",       // only fill in once you have a valid profile
    cv: "assets/docs/Boyu_Yang_CV.pdf"
  },

  /* ---------- News (newest first is not required; sorted automatically) ----------
     date: "YYYY-MM" or "YYYY-MM-DD". text may contain simple HTML links.        */
  news: [
    { date: "2026-11", text: "Launched this personal academic website." },
    { date: "2025-06", text: "Completed my B.Eng. in Electronic Information Engineering at Nanchang Hangkong University." },
    // Confirm the month, then set show: true.
    { date: "2025-09", text: "Started the M.S. in Electrical and Computer Engineering (Machine Learning concentration) at Northeastern University.", show: false }
  ],

  /* ---------- Research interests ---------- */
  researchIntro:
    "I am broadly interested in how learning-based methods can help machines perceive and act in the physical world. Current topics include:",
  researchInterests: [
    { title: "Machine Learning and Deep Learning", text: "Representation learning and the practical training and evaluation of deep models." },
    { title: "Computer Vision", text: "Segmentation, recognition, and geometric vision from images and video." },
    { title: "Robot Learning and Reinforcement Learning", text: "Learning control and decision-making policies from interaction and demonstration." },
    { title: "Visual SLAM and Autonomous Systems", text: "Camera-based localization and mapping, sensor fusion, and state estimation for mobile platforms." },
    { title: "Graph Neural Networks", text: "Learning on structured, relational data such as circuits and scene graphs." }
  ],

  /* ---------- Publications ----------
     Leave this list empty to hide the section. Never add unpublished work as published.
     Example entry:
     {
       title: "Paper Title",
       authors: "Boyu Yang, Co-Author, Advisor",   // your name is bolded automatically
       venue: "Conference / Journal Name",
       year: 2027,
       thumbnail: "assets/projects/paper-thumb.jpg",
       links: { paper: "", website: "", code: "", video: "", supplementary: "" }
     }                                                                         */
  publications: [],

  /* ---------- Projects ----------
     type: "research" | "reproduction" | "course" | "thesis" | "project"
       research     → Original Research
       reproduction → Reproduction Study
       course       → Course Project
       thesis       → Undergraduate Thesis
       project      → Project (neutral — use until you choose one of the above)
     detail: optional object; when present, a "Details" page is generated
             at project.html?id=<id>. Empty detail fields are hidden.      */
  projects: [
    {
      id: "spice-schematic-gnn",
      title: "Automatic Schematic Generation from SPICE Netlists",
      type: "project",  // TODO: set to "research", "course", etc.
      thumbnail: "assets/projects/spice-schematic.svg",
      thumbnailAlt: "Illustration of a circuit graph with nodes and edges",
      description:
        "Studies how to turn a text SPICE netlist into a readable circuit schematic. The circuit is represented as a graph of components and nets, and graph neural networks are used to guide component placement and layout for electronic design automation.",
      tags: ["Graph Neural Networks", "Circuit Layout Optimization", "Electronic Design Automation"],
      links: { github: "", report: "", demo: "" }
    },
    {
      id: "droid-slam",
      title: "DROID-SLAM Reproduction and Evaluation",
      type: "reproduction",
      thumbnail: "assets/projects/droid-slam.svg",
      thumbnailAlt: "Illustration of camera poses along an estimated trajectory",
      description:
        "Reproduces DROID-SLAM (Teed &amp; Deng, NeurIPS 2021), a deep visual SLAM system that iteratively updates camera poses and depth through a differentiable bundle adjustment layer, and evaluates its camera pose estimation against ground-truth trajectories.",
      tags: ["Visual SLAM", "Deep Learning", "Camera Pose Estimation"],
      links: { github: "", report: "", demo: "" },
      detail: {
        background:
          "DROID-SLAM, proposed by Zachary Teed and Jia Deng at NeurIPS 2021, combines a recurrent optical-flow-style update operator with a Dense Bundle Adjustment layer to jointly refine camera poses and per-pixel depth. This project reproduces the system and evaluates its pose estimates.",
        originalWork: { label: "Original paper (arXiv:2108.10869)", url: "https://arxiv.org/abs/2108.10869" },
        // Fill these in with your own setup and results; empty fields are hidden.
        setup: "",
        results: "",
        contributions: "",
        media: []   // e.g. [{ src: "assets/projects/droid-demo.gif", alt: "Trajectory demo" }]
      }
    },
    {
      id: "imu-gps-dead-reckoning",
      title: "IMU and GPS-Based Vehicle Dead Reckoning",
      type: "course",  // TODO: confirm
      thumbnail: "assets/projects/dead-reckoning.svg",
      thumbnailAlt: "Illustration comparing a GPS track and a dead-reckoned trajectory",
      description:
        "Estimates a vehicle's trajectory by fusing inertial and GPS measurements. Covers magnetometer calibration for heading, integration of IMU data for inertial navigation, and comparison of the dead-reckoned trajectory with the GPS track.",
      tags: ["Sensor Fusion", "Inertial Navigation", "Magnetometer Calibration", "Trajectory Estimation"],
      links: { github: "", report: "", demo: "" }
    },
    {
      id: "gpt-sovits-voice-cloning",
      title: "Voice Cloning Using GPT-SoVITS",
      type: "project",  // TODO: set type
      thumbnail: "assets/projects/voice-cloning.svg",
      thumbnailAlt: "Illustration of a speech waveform and spectrogram",
      description:
        "Deploys and applies GPT-SoVITS, an open-source few-shot voice cloning and text-to-speech system, to synthesize speech in a target speaker's voice from a small amount of reference audio.",
      tags: ["Speech Synthesis", "Open-Source Model Deployment", "Voice Cloning"],
      links: { github: "", report: "", demo: "" }
    },
    {
      id: "sam2-defect-detection",
      title: "Image Defect Detection using SAM2",
      type: "project",  // TODO: set type
      thumbnail: "assets/projects/sam2-defect.svg",
      thumbnailAlt: "Illustration of an image patch with a segmented defect mask",
      description:
        "Team project on a three-stage defect segmentation pipeline (PUAD anomaly heatmaps → point and box prompts → zero-shot SAM2 Hiera-L) on MVTec AD. I implemented the SAM2 inference stage in PyTorch with CUDA bfloat16 autocast and the unsupervised defect classification (K-Means on ResNet-50 features of masked regions). The pipeline improved mIoU from 0.42 to 0.89 and reduced HD95 from 45 to 3.5 px versus a ResNet-18 baseline; clustering reached NMI 0.90 and ARI 0.95.",
      tags: ["Computer Vision", "Segmentation", "SAM2", "PyTorch"],
      links: { github: "https://github.com/bruceyang1217/Automated-Pipeline-for-Identifying-Defects", report: "", demo: "" },
      show: true
    }
  ],

  /* ---------- Education ----------
     Required: institution, degree, dates. Entries missing these are hidden. */
  education: [
    {
      institution: "Northeastern University",
      institutionUrl: "https://www.northeastern.edu/",
      location: "Boston, MA, USA",
      degree: "M.S. in Electrical and Computer Engineering",
      detail: "College of Engineering · Concentration: Machine Learning",
      dates: "Expected May 2027"
    },
    {
      institution: "Nanchang Hangkong University",
      institutionUrl: "",
      location: "Nanchang, China",
      degree: "B.Eng. in Electronic Information Engineering",
      detail: "",
      dates: "Sep 2021 – Jun 2025"
    }
  ],

  /* ---------- Research / professional experience ----------
     Required: organization, role, dates. Incomplete entries are hidden.
     Example:
     { organization: "Lab Name, University", organizationUrl: "", role: "Research Assistant",
       advisor: "Prof. Name", dates: "Jan 2026 – Present", description: "", show: true } */
  experience: [
    { organization: "", organizationUrl: "", role: "", advisor: "", dates: "", description: "", show: false }
  ],

  /* ---------- Footer ---------- */
  lastUpdated: "2026-11-29"
};
