"use client";

import { useState } from "react";
import { sampleIdea } from "@/lib/sampleData";
import type { ProductIdea } from "@/lib/types";

type IdeaFormProps = {
  initialIdea: ProductIdea;
  isLoading: boolean;
  onSubmit: (idea: ProductIdea) => void;
};

function parseList(value: string) {
  return value
    .split("\n")
    .map((item) => item.replace(/^[-*]\s*/, "").trim())
    .filter(Boolean);
}

export function IdeaForm({ initialIdea, isLoading, onSubmit }: IdeaFormProps) {
  const [productIdea, setProductIdea] = useState(initialIdea.productIdea);
  const [targetUser, setTargetUser] = useState(initialIdea.targetUser || "");
  const [mustHaveFeatures, setMustHaveFeatures] = useState((initialIdea.mustHaveFeatures || []).join("\n"));
  const [niceToHaveFeatures, setNiceToHaveFeatures] = useState((initialIdea.niceToHaveFeatures || []).join("\n"));
  const [constraints, setConstraints] = useState((initialIdea.constraints || []).join("\n"));
  const [error, setError] = useState("");

  function submit() {
    if (!productIdea.trim()) {
      setError("Product idea is required before generating a spec.");
      return;
    }

    setError("");
    onSubmit({
      productIdea: productIdea.trim(),
      targetUser: targetUser.trim(),
      mustHaveFeatures: parseList(mustHaveFeatures),
      niceToHaveFeatures: parseList(niceToHaveFeatures),
      constraints: parseList(constraints),
    });
  }

  function loadSample() {
    setProductIdea(sampleIdea.productIdea);
    setTargetUser(sampleIdea.targetUser || "");
    setMustHaveFeatures((sampleIdea.mustHaveFeatures || []).join("\n"));
    setNiceToHaveFeatures((sampleIdea.niceToHaveFeatures || []).join("\n"));
    setConstraints((sampleIdea.constraints || []).join("\n"));
    setError("");
  }

  return (
    <section className="panel" aria-labelledby="idea-heading">
      <div className="panel-header">
        <div>
          <span className="step-label">01 / Intent</span>
          <h2 id="idea-heading">Idea Input</h2>
        </div>
        <span className="badge">Product Agent</span>
      </div>
      <div className="panel-body">
        <div className="form-grid">
          <label className="field">
            <span>Product idea</span>
            <textarea
              className="textarea"
              value={productIdea}
              onChange={(event) => setProductIdea(event.target.value)}
              placeholder="Build a personal expense tracker for university students."
            />
          </label>
          <label className="field">
            <span>Target user</span>
            <input
              className="input"
              value={targetUser}
              onChange={(event) => setTargetUser(event.target.value)}
              placeholder="University students who want to manage monthly spending."
            />
          </label>
          <label className="field">
            <span>Must-have features</span>
            <textarea
              className="textarea"
              value={mustHaveFeatures}
              onChange={(event) => setMustHaveFeatures(event.target.value)}
              placeholder="One feature per line"
            />
          </label>
          <label className="field">
            <span>Nice-to-have features</span>
            <textarea
              className="textarea"
              value={niceToHaveFeatures}
              onChange={(event) => setNiceToHaveFeatures(event.target.value)}
              placeholder="One feature per line"
            />
          </label>
          <label className="field">
            <span>Constraints</span>
            <textarea
              className="textarea"
              value={constraints}
              onChange={(event) => setConstraints(event.target.value)}
              placeholder="No login&#10;No backend"
            />
          </label>
        </div>
        <div className="button-row">
          <button className="btn btn-primary" type="button" onClick={submit} disabled={isLoading}>
            {isLoading ? "Generating..." : "Generate Spec"}
          </button>
          <button className="btn" type="button" onClick={loadSample} disabled={isLoading}>
            Load Sample
          </button>
        </div>
        {error ? <p className="error">{error}</p> : null}
      </div>
    </section>
  );
}
