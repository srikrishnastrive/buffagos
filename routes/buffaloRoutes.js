// routes/buffaloRoutes.js
import { Router } from "express";

const router = Router();

router.post("/simulate", (req, res) => {
  try {
    let { units, years, startYear } = req.body;

    units = Number(units) || 1;
    years = Number(years) || 10;
    startYear = Number(startYear) || 2026;

    const totalSteps = years * 2; // each step = 6 months (Jan / Jul)
    let nextId = 1;

    const buffaloes = [];

    // Helper to create initial mothers per unit
    const createInitialMothers = () => {
      for (let u = 0; u < units; u++) {
        // Mother A: January calving (step 0)
        buffaloes.push({
          id: nextId++,
          unit: u + 1,
          parentId: null,
          generation: 0,
          birthStep: 0,
          birthYear: startYear,
          birthMonth: "Jan",
          firstCalvingStep: 0, // Jan of startYear
          calvingPhase: "Jan",
          role: "Founding Mother A",
        });

        // Mother B: July calving (step 1)
        buffaloes.push({
          id: nextId++,
          unit: u + 1,
          parentId: null,
          generation: 0,
          birthStep: 0,
          birthYear: startYear,
          birthMonth: "Jan",
          firstCalvingStep: 1, // Jul of startYear
          calvingPhase: "Jul",
          role: "Founding Mother B",
        });
      }
    };

    createInitialMothers();

    // Main simulation loop (Jan/Jul steps)
    for (let step = 0; step <= totalSteps; step++) {
      // which month/year is this step?
      const month = step % 2 === 0 ? "Jan" : "Jul";
      const year = startYear + Math.floor(step / 2);

      // Find all buffaloes that are calving at this step
      const mothers = buffaloes.filter((b) => {
        return (
          b.firstCalvingStep <= step &&
          (step - b.firstCalvingStep) % 2 === 0 // every 1 year = 2 steps
        );
      });

      for (const mom of mothers) {
        const calf = {
          id: nextId++,
          unit: mom.unit,
          parentId: mom.id,
          generation: mom.generation + 1,
          birthStep: step,
          birthYear: year,
          birthMonth: month,
          firstCalvingStep: step + 6, // start calving 3 years later
          calvingPhase: month,
          role: "Calf",
        };

        buffaloes.push(calf);
      }
    }

    res.json({
      units,
      years,
      startYear,
      totalBuffaloes: buffaloes.length,
      buffaloes,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Simulation error", details: err.message });
  }
});

export default router;
