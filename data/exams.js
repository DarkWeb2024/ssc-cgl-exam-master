/* Generic multi-exam registry. Adding a new exam = adding a config object here,
   no code changes elsewhere. The app reads the active exam from EXAM_REGISTRY. */
window.EXAM_REGISTRY = {
  active: "ssc_cgl_t1",
  exams: {
    ssc_cgl_t1: {
      id: "ssc_cgl_t1",
      name: "SSC CGL 2026 Tier-1",
      shortName: "SSC CGL T1",
      totalQuestions: 100,
      durationMin: 60,
      negativeMark: 0.5,
      // Tentative mid-window date; SSC has announced Aug-Sep 2026 only.
      // Change it in Settings when the official schedule drops.
      examDate: "2026-08-31",
      // 2026 pattern: four sections, 25 Q each, 2 marks per Q, 15 min per
      // section with locked order and no cross-section navigation.
      sections: [
        { subject: "reasoning",          count: 25 },
        { subject: "general_awareness",  count: 25 },
        { subject: "quantitative",       count: 25 },
        { subject: "verbal",             count: 25 }
      ],
      // Not a tiebreaker for SSC: used as section-priority hints. Ordered by
      // Tier-2 merit weight (Maths and Reasoning carry the largest modules).
      tiebreaker: ["quantitative","reasoning","verbal","general_awareness"]
    },
    iisc_aa: {
      id: "iisc_aa",
      name: "IISc Administrative Assistant",
      shortName: "IISc AA",
      totalQuestions: 80,
      durationMin: 90,
      negativeMark: 0.33,
      examDate: "2026-07-05",
      sections: [
        { subject: "reasoning",          count: 22 },
        { subject: "quantitative",       count: 16 },
        { subject: "verbal",             count: 16 },
        { subject: "general_awareness",  count: 16 },
        { subject: "computer",           count: 10 }
      ],
      tiebreaker: ["reasoning","verbal","computer","general_awareness","quantitative"]
    }
  }
};
window.ACTIVE_EXAM = window.EXAM_REGISTRY.exams[window.EXAM_REGISTRY.active];
