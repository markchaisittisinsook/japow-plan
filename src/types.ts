export interface TravelDay {
  date: string;
  title: string;
  description: string;
  location?: string;
  destinationContext?: string;
  activities: string[];
}

export interface TravelPlan {
  title: string;
  overview: string;
  days: TravelDay[];
}

export interface WeatherInfo {
  temp: number;
  low: number;
  condition: string;
  icon: "Sun" | "Cloud" | "CloudRain" | "Snow";
  note?: string;
}

export interface OutfitSuggestion {
  top: string;
  bottom: string;
  accessories: string[];
  reason: string;
}

export interface DayExtraData {
  weather: WeatherInfo;
  outfit: OutfitSuggestion;
}
