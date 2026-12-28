
function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[₹,]/g, "")
    .replace(/[?!.,]/g, " ")
    .replace(/['’]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getAreaValue(area = "") {
  return Number(area.replace(/,/g, "").match(/\d+/)?.[0] || 0);
}

function getPrice(property) {
  return Number(property.priceValue || 0);
}

function formatProperty(property) {
  return [
    property.name,
    `Type: ${property.type}`,
    `Location: ${property.location}`,
    `Price: ${property.price}`,
    `Bedrooms: ${property.beds}`,
    `Bathrooms: ${property.baths}`,
    `Area: ${property.area}`,
    `Description: ${property.description}`,
    `Highlights: ${(property.highlights || []).join(", ")}`,
  ].join("\n");
}

function formatPropertyList(properties) {
  return properties.map(formatProperty).join("\n\n");
}

function findProperty(properties, query) {
  return properties.find((property) => {
    const name = normalize(property.name);
    const shortName = name.replace(/^the\s+/, "");
    const tourId = normalize(property.tourId || "");

    return (
      query.includes(name) ||
      query.includes(shortName) ||
      (tourId && query.includes(tourId))
    );
  });
}

function findNamedProperties(properties, query) {
  return properties.filter((property) => {
    const name = normalize(property.name);
    const shortName = name.replace(/^the\s+/, "");

    return query.includes(name) || query.includes(shortName);
  });
}

function formatMoney(value) {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2).replace(/\.?0+$/, "")} crore`;
  }

  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2).replace(/\.?0+$/, "")} lakh`;
  }

  return `₹${value.toLocaleString("en-IN")}`;
}

function getBudget(query) {
  const croreMatch = query.match(
    /(\d+(?:\.\d+)?)\s*(?:crore|crores|cr)\b/
  );

  const lakhMatch = query.match(
    /(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lacs)\b/
  );

  if (croreMatch) return Number(croreMatch[1]) * 10000000;
  if (lakhMatch) return Number(lakhMatch[1]) * 100000;

  const numberMatch = query.match(
    /(?:budget|under|within|below|upto|up to|around|approximately|approx|spend|afford)\s*(?:rs\.?\s*)?(\d+(?:\.\d+)?)/
  );

  if (numberMatch) {
    const value = Number(numberMatch[1]);

    if (value > 0 && value < 100) {
      return value * 10000000;
    }

    if (value >= 100 && value <= 10000) {
      return value * 100000;
    }
  }

  return null;
}

function getLocation(properties, query) {
  return properties.filter((property) => {
    const city = normalize(property.location.split(",")[0]);
    return city && query.includes(city);
  });
}

function getPropertyRecommendation(properties, query) {
  let matches = [...properties];

  const budget = getBudget(query);

  if (budget) {
    matches = matches.filter(
      (property) => getPrice(property) <= budget
    );
  }

  const locationMatches = getLocation(properties, query);

  if (locationMatches.length) {
    matches = matches.filter((property) =>
      locationMatches.includes(property)
    );
  }

  if (
    /large family|big family|spacious family|joint family/.test(query)
  ) {
    matches = matches.filter((property) => property.beds >= 4);
  }

  if (/small family|couple|compact/.test(query)) {
    matches = matches.filter((property) => property.beds <= 3);
  }

  const type = query.match(
    /\b(villa|bungalow|farmhouse|penthouse|apartment)\b/
  );

  if (type) {
    matches = matches.filter((property) =>
      normalize(`${property.type} ${property.name}`).includes(type[0])
    );
  }

  const bedroomMatch = query.match(/(\d+)\s*(?:bedroom|bed|bhk)/);

  if (bedroomMatch) {
    matches = matches.filter(
      (property) => property.beds >= Number(bedroomMatch[1])
    );
  }

  return matches;
}

function getPricePerSqFt(property) {
  const area = getAreaValue(property.area);
  return area ? getPrice(property) / area : 0;
}

function compareProperties(first, second) {
  return `${first.name} vs ${second.name}\n\n` +
    `PRICE\n${first.name}: ${first.price}\n${second.name}: ${second.price}\n\n` +
    `AREA\n${first.name}: ${first.area}\n${second.name}: ${second.area}\n\n` +
    `BEDROOMS\n${first.name}: ${first.beds}\n${second.name}: ${second.beds}\n\n` +
    `BATHROOMS\n${first.name}: ${first.baths}\n${second.name}: ${second.baths}\n\n` +
    `LOCATION\n${first.name}: ${first.location}\n${second.name}: ${second.location}`;
}

