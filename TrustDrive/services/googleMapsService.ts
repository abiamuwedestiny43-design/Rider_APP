const GOOGLE_MAPS_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_KEY || "YOUR_GOOGLE_MAPS_KEY";

export async function findPlaceFromQuery(query: string) {
  try {
    const url = \`https://maps.googleapis.com/maps/api/place/textsearch/json?query=\${encodeURIComponent(query)}&key=\${GOOGLE_MAPS_KEY}\`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status === 'OK' && data.results.length > 0) {
      return data.results[0]; // Returns the first result which contains geometry.location (lat, lng), name, formatted_address
    }
    return null;
  } catch (error) {
    console.error("Google Maps API Error:", error);
    return null;
  }
}
