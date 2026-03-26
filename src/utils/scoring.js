export const SCORE_WEIGHTS = {
  companyFit: 0.4,
  decisionPower: 0.3,
  purchaseReadiness: 0.3
};

export function calculateCompanyFitScore(company) {
  let score = 50; // Base score
  if (company.techStack?.includes("Azure")) score += 30;
  if (company.industry === "Manufacturing" || company.industry === "Software" || company.industry === "Healthcare") score += 10;
  return Math.min(100, score);
}

export function calculatePurchaseReadinessScore(company) {
  let score = 40; // Base score
  if (company.hiringTrend === "positive") score += 20;
  else if (company.hiringTrend === "negative") score -= 20;
  
  if (company.sentiment === "positive") score += 10;
  else if (company.sentiment === "negative") score -= 10;
  
  return Math.min(100, score);
}

export function calculateDecisionPowerScore(decisionMakers) {
  if (!decisionMakers || decisionMakers.length === 0) return 0;
  let maxScore = 40; // Base score
  
  decisionMakers.forEach(dm => {
    let dmScore = 40;
    if (dm.seniorityLevel === "C-Level") dmScore += 40;
    else if (dm.seniorityLevel === "VP") dmScore += 30;
    else if (dm.seniorityLevel === "Director" || dm.seniorityLevel === "Head") dmScore += 25;
    
    if (dmScore > maxScore) maxScore = dmScore;
  });
  
  return Math.min(100, maxScore);
}

export function calculateFinalLeadScore(company, decisionMakers) {
  const compFit = calculateCompanyFitScore(company);
  const readiness = calculatePurchaseReadinessScore(company);
  const decPower = calculateDecisionPowerScore(decisionMakers);
  
  const finalScore = 
    (compFit * SCORE_WEIGHTS.companyFit) + 
    (decPower * SCORE_WEIGHTS.decisionPower) + 
    (readiness * SCORE_WEIGHTS.purchaseReadiness);
    
  return {
    companyFitScore: compFit,
    decisionPowerScore: decPower,
    purchaseReadinessScore: readiness,
    finalLeadScore: Math.round(finalScore)
  };
}

export function generateStaticJustification(company) {
  let text = "This company ";
  if (company.hiringTrend === "positive") {
    text += "shows positive hiring momentum ";
  } else {
    text += "has a stable/neutral hiring trend ";
  }
  
  if (company.techStack?.includes("Azure")) {
    text += "and uses Azure technologies aligned with i2e offerings. ";
  } else {
    text += "and presents opportunities for technical alignment. ";
  }
  
  if (company.sentiment === "positive") {
    text += "Overall market sentiment is positive.";
  }
  
  return text.trim();
}
