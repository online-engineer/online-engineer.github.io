/**
 * Academic CV (research-first order, December 2026 revision).
 * The /cv page renders this, and `npm run cv` prints that page to
 * public/docs/Victor_Chukwu_CV.pdf. When the CV changes, edit this file and
 * run `npm run cv`. No phone number and no referee contact details.
 *
 * Inline links: write [text](url) inside any string.
 */

export const cv = {
  name: 'Victor Chimaobi Chukwu',
  headline: ['Mechanical Engineering Graduate', 'Predictive Maintenance, Predictive Control and Explainable Machine Learning'],
  contact: [
    [
      { text: 'Lagos, Nigeria' },
      { text: 'victorchukwu462@gmail.com', href: 'mailto:victorchukwu462@gmail.com' },
      { text: 'victorchimaobichukwu.vercel.app', href: 'https://victorchimaobichukwu.vercel.app' },
    ],
    [
      { text: 'linkedin.com/in/victor-chukwu-33b8b2206', href: 'https://linkedin.com/in/victor-chukwu-33b8b2206' },
      { text: 'github.com/online-engineer', href: 'https://github.com/online-engineer' },
      { label: 'ORCID', text: '0009-0003-3817-4401', href: 'https://orcid.org/0009-0003-3817-4401' },
    ],
  ] as { label?: string; text: string; href?: string }[][],

  profile:
    "Mechanical Engineering graduate with research interests in data-driven predictive maintenance, sensor-based fault detection, explainable machine learning and predictive control of thermal and energy systems. My research combines physics-based modelling, statistical learning and engineering domain knowledge to study equipment reliability and energy efficiency, across four first-author manuscripts built in Python and MATLAB/Simulink. Hands-on experience maintaining refrigeration and cold-chain plant and an 850 kVA diesel generator grounds that work in how equipment actually runs and fails. I am seeking Master's and PhD research positions to develop reliable, interpretable monitoring and control methods for industrial engineering systems.",

  interests: [
    'Data-driven predictive maintenance and condition monitoring',
    'Sensor-based fault detection and early warning',
    'Explainable machine learning: testing whether explanations are correct',
    'Model predictive control of thermal and energy systems',
    'Physics-based (grey-box) models and digital twins',
  ],

  /** my part in each first-author paper */
  role: 'Conceptualisation, methodology, software, formal analysis and writing (original draft)',

  research: [
    {
      title: 'Fault Detection from Sensor Data in Ultra-Low-Temperature Freezers',
      date: '2026',
      meta: ['First author', 'Physics model, machine learning and digital twin', 'Python, XGBoost, SciPy'],
      bullets: [
        'Processed 11 years of minute-by-minute instrument logs (2012 to 2023; 175.7 million readings after cleaning) from 37 biobank freezers, matched against 23 refrigeration faults recorded in service reports.',
        'Built and compared a two-state lumped thermal model with a fitted thermostat, gradient-boosted trees (XGBoost) and a physics–ML hybrid to forecast chamber temperature 30 minutes ahead, under a protocol written before any model was fitted; repeated at 5- and 120-minute horizons and with alert thresholds that use only information available at the time.',
        'Showed that models fitted once go stale within about a year, and that refitting every three months halved forecast error (0.97 to 0.48 °C); a refitted hybrid did no better than the refitted trees (0.49 °C).',
        "Tested each model's error as a fault alarm against simple operating signals: the share of time both compressors ran ranked the weeks before faults higher than the forecast-based detectors in almost every sensitivity analysis, and alerted before 4 of 19 faults a median 16.5 days before the first warm day.",
      ],
    },
    {
      title: 'Explainable AI for Predictive Maintenance: Are Stable Explanations Correct?',
      date: '2026',
      meta: ['First author', 'Python, XGBoost, neural networks, SHAP, LIME'],
      bullets: [
        'Trained failure-prediction models (logistic regression, XGBoost, neural network) on the AI4I 2020 milling-machine dataset, whose failure rules are published, and on real fleet data from SCANIA trucks (Component X); best AUC 0.98.',
        'Scored SHAP and LIME explanations against the known failure rules (tool wear, heat dissipation, power and overstrain) across 12 model, feature and validation settings.',
        "Found that the best model's explanations were correct for only 38 to 58% of failures, and that stability and agreement between explanations did not consistently indicate correctness: an important check before maintenance teams act on AI output.",
      ],
    },
    {
      title: 'ANN-Based Model Predictive Control with Predictive Maintenance for Energy-Efficient Cold Storage',
      date: '2025 – 2026',
      meta: ['First author', 'MATLAB/Simulink', 'Grew out of the B.Eng. thesis'],
      bullets: [
        'Developed a framework combining an artificial neural network, model predictive control and an equipment-health module for a walk-in cold room (R-404A, −20 °C setpoint).',
        'Simulated four operating scenarios over 168 hours; against thermostat control the controller cut mean temperature error by 83.9% (1.41 to 0.23 °C) and average compressor power by 5.3%, and raised the coefficient of performance by 8.8%.',
        'Compared healthy, degraded and maintenance-aware operation through the health index and the hours spent in warning, critical and protective modes.',
      ],
    },
    {
      title: 'Buying or Generating? Machine Learning on a 9,806-Firm EU Energy Survey',
      date: '2026',
      meta: ['First author', 'Python, scikit-learn, XGBoost, SHAP'],
      bullets: [
        'Compared logistic regression, random forest and XGBoost to predict which firms buy versus generate renewable energy across 20 EU countries (best AUC 0.74), and explained the results with SHAP by theme and by country.',
        'Detected a data-integrity fault in the official survey file for 7 countries; the GESIS data archive confirmed it and referred it to the data provider.',
      ],
    },
  ],

  /** public preprints first (all are also under review), then manuscripts under review */
  publications: [
    {
      authors: 'Chukwu, V.C.; Obialo, S.; Onyia, J.; Kazeem, A.A.; Igwe, C.E.; Chibuike, C.A. (2026)',
      kind: 'preprint',
      title: 'Buying or Generating? Predictors of Renewable Energy Pathways in European SMEs',
      href: 'https://doi.org/10.20944/preprints202611.2785.v1',
      status:
        'Preprint, Preprints.org, [doi.org/10.20944/preprints202611.2785.v1](https://doi.org/10.20944/preprints202611.2785.v1). Under review at Energy Efficiency. Code and results: [doi.org/10.5281/zenodo.23374219](https://doi.org/10.5281/zenodo.23374219)',
    },
    {
      authors: 'Chukwu, V.C.; Okonkwo, B.U.; Onyia, J.N.; Chilaka, R.C. (2026)',
      kind: 'preprint',
      title: 'ANN-Based Model Predictive Control with Predictive Maintenance for Energy-Efficient Cold Storage Systems',
      href: 'https://doi.org/10.20944/preprints202612.0363.v1',
      status:
        'Preprint, Preprints.org, [doi.org/10.20944/preprints202612.0363.v1](https://doi.org/10.20944/preprints202612.0363.v1). Under review at Transactions on Energy Systems and Engineering Applications. Code and figures: [doi.org/10.5281/zenodo.23375494](https://doi.org/10.5281/zenodo.23375494)',
    },
    {
      authors: 'Chukwu, V.C.; Okonkwo, B.U.; Chilaka, R.C. (2026)',
      kind: 'preprint',
      title: 'Forecast Error and Operating Signals for Fault Detection in Ultra-Low-Temperature Freezers: Evidence from Long-Term Operating Data',
      href: 'https://doi.org/10.20944/preprints202612.0901.v1' as string | undefined,
      status:
        'Preprint, Preprints.org, [doi.org/10.20944/preprints202612.0901.v1](https://doi.org/10.20944/preprints202612.0901.v1). Under review at Data-Centric Engineering. Code and results: [doi.org/10.5281/zenodo.24794115](https://doi.org/10.5281/zenodo.24794115)',
    },
    {
      authors: 'Chukwu, V.C.; Chukwuemeka, K.C.; Onyia, J.N.; Chilaka, R.C.; Igwe, C.E.; Kazeem, A.A. (2026)',
      kind: 'review',
      title: 'Do Stable Explanations Mean Correct Explanations? A Test Against Known Failure Rules in Predictive Maintenance',
      // the paper itself has no DOI yet: the title links to the code-and-data DOI
      href: 'https://doi.org/10.5281/zenodo.24765344',
      status:
        'Under review at the International Journal of Prognostics and Health Management. Code and data: [doi.org/10.5281/zenodo.24765344](https://doi.org/10.5281/zenodo.24765344)',
    },
  ] as { kind: 'preprint' | 'review'; authors: string; title: string; href?: string; status: string }[],

  software: [
    'ULT freezer fault detection: code, analysis protocol and results on [GitHub](https://github.com/online-engineer/ult-freezer-fault-detection), archived at [doi.org/10.5281/zenodo.24794115](https://doi.org/10.5281/zenodo.24794115).',
    'Stable vs correct explanations: code, analysis plans and data on [GitHub](https://github.com/online-engineer/stable-explanations-pdm), archived at [doi.org/10.5281/zenodo.24765344](https://doi.org/10.5281/zenodo.24765344).',
    'ANN-MPC cold storage: MATLAB/Simulink models and figures on [GitHub](https://github.com/online-engineer/ann-mpc-cold-storage), archived at [doi.org/10.5281/zenodo.23375494](https://doi.org/10.5281/zenodo.23375494).',
    'EU SME energy pathways: Python notebooks and results on [GitHub](https://github.com/online-engineer/sme-renewable-pathways) (survey data not included), archived at [doi.org/10.5281/zenodo.23374219](https://doi.org/10.5281/zenodo.23374219).',
  ],

  work: [
    { role: 'National Youth Service Corps (NYSC), Lagos', date: 'Jun 2026 – present', bullets: [] as string[] },
    {
      role: 'Mathematics Teacher, Pricom College, Ejigbo, Lagos',
      date: 'Nov 2026 – present',
      sub: true,
      bullets: [
        'Plan and teach mathematics lessons to secondary school classes; set and mark classwork, assignments and tests, and track students’ progress.',
      ],
    },
    {
      role: 'Mechanical Engineer, TATA Africa Services, Lagos (mainland branch)',
      date: 'Jun 2026 – Oct 2026',
      sub: true,
      bullets: [
        'Recorded spare parts received and issued in SAP, carried out stock counts reconciled against the records, and prepared documents for parts requests and deliveries to workshops and customers.',
      ],
    },
    {
      role: 'Engineering Intern, Solem Agro Ventures Limited (Sun Group)',
      date: 'Apr 2023 – Sep 2023',
      bullets: [
        'Maintained split and plug-in refrigeration units in walk-in cold rooms (compressors, condensers, evaporators, R-404A charge), and traced refrigerant leaks with electronic detectors and UV dye, then sealed and pressure-tested the repairs.',
        'Helped build walk-in cold rooms (layout, insulated panels, insulated floors) and produced 3D models and design drawings in CAD for new cold storage facilities.',
        'Assisted with maintenance of an 850 kVA Kirloskar DV-8 diesel generator (routine inspections, oil filter changes) and with cold-chain operations and refrigerated transport; completed cold-storage fire safety training.',
      ],
    },
    {
      role: 'Engineering Intern, Department of Mechanical Engineering, FUTO',
      date: 'Dec 2022 – Feb 2023',
      bullets: ['Worked in the automotive workshop: vehicle and IC engine diagnostics, fault finding and maintenance.'],
    },
    {
      role: 'Engineering Technician, PowerFlicks Technical Services, Lagos',
      date: 'Mar 2020 – Apr 2021',
      bullets: ['Hands-on maintenance support for engineering equipment; fault diagnosis and troubleshooting.'],
    },
  ] as { role: string; date: string; sub?: boolean; bullets: string[] }[],

  education: {
    degree: 'Bachelor of Engineering (B.Eng.), Mechanical Engineering',
    date: 'July 2025',
    meta: ['Federal University of Technology, Owerri (FUTO), Nigeria', 'Automotive Engineering option', 'Second Class Honours (Upper Division)'],
    gpa: 'CGPA 3.88/5.00; final two years 4.63/5.00',
    thesis: 'AI-Powered Energy Efficiency, Predictive Control, and Maintenance for Walk-In Cold Storage Systems',
  },

  skills: [
    ['Machine learning and statistics', 'Python (pandas, NumPy, SciPy, scikit-learn, XGBoost, SHAP, LIME), time-series forecasting, neural networks, gradient boosting, random forest, cross-validation, bootstrap and permutation tests'],
    ['Modelling and control', 'MATLAB/Simulink, model predictive control, physics-based and grey-box modelling, digital twins'],
    ['Research practice', 'prespecified analysis protocols, reproducible notebooks, GitHub and Zenodo releases, reference management (Mendeley)'],
    ['Condition monitoring', 'sensor and instrument log analysis, fault detection, predictive maintenance, root-cause analysis, troubleshooting'],
    ['Engineering systems', 'refrigeration and cold chain, HVAC, heat transfer, thermal and energy systems, power generation'],
    ['Automotive engineering', 'IC engines and engine performance, vehicle diagnostics, fault finding, maintenance'],
    ['Other tools', 'Git and GitHub, Google Colab, Jupyter, Excel, SQL, SAP, SolidWorks, AutoCAD, Autodesk Fusion'],
  ] as [string, string][],

  honours: [
    'Student Ambassador of the Year, 2024, awarded by the NIMechE executives, Department of Mechanical Engineering, FUTO, for academic excellence and leadership.',
    'Certificate of Service for outstanding performance as NUESA ISEC Representative, 2022/2023 session (awarded May 2024).',
    'Certificate of Appreciation, NIMechE National Student Forum, FUTO Chapter, for service as Provost, 2020/2021 session.',
    'Rotaract Club of FUTO (District 9142), member; community and technical service (certificate of membership, February 2024).',
  ],

  references: 'Available on request.',
};
