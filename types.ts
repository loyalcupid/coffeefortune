export enum Mood {
  TIRED = 'TIRED',
  LONELY = 'LONELY',
  STRESSED = 'STRESSED',
  EXCITED = 'EXCITED',
  CALM = 'CALM',
  HAPPY = 'HAPPY',
}

export enum CardId {
  SUN = 'SUN',
  MOON = 'MOON',
  STAR = 'STAR',
}

export enum BrewStyle {
  AMERICANO = 'AMERICANO',
  LATTE = 'LATTE',
  DRIP = 'DRIP',
  POUR_OVER = 'POUR_OVER',
}

export enum Temperature {
  HOT = 'HOT',
  ICED = 'ICED',
  ANY = 'ANY',
}

export interface CoffeeItem {
  id: string;
  name: string;
  description: string;
  imageUrl?: string; // Optional for now, will use placeholders
  storeUrl: string;
}

export interface CoffeeRecommendation {
  coffeeId: string;
  brewStyle: BrewStyle;
  temperature: Temperature;
}

export interface FortuneResult {
  title: string;
  message: string;
  coffeeRecommendation: CoffeeRecommendation;
}

export interface FortuneMapping {
  [key: string]: FortuneResult;
}