export function getConciergeResponse(message, properties = []) {
  const query = normalize(message);

  if (!query) {
    return "What would you like to discover about ESTORIA today?";
  }

  if (!properties.length) {
    return "Our property collection is currently unavailable. Please try again shortly.";
  }

  // GREETINGS

  if (
    /^(hi|hello|hey|good morning|good afternoon|good evening|how are you)$/.test(query)
  ) {
    return "Welcome to ESTORIA. I'm here to help you discover your next home. Ask me about properties, prices, locations, features or recommendations.";
  }

  // PRIVATE VIEWINGS

  if (
    /viewing|visit|appointment|book a visit|schedule a visit|see the property|see it in person|tour the property/.test(query)
  ) {
    return "You can arrange a private viewing through ESTORIA's Private Viewing section. Select a property, choose your preferred date and time, and enter your contact details.\n\nPlease note that the current form is a demonstration and does not submit a real booking.";
  }

  // TWO-PROPERTY COMPARISON

  const namedProperties = findNamedProperties(properties, query);

  if (
    namedProperties.length >= 2 &&
    /compare|comparison|versus|vs\b|difference|better|which one/.test(query)
  ) {
    return compareProperties(namedProperties[0], namedProperties[1]);
  }

  // SPECIFIC PROPERTY

  const property = findProperty(properties, query);

  if (property) {
    if (
      /price|cost|expensive|worth|priced|how much|afford/.test(query)
    ) {
      return `${property.name} is priced at ${property.price} and is located in ${property.location}.`;
    }

    if (
      /bedroom|bathroom|beds|baths|rooms|bhk/.test(query)
    ) {
      return `${property.name} offers ${property.beds} bedrooms and ${property.baths} bathrooms, with ${property.area} of space.`;
    }

    if (
      /area|size|square feet|sq ft|spacious|space/.test(query)
    ) {
      return `${property.name} offers ${property.area} of space.`;
    }

    if (
      /amenities|highlights|features|facilities|special|unique|offer|included/.test(query)
    ) {
      const highlights = (property.highlights || [])
        .map((item) => `• ${item}`)
        .join("\n");

      return `Here are the highlights of ${property.name}:\n\n${highlights || "No additional highlights are available."}\n\n${property.description}`;
    }

    if (/where|location|located|city/.test(query)) {
      return `${property.name} is located in ${property.location}.`;
    }

    if (/type|kind|what is it|what kind/.test(query)) {
      return `${property.name} is a ${property.type} located in ${property.location}.`;
    }

    return formatProperty(property);
  }

  // PROPERTY PRICE RANGE

  if (
    /price range|overall prices|starting price|maximum price|how much.*properties|how much.*homes|what.*price.*range/.test(query)
  ) {
    const prices = properties.map(getPrice).filter(Boolean);

    return `ESTORIA properties currently range from ${formatMoney(
      Math.min(...prices)
    )} to ${formatMoney(Math.max(...prices))}.\n\nTell me your approximate budget and I can find properties within your range.`;
  }

  // BUDGET SEARCH

  const budget = getBudget(query);

  if (
    budget &&
    /budget|under|within|below|upto|up to|afford|spend|buy|purchase|crore|cr|lakh|lac|around|approximately/.test(query)
  ) {
    const matches = properties.filter(
      (item) => getPrice(item) <= budget
    );

    if (!matches.length) {
      const cheapest = [...properties].sort(
        (a, b) => getPrice(a) - getPrice(b)
      )[0];

      return `I couldn't find a property within ${formatMoney(budget)} in our current collection.\n\nOur most affordable property is ${cheapest.name}, priced at ${cheapest.price}.`;
    }

    return `Based on your budget of ${formatMoney(budget)}, these properties are within your range:\n\n${formatPropertyList(matches)}\n\nWould you like me to compare these options?`;
  }

  // ALL PROPERTIES

  if (
    /all properties|show.*properties|list.*properties|property collection|our collection|available homes|available properties|what.*properties|how many properties|how many homes/.test(query)
  ) {
    return `ESTORIA currently features ${properties.length} properties:\n\n${formatPropertyList(properties)}\n\nYou can ask me about any property individually or compare them.`;
  }

  // LOCATION SEARCH

  const locationMatches = getLocation(properties, query);

  if (locationMatches.length) {
    const city = locationMatches[0].location;

    return `Here are the ESTORIA properties in ${city}:\n\n${formatPropertyList(locationMatches)}`;
  }

  // LARGEST PROPERTY

  if (
    /largest|biggest|most spacious|maximum area|maximum space|more space|more spacious/.test(query)
  ) {
    const largest = [...properties].sort(
      (a, b) => getAreaValue(b.area) - getAreaValue(a.area)
    )[0];

    return `${largest.name} is the largest property in our collection, offering ${largest.area} of space in ${largest.location}. Its price is ${largest.price}.`;
  }

  // SMALLEST PROPERTY

  if (/smallest|least area|most compact/.test(query)) {
    const smallest = [...properties].sort(
      (a, b) => getAreaValue(a.area) - getAreaValue(b.area)
    )[0];

    return `${smallest.name} is our most compact property, offering ${smallest.area} of space. It is priced at ${smallest.price}.`;
  }

  // MOST EXPENSIVE

  if (
    /most expensive|highest price|costliest|premium priced|most costly/.test(query)
  ) {
    const expensive = [...properties].sort(
      (a, b) => getPrice(b) - getPrice(a)
    )[0];

    return `${expensive.name} is our highest-priced property at ${expensive.price}. It offers ${expensive.beds} bedrooms and ${expensive.area} of space.`;
  }

  // MOST AFFORDABLE

  if (
    /cheapest|most affordable|lowest price|least expensive|budget friendly|lowest cost/.test(query)
  ) {
    const cheapest = [...properties].sort(
      (a, b) => getPrice(a) - getPrice(b)
    )[0];

    return `${cheapest.name} is our most affordable property, priced at ${cheapest.price}. It offers ${cheapest.beds} bedrooms and ${cheapest.area} of space.`;
  }

  // MOST BEDROOMS

  if (
    /most bedrooms|maximum bedrooms|most beds|highest bedroom|more bedrooms/.test(query)
  ) {
    const highest = Math.max(...properties.map((item) => item.beds));
    const matches = properties.filter(
      (item) => item.beds === highest
    );

    return `The highest bedroom count in our collection is ${highest}.\n\n${formatPropertyList(matches)}`;
  }

  // MOST BATHROOMS

  if (/most bathrooms|maximum bathrooms|most baths/.test(query)) {
    const highest = Math.max(...properties.map((item) => item.baths));
    const matches = properties.filter(
      (item) => item.baths === highest
    );

    return `The highest bathroom count in our collection is ${highest}.\n\n${formatPropertyList(matches)}`;
  }

  // BEST SPACE FOR PRICE

  if (
    /price per square|price per sq|value for money|space for the money|area for the price|more space for/.test(query)
  ) {
    const sorted = [...properties].sort(
      (a, b) => getPricePerSqFt(a) - getPricePerSqFt(b)
    );

    const best = sorted[0];

    return `${best.name} offers the lowest price per square foot in our current collection.\n\nIts price is ${best.price} for ${best.area} of space.\n\nThis is a simple price-to-area comparison, not a complete assessment of property value.`;
  }

  // GENERAL COMPARISON

  if (/compare|comparison|difference|versus|vs\b/.test(query)) {
    return `I'd be happy to compare properties.\n\n${formatPropertyList(properties)}\n\nYou can name two properties, for example: "Compare The Glass Pavilion and Azure Heights."`;
  }

  // RECOMMENDATIONS

  if (
    /recommend|suggest|which.*should|help me choose|best property|best home|suitable for|looking for|looking to buy|family home/.test(query)
  ) {
    const matches = getPropertyRecommendation(properties, query);

    if (!matches.length) {
      return "I couldn't find a property matching all those requirements. Could you tell me your budget, preferred location or required number of bedrooms?";
    }

    return `Based on your requirements, these properties may suit you:\n\n${formatPropertyList(matches)}\n\nWould you like to explore one of these in more detail?`;
  }

  // GENERAL PROPERTY QUESTIONS

  if (
    /property|house|home|villa|apartment|penthouse|farmhouse|residence/.test(query)
  ) {
    return `I'd be happy to help you explore ESTORIA.\n\nYou can ask me about:\n• Property prices and budgets\n• Bedrooms and bathrooms\n• Property sizes\n• Locations\n• Features and highlights\n• Comparisons and recommendations`;
  }

  // UNKNOWN QUESTIONS

  return "I couldn't quite understand what you're looking for.\n\nI can help with ESTORIA properties, prices, budgets, locations, features, comparisons and private viewings.\n\nTry asking:\n• Tell me about The Glass Pavilion.\n• Which property is the most affordable?\n• Show me properties in Pune.\n• Which home has the most bedrooms?\n• Find a property under ₹5 crore.\n• What makes Azure Heights special?";
}
