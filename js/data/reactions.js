/**
 * js/data/reactions.js
 * School lab reaction data. Plain script (no modules), works from file://
 *
 * Conventions:
 *  - Chemical ids are formulas, e.g. "HCl", "Pb(NO3)2", "C2H5OH".
 *  - enthalpy_kJ_mol: approximate textbook value per mole of the equation
 *    AS WRITTEN. Negative = exothermic, positive = endothermic.
 *  - products[].ratio: stoichiometric coefficient in the equation.
 *  - minTemp_C: lowest temperature at which the simulation triggers it
 *    (0 = proceeds at room temperature).
 *  - colorHex: main colour of the mixture or solid after reaction.
 *  - Optional: catalysts (ids not consumed), requiresFlame (boolean).
 *    O2 for combustion is taken from the air.
 */
window.REACTIONS = [
  /* ---------- Acid-base neutralization ---------- */
  {
    id: "neutralization_hcl_naoh",
    reactants: ["HCl", "NaOH"],
    minTemp_C: 0,
    enthalpy_kJ_mol: -57.1,
    equation: "HCl(aq) + NaOH(aq) → NaCl(aq) + H2O(l)",
    rate: "instant",
    products: [{ id: "NaCl", ratio: 1 }, { id: "H2O", ratio: 1 }],
    visualEffects: {
      colorHex: "#EAF6FF",
      bubbles: false,
      gasName: null,
      precipitate: false,
      precipitateColor: null,
      smoke: false,
      explosionRisk: false,
      warningText: "Exothermic. HCl and NaOH are corrosive: wear goggles and use dilute solutions."
    }
  },
  {
    id: "neutralization_h2so4_naoh",
    reactants: ["H2SO4", "NaOH"],
    minTemp_C: 0,
    enthalpy_kJ_mol: -114.0,
    equation: "H2SO4(aq) + 2NaOH(aq) → Na2SO4(aq) + 2H2O(l)",
    rate: "instant",
    products: [{ id: "Na2SO4", ratio: 1 }, { id: "H2O", ratio: 2 }],
    visualEffects: {
      colorHex: "#EAF6FF",
      bubbles: false,
      gasName: null,
      precipitate: false,
      precipitateColor: null,
      smoke: false,
      explosionRisk: false,
      warningText: "Strongly exothermic. Add acid slowly; never add water to concentrated H2SO4."
    }
  },

  /* ---------- Acid + carbonate ---------- */
  {
    id: "carbonate_caco3_hcl",
    reactants: ["CaCO3", "HCl"],
    minTemp_C: 0,
    enthalpy_kJ_mol: -14.4,
    equation: "CaCO3(s) + 2HCl(aq) → CaCl2(aq) + H2O(l) + CO2(g)",
    rate: "fast",
    products: [{ id: "CaCl2", ratio: 1 }, { id: "H2O", ratio: 1 }, { id: "CO2", ratio: 1 }],
    visualEffects: {
      colorHex: "#EEF4F7",
      bubbles: true,
      gasName: "Carbon dioxide (CO2)",
      precipitate: false,
      precipitateColor: null,
      smoke: false,
      explosionRisk: false,
      warningText: "Gas is released. Do not seal the container."
    }
  },

  /* ---------- Precipitation ---------- */
  {
    id: "precipitation_agcl",
    reactants: ["AgNO3", "NaCl"],
    minTemp_C: 0,
    enthalpy_kJ_mol: -65.5,
    equation: "AgNO3(aq) + NaCl(aq) → AgCl(s) + NaNO3(aq)",
    rate: "instant",
    products: [{ id: "AgCl", ratio: 1 }, { id: "NaNO3", ratio: 1 }],
    visualEffects: {
      colorHex: "#F2F2F2",
      bubbles: false,
      gasName: null,
      precipitate: true,
      precipitateColor: "#F5F5F5", // white, darkens in light
      smoke: false,
      explosionRisk: false,
      warningText: "AgNO3 is corrosive and stains skin black. Collect silver waste."
    }
  },
  {
    id: "precipitation_pbi2",
    reactants: ["Pb(NO3)2", "KI"],
    minTemp_C: 0,
    enthalpy_kJ_mol: -63.0,
    equation: "Pb(NO3)2(aq) + 2KI(aq) → PbI2(s) + 2KNO3(aq)",
    rate: "instant",
    products: [{ id: "PbI2", ratio: 1 }, { id: "KNO3", ratio: 2 }],
    visualEffects: {
      colorHex: "#FFE135",
      bubbles: false,
      gasName: null,
      precipitate: true,
      precipitateColor: "#FFD700", // bright yellow
      smoke: false,
      explosionRisk: false,
      warningText: "TOXIC: lead compounds. Wear gloves and dispose of as heavy-metal waste."
    }
  },
  {
    id: "precipitation_cuoh2",
    reactants: ["CuSO4", "NaOH"],
    minTemp_C: 0,
    enthalpy_kJ_mol: -54.6,
    equation: "CuSO4(aq) + 2NaOH(aq) → Cu(OH)2(s) + Na2SO4(aq)",
    rate: "instant",
    products: [{ id: "Cu(OH)2", ratio: 1 }, { id: "Na2SO4", ratio: 1 }],
    visualEffects: {
      colorHex: "#6EC1E4",
      bubbles: false,
      gasName: null,
      precipitate: true,
      precipitateColor: "#3A8FD1", // pale blue gel
      smoke: false,
      explosionRisk: false,
      warningText: "NaOH is corrosive; CuSO4 is harmful and toxic to aquatic life."
    }
  },

  /* ---------- Single displacement ---------- */
  {
    id: "displacement_zn_hcl",
    reactants: ["Zn", "HCl"],
    minTemp_C: 0,
    enthalpy_kJ_mol: -153.9,
    equation: "Zn(s) + 2HCl(aq) → ZnCl2(aq) + H2(g)",
    rate: "fast",
    products: [{ id: "ZnCl2", ratio: 1 }, { id: "H2", ratio: 1 }],
    visualEffects: {
      colorHex: "#E8EEF0",
      bubbles: true,
      gasName: "Hydrogen (H2)",
      precipitate: false,
      precipitateColor: null,
      smoke: false,
      explosionRisk: true,
      warningText: "Hydrogen is highly flammable and explosive with air. Keep flames away."
    }
  },

  /* ---------- Thermal decomposition ---------- */
  {
    id: "decomposition_nahco3",
    reactants: ["NaHCO3"],
    minTemp_C: 80, // slow near 80 °C, much faster above 100 °C
    enthalpy_kJ_mol: 135.6,
    equation: "2NaHCO3(s) → Na2CO3(s) + H2O(g) + CO2(g)",
    rate: "slow",
    products: [{ id: "Na2CO3", ratio: 1 }, { id: "H2O", ratio: 1 }, { id: "CO2", ratio: 1 }],
    visualEffects: {
      colorHex: "#FAFAFA",
      bubbles: true,
      gasName: "Carbon dioxide (CO2) and water vapor",
      precipitate: false,
      precipitateColor: null,
      smoke: false,
      explosionRisk: false,
      warningText: "Hot glassware. Heat in an open tube pointed away from people."
    }
  },

  /* ---------- Catalytic decomposition ---------- */
  {
    id: "decomposition_h2o2_ki",
    reactants: ["H2O2", "KI"],
    catalysts: ["KI"], // KI is not consumed overall
    minTemp_C: 0,
    enthalpy_kJ_mol: -189.2,
    equation: "2H2O2(aq) → 2H2O(l) + O2(g)  [KI catalyst]",
    rate: "fast",
    products: [{ id: "H2O", ratio: 2 }, { id: "O2", ratio: 1 }],
    visualEffects: {
      colorHex: "#D9A441", // amber tint from some iodine formed
      bubbles: true,
      gasName: "Oxygen (O2)",
      precipitate: false,
      precipitateColor: null,
      smoke: false,
      explosionRisk: false,
      warningText: "Hot foam and steam possible. Use dilute H2O2 (about 3-6%) and wear goggles."
    }
  },

  /* ---------- Flammable vapor ignition ---------- */
  {
    id: "combustion_ethanol",
    reactants: ["C2H5OH"],
    requiresFlame: true, // heat alone must not ignite it in the simulation
    minTemp_C: 78,       // boiling point; real vapor can ignite from about 13 °C
    enthalpy_kJ_mol: -1367,
    equation: "C2H5OH(l) + 3O2(g) → 2CO2(g) + 3H2O(l)",
    rate: "fast",
    products: [{ id: "CO2", ratio: 2 }, { id: "H2O", ratio: 3 }],
    visualEffects: {
      colorHex: "#5B8CFF", // pale blue flame
      bubbles: true,       // boiling
      gasName: "Ethanol vapor, carbon dioxide (CO2)",
      precipitate: false,
      precipitateColor: null,
      smoke: false,
      explosionRisk: true,
      warningText: "FIRE HAZARD: never heat ethanol over a Bunsen flame. Use a hot water bath with all flames out."
    }
  }
];
