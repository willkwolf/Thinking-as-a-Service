// verify_math.js — Mathematical verification of the Non-Blind Weighting Algorithm (NBWA)
function computeNBWA({
  dimensions, // array of 7 scores [0..4]
  dimWeights = [0.05, 0.25, 0.15, 0.15, 0.05, 0.20, 0.15],
  roles, // array of 5 scores [0..4]
  roleWeights = [0.20, 0.25, 0.30, 0.15, 0.10], // Display, Headings, Body, Microcopy, Mono
  vetoGates = [true, true, true, true], // G1 (Contrast), G2 (Scale/Clip), G3 (CLS/Perf), G4 (Glyphs)
  beta = 0.70,
  epsilon = 0.10,
  gamma = 0.25
}) {
  // 1. Binary Veto Evaluation
  const vCrit = vetoGates.every(g => g === true) ? 1 : 0;

  // 2. Weighted Arithmetic Mean of Dimensions
  let sArith = 0;
  for (let i = 0; i < dimensions.length; i++) {
    sArith += dimensions[i] * dimWeights[i];
  }

  // 3. Regularized Weighted Geometric Mean
  let logGeomSum = 0;
  for (let i = 0; i < dimensions.length; i++) {
    logGeomSum += dimWeights[i] * Math.log(dimensions[i] + epsilon);
  }
  const sGeom = Math.exp(logGeomSum) - epsilon;

  // 4. Base Score (Hybrid 70% Geom / 30% Arith)
  const sBase = beta * sGeom + (1 - beta) * sArith;

  // 5. Weighted Variance and Standard Deviation
  let weightedVar = 0;
  for (let i = 0; i < dimensions.length; i++) {
    weightedVar += dimWeights[i] * Math.pow(dimensions[i] - sArith, 2);
  }
  const sigmaW = Math.sqrt(weightedVar);
  const sigmaMax = 2.0;
  const phiVar = Math.max(0, 1 - gamma * Math.pow(sigmaW / sigmaMax, 2));

  // 6. Role Disaggregated Score
  let sRoles = 0;
  for (let j = 0; j < roles.length; j++) {
    sRoles += roles[j] * roleWeights[j];
  }

  // 7. Composite Alignment Score (CAS)
  let casUncapped = sBase * phiVar;
  let finalScore = vCrit === 1 ? casUncapped : Math.min(casUncapped, 1.0) * 0.5;

  return {
    vCrit,
    sArith: Number(sArith.toFixed(4)),
    sGeom: Number(sGeom.toFixed(4)),
    sBase: Number(sBase.toFixed(4)),
    sigmaW: Number(sigmaW.toFixed(4)),
    phiVar: Number(phiVar.toFixed(4)),
    sRoles: Number(sRoles.toFixed(4)),
    finalCAS: Number(finalScore.toFixed(4)),
    status: vCrit === 1 
      ? (finalScore >= 3.5 ? 'EXCELLENT / DIFFERENTIATED' : finalScore >= 2.8 ? 'SOLID' : finalScore >= 1.8 ? 'PARTIAL' : 'WEAK')
      : 'VETOED (CRITICAL SAFETY FAILURE)'
  };
}

// Case 1: High aesthetic pretension but broken contrast (The "Blind Average Trap")
// D1=3, D2=0.5 (broken contrast/ergonomics), D3=3, D4=3.5, D5=3, D6=3.5, D7=1.0
const blindTrapFailingVeto = computeNBWA({
  dimensions: [3.0, 0.5, 3.0, 3.5, 3.0, 3.5, 1.0],
  roles: [3.5, 3.0, 0.5, 1.5, 3.0],
  vetoGates: [false, true, true, true] // G1 fails!
});

// Case 2: Thinking-as-a-Service Crema Editorial Benchmark
// D1 (Capital): 3.0 (Independent boutique consultancy, curated commercial/open fonts)
// D2 (UI Role & Ergonomics): 3.6 (Clear token hierarchy, 16.8:1 body contrast, 65ch line length, tabular nums)
// D3 (Typographic Classification): 3.7 (Fraunces editorial serif display + Plus Jakarta Sans body + IBM Plex Mono)
// D4 (Visual Archetype): 3.8 (Warm Editorial / Lujo Industrial, Crema day palette, 100% tokens.css BEM)
// D5 (Industry Fit): 3.5 (C-Suite strategic consulting, $28k-$98k packages, high-trust tone)
// D6 (Audience Context): 3.8 (Executive C-Suite positioning, PhD authority, zero tech hype)
// D7 (Tech Infrastructure): 3.5 (React 19, zero runtime CSS overhead, zero Tailwind slop, fast WOFF2)
// Roles: Display=3.8, Headings=3.6, Body=3.7, Microcopy=3.5, Mono=3.8
const taasBenchmark = computeNBWA({
  dimensions: [3.0, 3.6, 3.7, 3.8, 3.5, 3.8, 3.5],
  roles: [3.8, 3.6, 3.7, 3.5, 3.8],
  vetoGates: [true, true, true, true]
});

// Case 3: Generic AI Builder Slop (Universe B typical unstyled Inter)
// D1: 2.0, D2: 2.2, D3: 1.5, D4: 1.0, D5: 2.0, D6: 1.2, D7: 2.5
// Roles: Display=1.0, Headings=1.5, Body=2.2, Microcopy=2.0, Mono=2.0
const genericBuilderSlop = computeNBWA({
  dimensions: [2.0, 2.2, 1.5, 1.0, 2.0, 1.2, 2.5],
  roles: [1.0, 1.5, 2.2, 2.0, 2.0],
  vetoGates: [true, true, true, true]
});

console.log("CASE 1 (Blind Trap with Veto Failure):", JSON.stringify(blindTrapFailingVeto, null, 2));
console.log("CASE 2 (Thinking-as-a-Service Benchmark):", JSON.stringify(taasBenchmark, null, 2));
console.log("CASE 3 (Generic AI Builder Slop):", JSON.stringify(genericBuilderSlop, null, 2));
