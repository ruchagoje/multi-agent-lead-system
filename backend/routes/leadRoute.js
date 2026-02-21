import express from "express";
import { intakeAgent } from "../agents/intakeAgent.js";
import { qualificationAgent } from "../agents/qualificationAgent.js";
import { dispatchAgent } from "../agents/dispatchAgent.js";
import { pool } from "../db/db.js";

const router = express.Router();

router.post("/lead", async (req, res) => {
  console.log("[WEBHOOK] Incoming lead", req.body);

  const intake = intakeAgent(req.body);

  if (!intake.valid) {
    await pool.query(
      `INSERT INTO leads (name,email,message,source,status)
       VALUES ($1,$2,$3,$4,'validation_failed')`,
      [req.body.name, req.body.email, req.body.message, req.body.source]
    );
    return res.status(400).json({ error: intake.reason });
  }

  const priority = qualificationAgent(req.body.message);

  const lead = await pool.query(
    `INSERT INTO leads (name,email,message,source,priority,status)
     VALUES ($1,$2,$3,$4,$5,'qualified') RETURNING id`,
    [req.body.name, req.body.email, req.body.message, req.body.source, priority]
  );

  const dispatch = await dispatchAgent(req.body.email, priority);

  await pool.query(
    `UPDATE leads
     SET status=$1, api_response_code=$2, retry_count=$3
     WHERE id=$4`,
    [
      dispatch.success ? "completed" : "api_failed",
      dispatch.code,
      dispatch.retries,
      lead.rows[0].id
    ]
  );

  res.json({ status: "done" });
});

export default router;