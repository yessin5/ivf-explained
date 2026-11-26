// Exact node placement from the reference 3D dictionary. Positions are copied
// from its published layout; the few terms unique to this dictionary are
// placed near their closest related reference node. `inDegree` is the
// reference connectivity value used for circle radius, label size and fade.

export const layout = [
  // Basics
  ['ivf', [118.77, 122.78, 33.93], 4],
  ['icsi', [52.54, 7.77, -36.43], 42],
  ['oocyte', [96.03, -104.23, -5.33], 11],
  ['sperm', [135.95, -80.38, 26.27], 7],
  ['fertilization', [124.37, 17.81, 6.74], 5],
  ['zygote', [135.58, -50.58, 91.28], 1],
  ['cleavage', [74.48, 51.97, -58.8], 29],
  ['embryo', [50.56, -132.36, 43.46], 7],
  ['blastocyst', [73.48, 161.92, 43.44], 1],
  ['inner-cell-mass', [113.8, 68.21, 2.14], 6],
  ['trophectoderm', [35.38, -80.04, -17.48], 34],
  ['implantation', [75.01, 94.08, -37.82], 18],
  ['endometrium', [121.96, -23.38, -52.26], 10],
  ['gamete', [145.95, -100.38, 41.27], 7],
  // Stimulation & Retrieval
  ['ovarian-stimulation', [47.71, -91, 93.87], 14],
  ['follicle', [23.58, -39.55, 62.82], 32],
  ['fsh', [38.11, 20.35, 72.85], 32],
  ['lh', [25.71, 114.08, 66.04], 4],
  ['gnrh-agonist', [-17.53, 11.78, -4.97], 53],
  ['gnrh-antagonist', [63.65, 93.69, 101.25], 11],
  ['trigger-shot', [-20.76, -33.27, 25.75], 48],
  ['egg-retrieval', [66.76, 25.21, 97.03], 22],
  ['opu', [78.76, 17.21, 102.03], 2],
  ['cumulus-complex', [159.11, 56.72, 15.4], 5],
  ['freeze-all', [165.68, 16.4, 49.52], 1],
  // The Lab
  ['embryologist', [-26.94, 66.83, 114.36], 14],
  ['insemination', [-66.9, 90.59, 124.71], 7],
  ['embryo-culture', [18.49, 13.9, 141.82], 15],
  ['incubator', [7.45, -45.84, 129.6], 16],
  ['time-lapse', [-4.23, -104.07, 71.64], 17],
  ['blastocyst-grading', [-74.95, -36.07, 146.08], 1],
  ['morphology', [-57.64, -76.42, 123.91], 1],
  ['assisted-hatching', [-35.22, 171.63, 67.53], 5],
  ['zona-pellucida', [-54.29, 22.99, 170.92], 3],
  ['vitrification', [-25.22, 159.63, 72.53], 8],
  // Genetics
  ['pgt', [-133.53, -161.55, 13.13], 0],
  ['pgt-a', [-154.83, 74.4, 41.36], 4],
  ['pgt-m', [-130.57, -123.64, 78.3], 5],
  ['pgt-sr', [-162.84, 29.11, 77.72], 5],
  ['biopsy', [-164.99, -14.07, 28.61], 3],
  ['aneuploidy', [-138.83, 126.42, 11.17], 2],
  ['mosaicism', [-110.73, 78.15, 89.89], 7],
  ['carrier-screening', [-131.4, -19.34, 106.29], 5],
  ['genetic-counseling', [-66.26, -85.63, 68.05], 8],
  // Embryo Transfer
  ['embryo-transfer', [-114.88, -66.13, 11.32], 15],
  ['fresh-transfer', [-108.72, -81.68, -52.48], 6],
  ['frozen-embryo-transfer', [-137.11, -16.56, -86.25], 5],
  ['endometrial-preparation', [-26.42, 155.74, -7.1], 7],
  ['progesterone', [-142.17, -1.09, -30.75], 11],
  ['window-of-implantation', [-108.15, 94.61, -56.29], 6],
  ['era', [-78.57, -152.95, -48.11], 3],
  ['mock-transfer', [-71, 125.32, -12.2], 12],
  ['transfer-catheter', [-33.82, -179.68, 0.5], 1],
  ['luteal-support', [-68.57, -144.95, -43.11], 1],
  ['cervix', [-102.88, -58.13, 16.32], 15],
  // Outcomes
  ['pregnancy-test', [-75.74, -39.75, -102.14], 8],
  ['chemical-pregnancy', [-85.55, 53.15, -91.54], 15],
  ['clinical-pregnancy', [-27.25, -59.65, -138.77], 4],
  ['live-birth-rate', [-70.32, 11.81, -125.29], 10],
  ['cumulative-live-birth-rate', [-51.17, -108.48, -94.82], 6],
  ['pregnancy-rate', [-35.32, 108.87, -137.59], 2],
  ['implantation-rate', [-8.39, 46.09, -166.98], 1],
  ['miscarriage', [-66.26, -85.63, 68.05], 8],
  ['ectopic-pregnancy', [-54.26, -75.63, 63.05], 8],
  ['success-rate', [-25.32, 96.87, -132.59], 6],
  // Choices & Risks
  ['ohss', [49.61, 74.83, -124.61], 7],
  ['multiple-pregnancy', [-16.85, 119.66, -47.47], 12],
  ['donor-eggs', [26.2, -35.93, -141.33], 8],
  ['donor-sperm', [56.38, 16.3, -135.08], 6],
  ['embryo-donation', [22.8, -107.06, -121.92], 7],
  ['surrogacy', [88.15, -135.89, -48.08], 1],
  ['egg-freezing', [75.47, 174.49, -59.94], 1],
  ['social-freezing', [55.2, 138.38, -106.27], 5],
  ['fertility-preservation', [150.29, 4.14, -131.43], 3]
];

export const layoutByTerm = new Map(layout.map(([id, coordinates, inDegree]) => [id, { coordinates, inDegree }]));

export const sectionLayout = [
  { centroid: [104.42, 4.5, 7.14], radius: 164.48 },
  { centroid: [28.4, 12.66, 64.33], radius: 109.5 },
  { centroid: [-29.88, 22.13, 120.1], radius: 158.56 },
  { centroid: [-132.66, -10.68, 57.17], radius: 157.17 },
  { centroid: [-91.2, -13.6, -31.26], radius: 182.91 },
  { centroid: [-50.53, 1.72, -122.45], radius: 113.61 },
  { centroid: [59.18, -14.47, -92.75], radius: 192.48 }
];
