// src/data/talks.ts
//
// Sidebar "Talks & Highlights". Clicking a panel opens a small pop-up.
// `papers` must match publication titles in src/data/cv.ts exactly; title,
// venue and link are taken from there (the build fails on a mismatch).

export type TalkItem = {
    date: string;        // "YYYY-MM-DD"
    title: string;       // short panel title
    subtitle?: string;   // one-line context
    badge?: string;      // e.g. "Oral", "Workshop", "Conference"
    readTime?: string;   // "1 min read"
    media?: {
      poster?: string;   // /media/talks/xxx.jpg
      mp4?: string;      // /media/talks/xxx.mp4  (preferred)
      webm?: string;     // /media/talks/xxx.webm (optional)
      gif?: string;      // fallback
    };
    gallery?: string[];  // photos shown in the pop-up
    highlights?: { title: string; items: string[] }; // short bullet list in the pop-up
    papers?: string[];   // exact titles from cv.ts publications
    links?: { label: string; href: string }[]; // other links (workshops, etc.)
    featured?: boolean;  // show first
  };

  export const talks: TalkItem[] = [
    {
      date: "2026-09-27",
      title: "MICCAI 2026 — Strasbourg",
      subtitle: "MICCAI Student Board academic and scientific events, plus our WALDO paper.",
      badge: "Conference",
      media: {
        poster: "/media/talks/miccai26/podium.jpg",
        mp4: "/media/talks/miccai26/highlight.mp4",
      },
      gallery: [
        "/media/talks/miccai26/podium.jpg",
        "/media/talks/miccai26/panel.jpg",
        "/media/talks/miccai26/awards.jpg",
        "/media/talks/miccai26/group.jpg",
      ],
      highlights: {
        title: "MICCAI Student Board events",
        items: [
          "EMERGE workshop for young researchers, including a high-school student and mostly first-time MICCAI attendees",
          "Academia & Industry panel, followed by a networking event",
          "Flagship Doctoral Symposium with flash talks",
        ],
      },
      links: [
        { label: "MSB events 2026", href: "https://miccai-sb.github.io/events.html" },
        { label: "EMERGE 2026", href: "https://miccaimsb.github.io/emerge/" },
        { label: "Doctoral Symposium", href: "https://miccai-sb.github.io/msb-doctoral/" },
      ],
      papers: [
        "Wasserstein-Aligned Localisation for VLM-Based Distributional OOD Detection in Medical Imaging",
      ],
      featured: true,
    },
    {
      date: "2025-12-01",
      title: "NeurIPS 2025 (Oral) —San Diego",
      subtitle: "New datasets on rare anomaly localization and clinical reasoning in brain MRI.",
      badge: "Oral",
      readTime: "1 min read",
      media: {
        poster: "/media/talks/neurips25.jpg",
        mp4: "/media/talks/neurips25.mp4",
      },
      papers: [
        "NOVA: A Benchmark for Rare Anomaly Localization and Clinical Reasoning in Brain MRI",
      ],
      featured: true,
    },
    {
        date: "2025-09-28",
        title: "MICCAI 2025 — Daejeon",
        subtitle: "2nd edition of the EMERGE workshop * Keynote on foundational models for medical anomaly detection.",
        badge: "Conference",
        readTime: "1 min read",
        media: {
          poster: "/media/talks/miccai25.jpg",
          mp4: "/media/talks/miccai25.mp4",
        },
        papers: [
          "Influence of Classification Task and Distribution Shift Type on OOD Detection in Fetal Ultrasound",
          "GroundingDINO for Open-Set Lesion Detection in Medical Imaging",
        ],
        links: [
          { label: "EMERGE Workshop", href: "https://miccaimsb.github.io/emerge/" },
          { label: "MOOD Challenge", href: "https://www.synapse.org/Synapse:syn21343101/wiki/599515" },
        ],
        featured: true,
      },
    {
      date: "2024-10-10",
      title: "MICCAI 2024 — Marrakesh",
      subtitle: "Six works on anomaly detection and 3 awards across workshops.",
      badge: "Conference",
      readTime: "1 min read",
      media: {
        poster: "/media/talks/miccai24.jpg",
        mp4: "/media/talks/miccai24.mp4",
      },
      papers: [
        "Diffusion models with implicit guidance for medical anomaly detection",
        "Interpretable Representation Learning of Cardiac MRI via Attribute Regularization",
        "Selective Test-Time Adaptation for Unsupervised Anomaly Detection using Neural Implicit Representations",
        "Language models meet anomaly detection for better interpretability and generalizability",
        "Unsupervised Analysis of Alzheimer’s Disease Signatures using 3D Deformable Autoencoders",
        "Mededit: Counterfactual diffusion-based image editing on brain mri",
        "Diffusion models for unsupervised anomaly detection in fetal brain ultrasound",
        "Denoising Diffusion Models for 3D Healthy Brain Tissue Inpainting",
      ],
      featured: true,
    },
    {
      date: "2023-10-01",
      title: "MICCAI 2023 — Vancouver",
      subtitle: "Three papers accepted at MICCAI 2023.",
      badge: "Conference",
      readTime: "1 min read",
      media: {
        poster: "/media/talks/miccai23.jpg",
        mp4: "/media/talks/miccai23.mp4",
      },
      papers: [
        "Reversing the Abnormal: Pseudo-Healthy Generative Networks for Anomaly Detection",
        "What do AEs learn? Challenging common assumptions in unsupervised anomaly detection",
        "Bias in unsupervised anomaly detection in brain MRI",
        "Multispectral 3D masked autoencoders for anomaly detection in non-contrast enhanced breast MRI",
      ],
    },
    {
      date: "2023-07-01",
      title: "MIDL 2023 (Oral) — Nashville",
      subtitle: "Universal anomaly detection in Nashville, Tennessee.",
      badge: "Oral",
      readTime: "1 min read",
      media: {
        poster: "/media/talks/midl23.jpg",
        mp4: "/media/talks/midl23.mp4",
      },
      papers: [
        "Generalizing Unsupervised Anomaly Detection: Towards Unbiased Pathology Screening",
      ],
    },
  ];
