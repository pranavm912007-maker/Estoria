
function getAreaValue(area = "") {
  return Number(area.replace(/,/g, "").match(/\d+/)?.[0] || 0);
}

function findProperty(properties, message) {
  const query = message.toLowerCase();

  return properties.find((property) => {
    const name = property.name.toLowerCase();
    const shortName = name.replace(/^the\s+/, "");
    const tourId = (property.tourId || "").toLowerCase();

    return (
      query.includes(name) ||
      query.includes(shortName) ||
      (tourId && query.includes(tourId))
    );
  });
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

export function getConciergeResponse(message, properties = []) {
  const query = message.toLowerCase().trim();

  if (!query) {
    return "Please tell me what you'd like to discover about ESTORIA.";
  }

  if (!properties.length) {
    return "Our property collection is currently unavailable. Please try again shortly.";
  }

  // GREETINGS

  if (/^(hi|hello|hey|good morning|good evening|good afternoon)[!. ]*$/i.test(query)) {
    return "Welcome to ESTORIA. It's a pleasure to assist you. Would you like to explore our properties, compare prices or arrange a private viewing?";
  }

  // PRIVATE VIEWING

  if (
    query.includes("viewing") ||
    query.includes("visit") ||
    query.includes("appointment") ||
    query.includes("book")
  ) {
    return "You can arrange a private viewing through the Private Viewing section. Select your preferred property, choose a date and time, and enter your contact details. Please note that the current form is a demonstration and does not submit a real booking.";
  }

  // ALL PROPERTIES

  if (
    query.includes("all properties") ||
    query.includes("show me properties") ||
    query.includes("our collection") ||
    query.includes("list properties") ||
    query.includes("available properties")
  ) {
    return `Here is the ESTORIA collection:\n\n${formatPropertyList(properties)}`;
  }

  // LARGEST PROPERTY

  if (
    query.includes("largest") ||
    query.includes("biggest") ||
    query.includes("most spacious")
  ) {
    const largest = [...properties].sort(
      (a, b) => getAreaValue(b.area) - getAreaValue(a.area)
    )[0];

    return `${largest.name} is the largest property in our collection, offering ${largest.area} of area. It is located in ${largest.location} and priced at ${largest.price}.`;
  }

  // SMALLEST PROPERTY

  if (
    query.includes("smallest") ||
    query.includes("least area")
  ) {
    const smallest = [...properties].sort(
      (a, b) => getAreaValue(a.area) - getAreaValue(b.area)
    )[0];

    return `${smallest.name} is the most compact property in our collection, offering ${smallest.area} of area. Its price is ${smallest.price}.`;
  }

  // MOST EXPENSIVE

  if (
    query.includes("most expensive") ||
    query.includes("highest price") ||
    query.includes("costliest")
  ) {
    const expensive = [...properties].sort(
      (a, b) => b.priceValue - a.priceValue
    )[0];

    return `${expensive.name} is our highest-priced property at ${expensive.price}. It offers ${expensive.beds} bedrooms and ${expensive.area} of area.`;
  }

  // MOST AFFORDABLE

  if (
    query.includes("cheapest") ||
    query.includes("affordable") ||
    query.includes("lowest price") ||
    query.includes("least expensive")
  ) {
    const affordable = [...properties].sort(
      (a, b) => a.priceValue - b.priceValue
    )[0];

    return `${affordable.name} is the most affordable property in our collection, priced at ${affordable.price}. It has ${affordable.beds} bedrooms and ${affordable.area} of area.`;
  }

  // MOST BEDROOMS

  if (
    query.includes("most bedrooms") ||
    query.includes("most beds")
  ) {
    const highest = Math.max(...properties.map((item) => item.beds));
    const matches = properties.filter((item) => item.beds === highest);

    return `The highest bedroom count in our collection is ${highest}.\n\n${formatPropertyList(matches)}`;
  }

  // PROPERTY LOCATION SEARCH

  const cityMatch = properties.find((item) =>
    query.includes(item.location.split(",")[0].toLowerCase())
  );

  if (
    cityMatch &&
    (query.includes("in ") ||
      query.includes("location") ||
      query.includes("where") ||
      query.includes("city") ||
      query.includes("property") ||
      query.includes("properties"))
  ) {
    const matches = properties.filter(
      (item) => item.location === cityMatch.location
    );

    return `Here are the properties in ${cityMatch.location}:\n\n${formatPropertyList(matches)}`;
  }

  // SPECIFIC PROPERTY

  const property = findProperty(properties, query);

  if (property) {
    if (
      query.includes("price") ||
      query.includes("cost") ||
      query.includes("expensive")
    ) {
      return `${property.name} is priced at ${property.price}. It is located in ${property.location}.`;
    }

    if (
      query.includes("bedroom") ||
      query.includes("bathroom") ||
      query.includes("beds") ||
      query.includes("baths")
    ) {
      return `${property.name} has ${property.beds} bedrooms and ${property.baths} bathrooms, with ${property.area} of area.`;
    }

    if (
      query.includes("area") ||
      query.includes("size") ||
      query.includes("square feet")
    ) {
      return `${property.name} offers ${property.area} of area.`;
    }

    if (
      query.includes("amenities") ||
      query.includes("highlights") ||
      query.includes("features")
    ) {
      const highlights = (property.highlights || [])
        .map((item) => `• ${item}`)
        .join("\n");

      return `Here are the highlights of ${property.name}:\n\n${highlights || "No additional highlights are available."}`;
    }

    return formatProperty(property);
  }

  // COMPARISON AND RECOMMENDATIONS

  if (
    query.includes("compare") ||
    query.includes("difference") ||
    query.includes("recommend")
  ) {
    return `I'd be happy to help you choose. Here is our collection:\n\n${formatPropertyList(properties)}\n\nTell me your preferred location, budget or space requirements, and I can narrow down the options.`;
  }

  // GENERAL PROPERTY QUESTIONS

  if (
    query.includes("property") ||
    query.includes("house") ||
    query.includes("home") ||
    query.includes("villa") ||
    query.includes("apartment") ||
    query.includes("penthouse")
  ) {
    return `I'd be happy to help you explore ESTORIA.\n\n${formatPropertyList(properties)}`;
  }

  // FALLBACK

  return "I'd be delighted to help you discover ESTORIA. Ask me about property prices, locations, bedrooms, sizes, features or private viewings. For example: Which property has the largest area?";
}
