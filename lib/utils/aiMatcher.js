// AI Property Matching Algorithm

export function calculatePropertyMatch(userPreferences, property) {
  let score = 0;
  const reasons = [];
  const weights = {
    budget: 0.25,
    location: 0.20,
    type: 0.15,
    roi: 0.15,
    size: 0.15,
    timeline: 0.10
  };

  // Budget matching (25% weight)
  const budgetFit = calculateBudgetFit(userPreferences.budget, property.price);
  score += budgetFit * weights.budget;
  if (budgetFit > 0.9) {
    reasons.push('Perfect budget match');
  } else if (budgetFit > 0.7) {
    reasons.push('Within your budget range');
  }

  // Location matching (20% weight)
  const locations = Array.isArray(userPreferences.locations) 
    ? userPreferences.locations 
    : [userPreferences.locations].filter(Boolean);
  
  const locationFit = locations.length === 0 || locations.includes(property.locationArea) ? 1.0 : 0.3;
  score += locationFit * weights.location;
  if (locationFit === 1.0 && locations.length > 0) {
    reasons.push(`In your preferred area: ${property.locationArea}`);
  }

  // Type matching (15% weight)
  const types = Array.isArray(userPreferences.propertyTypes) 
    ? userPreferences.propertyTypes 
    : [userPreferences.propertyTypes].filter(Boolean);
  
  const typeFit = types.length === 0 || types.includes(property.propertyType) ? 1.0 : 0.5;
  score += typeFit * weights.type;
  if (typeFit === 1.0 && types.length > 0) {
    reasons.push('Matches your property type preference');
  }

  // ROI matching (15% weight) - for investment-focused buyers
  if (userPreferences.investmentGoal === 'investment' && property.rentalYield) {
    if (property.rentalYield >= 6) {
      score += weights.roi;
      reasons.push(`High ROI: ${property.rentalYield}% annual yield`);
    } else if (property.rentalYield >= 4) {
      score += weights.roi * 0.7;
      reasons.push(`Good ROI: ${property.rentalYield}% annual yield`);
    }
  } else if (userPreferences.investmentGoal !== 'investment') {
    score += weights.roi * 0.8; // Neutral for non-investment goals
  }

  // Size matching (15% weight)
  if (userPreferences.bedrooms && property.bedrooms) {
    if (userPreferences.bedrooms === property.bedrooms) {
      score += weights.size;
      reasons.push('Exact bedroom count match');
    } else if (Math.abs(userPreferences.bedrooms - property.bedrooms) === 1) {
      score += weights.size * 0.6;
    }
  } else {
    score += weights.size * 0.5; // Neutral if no bedroom preference
  }

  // Timeline matching (10% weight)
  if (userPreferences.timeline === '0-3 months' && property.completionStatus === 'READY') {
    score += weights.timeline;
    reasons.push('Ready to move in immediately');
  } else if (userPreferences.timeline === '3-6 months' && 
            (property.completionStatus === 'READY' || property.completionStatus === 'UNDER_CONSTRUCTION')) {
    score += weights.timeline * 0.8;
  } else if (userPreferences.timeline === '6-12 months') {
    score += weights.timeline * 0.6;
  }

  return {
    property,
    score: Math.round(score * 100),
    reasons: reasons.slice(0, 3) // Top 3 reasons
  };
}

function calculateBudgetFit(userBudget, propertyPrice) {
  if (!userBudget) return 0.5; // Neutral if no budget specified
  
  // Parse budget range (e.g., "1000000-3000000")
  const budgetParts = userBudget.split('-');
  const minBudget = parseFloat(budgetParts[0]);
  const maxBudget = parseFloat(budgetParts[1] || minBudget * 2);
  
  if (propertyPrice >= minBudget && propertyPrice <= maxBudget) {
    return 1.0; // Perfect fit
  }
  
  // Calculate how far off the price is
  const midBudget = (minBudget + maxBudget) / 2;
  const budgetRange = maxBudget - minBudget;
  const deviation = Math.abs(propertyPrice - midBudget);
  
  if (deviation <= budgetRange * 0.2) {
    return 0.9; // Very close
  } else if (deviation <= budgetRange * 0.5) {
    return 0.7; // Somewhat close
  } else if (deviation <= budgetRange) {
    return 0.5; // Within range tolerance
  }
  
  return 0.3; // Outside range
}

export function calculateLeadScore(inquiry) {
  let score = 10; // Base score
  
  // Contact quality
  if (inquiry.phone) score += 5;
  if (inquiry.email) score += 5;
  
  // Budget disclosed
  if (inquiry.budget) {
    score += 10;
    const budgetParts = inquiry.budget.split('-');
    const minBudget = parseFloat(budgetParts[0]);
    if (minBudget >= 5000000) {
      score += 20; // High-value property interest
    } else if (minBudget >= 2000000) {
      score += 10;
    }
  }
  
  // Timeline urgency
  if (inquiry.timeline === '0-3 months') score += 15;
  else if (inquiry.timeline === '3-6 months') score += 10;
  else if (inquiry.timeline === '6-12 months') score += 5;
  
  // Inquiry type
  if (inquiry.inquiryType === 'VIEWING_REQUEST') score += 30;
  else if (inquiry.inquiryType === 'CONSULTATION') score += 20;
  else if (inquiry.inquiryType === 'INFO_REQUEST') score += 10;
  else if (inquiry.inquiryType === 'AI_MATCH') score += 15;
  
  // Message quality
  if (inquiry.message && inquiry.message.length > 50) score += 5;
  if (inquiry.message && inquiry.message.length > 150) score += 5;
  
  return Math.min(score, 100); // Cap at 100
}
