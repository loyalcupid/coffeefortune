import { BrewStyle, CardId, CoffeeItem, FortuneMapping, Mood, Temperature } from './types';

export const STORE_BASE_URL = 'https://www.k-coffee.shop';

export const COFFEE_LIST: CoffeeItem[] = [
  {
    id: 'HONEYROI_BLEND',
    name: '허니앤로이 허니로이 블렌딩',
    description: '부드러운 산미와 고소함이 함께 있는 데일리 블렌드',
    storeUrl: STORE_BASE_URL,
  },
  {
    id: 'ETHIOPIA_SINGLE',
    name: '허니앤로이 에티오피아 싱글오리진',
    description: '화사한 꽃향기와 산뜻한 산미가 특징',
    storeUrl: STORE_BASE_URL,
  },
  {
    id: 'DECAF_BLEND',
    name: '허니앤로이 디카페인 블렌딩',
    description: '카페인 걱정 없이 즐기는 고소한 풍미',
    storeUrl: STORE_BASE_URL,
  },
  {
    id: 'DARK_KNIGHT',
    name: '허니앤로이 다크 나이트',
    description: '묵직한 바디감과 다크 초콜릿의 여운',
    storeUrl: STORE_BASE_URL,
  }
];

// Helper to construct keys
const getKey = (mood: Mood, cardId: CardId) => `${mood}_${cardId}`;

export const FORTUNE_MAPPING: FortuneMapping = {
  // TIRED
  [getKey(Mood.TIRED, CardId.SUN)]: {
    title: '지친 하루에 필요한 작은 태양',
    message: '몸도 마음도 무거운 당신, 부드럽지만 확실하게 에너지를 채워줄 한 잔이 필요해요. 햇살처럼 따뜻한 활력을 불어넣어 보세요.',
    coffeeRecommendation: { coffeeId: 'HONEYROI_BLEND', brewStyle: BrewStyle.AMERICANO, temperature: Temperature.HOT },
  },
  [getKey(Mood.TIRED, CardId.MOON)]: {
    title: '휴식이 우선인 당신',
    message: '지금은 무리해서 달리기보다 잠시 멈춰야 할 때입니다. 카페인 부담을 줄이거나 부드러운 우유와 함께 위로받는 시간을 가져보세요.',
    coffeeRecommendation: { coffeeId: 'HONEYROI_BLEND', brewStyle: BrewStyle.LATTE, temperature: Temperature.ANY },
  },
  [getKey(Mood.TIRED, CardId.STAR)]: {
    title: '반짝이는 영감이 필요한 순간',
    message: '피곤함 속에서도 번뜩이는 아이디어가 숨어있어요. 산뜻한 산미가 정신을 맑게 깨워줄 거예요.',
    coffeeRecommendation: { coffeeId: 'ETHIOPIA_SINGLE', brewStyle: BrewStyle.POUR_OVER, temperature: Temperature.ICED },
  },

  // STRESSED
  [getKey(Mood.STRESSED, CardId.SUN)]: {
    title: '스트레스를 날려버릴 강력한 한 방',
    message: '답답한 마음을 뻥 뚫어줄 시원하고 진한 커피가 필요해요. 복잡한 생각은 잠시 내려두고 커피 향에만 집중해보세요.',
    coffeeRecommendation: { coffeeId: 'DARK_KNIGHT', brewStyle: BrewStyle.AMERICANO, temperature: Temperature.ICED },
  },
  [getKey(Mood.STRESSED, CardId.MOON)]: {
    title: '마음의 평화를 찾는 시간',
    message: '화가 나고 예민해진 신경을 부드럽게 다독여줄 시간이 필요해요. 자극적인 것보다는 편안한 밸런스의 커피가 좋습니다.',
    coffeeRecommendation: { coffeeId: 'DECAF_BLEND', brewStyle: BrewStyle.LATTE, temperature: Temperature.HOT },
  },
  [getKey(Mood.STRESSED, CardId.STAR)]: {
    title: '기분 전환을 위한 작은 사치',
    message: '머리를 식히는 짧은 여유가 절실하네요. 평소와 다른 향긋한 커피로 기분을 리프레시 해보세요.',
    coffeeRecommendation: { coffeeId: 'ETHIOPIA_SINGLE', brewStyle: BrewStyle.DRIP, temperature: Temperature.HOT },
  },

  // EXCITED
  [getKey(Mood.EXCITED, CardId.SUN)]: {
    title: '설렘을 더 밝게 비추는 빛',
    message: '기분 좋은 에너지가 넘치는 날이네요! 이 즐거움을 배가시켜줄 화사하고 경쾌한 커피를 추천해요.',
    coffeeRecommendation: { coffeeId: 'ETHIOPIA_SINGLE', brewStyle: BrewStyle.AMERICANO, temperature: Temperature.ICED },
  },
  [getKey(Mood.EXCITED, CardId.MOON)]: {
    title: '들뜬 마음을 차분하게 음미하기',
    message: '설레는 마음은 좋지만, 잠시 차분하게 그 감정을 즐겨보는 건 어떨까요? 깊이 있는 향미가 순간을 더 특별하게 만들어줄 거예요.',
    coffeeRecommendation: { coffeeId: 'HONEYROI_BLEND', brewStyle: BrewStyle.DRIP, temperature: Temperature.HOT },
  },
  [getKey(Mood.EXCITED, CardId.STAR)]: {
    title: '꿈꾸는 대로 이루어질 하루',
    message: '당신의 긍정적인 에너지가 별처럼 빛나고 있어요. 다채로운 향미가 느껴지는 커피와 함께 창의적인 하루를 보내세요.',
    coffeeRecommendation: { coffeeId: 'ETHIOPIA_SINGLE', brewStyle: BrewStyle.POUR_OVER, temperature: Temperature.ANY },
  },

  // CALM
  [getKey(Mood.CALM, CardId.SUN)]: {
    title: '고요함 속에 스며드는 따스함',
    message: '평온한 당신의 하루에 은은한 활력을 더해줄게요. 과하지 않은 고소함이 기분 좋은 리듬을 만들어줄 거예요.',
    coffeeRecommendation: { coffeeId: 'HONEYROI_BLEND', brewStyle: BrewStyle.AMERICANO, temperature: Temperature.HOT },
  },
  [getKey(Mood.CALM, CardId.MOON)]: {
    title: '깊고 진한 사색의 시간',
    message: '지금의 차분한 분위기를 그대로 유지하고 싶군요. 묵직한 바디감의 커피를 천천히 음미하며 생각을 정리해보세요.',
    coffeeRecommendation: { coffeeId: 'DARK_KNIGHT', brewStyle: BrewStyle.DRIP, temperature: Temperature.HOT },
  },
  [getKey(Mood.CALM, CardId.STAR)]: {
    title: '잔잔한 호수에 비친 별빛',
    message: '차분함 속에 숨겨진 감성을 깨워보세요. 섬세한 향을 가진 커피가 당신의 감각을 부드럽게 자극할 거예요.',
    coffeeRecommendation: { coffeeId: 'DECAF_BLEND', brewStyle: BrewStyle.DRIP, temperature: Temperature.HOT },
  },

  // LONELY
  [getKey(Mood.LONELY, CardId.SUN)]: {
    title: '당신을 위한 따뜻한 응원',
    message: '혼자라고 느껴질 때, 따뜻한 커피 한 잔이 친구가 되어줄 수 있어요. 밝고 긍정적인 기운을 담은 커피를 드려요.',
    coffeeRecommendation: { coffeeId: 'HONEYROI_BLEND', brewStyle: BrewStyle.LATTE, temperature: Temperature.HOT },
  },
  [getKey(Mood.LONELY, CardId.MOON)]: {
    title: '스스로를 안아주는 위로',
    message: '쓸쓸한 마음에는 부드러운 포옹이 필요하죠. 우유의 고소함이 마음의 빈 공간을 따뜻하게 채워줄 거예요.',
    coffeeRecommendation: { coffeeId: 'DECAF_BLEND', brewStyle: BrewStyle.LATTE, temperature: Temperature.HOT },
  },
  [getKey(Mood.LONELY, CardId.STAR)]: {
    title: '혼자만의 낭만적인 시간',
    message: '고독을 즐길 줄 아는 당신, 이 시간을 온전히 나만을 위한 낭만으로 바꿔보세요. 향긋한 커피가 훌륭한 파트너가 될 거예요.',
    coffeeRecommendation: { coffeeId: 'ETHIOPIA_SINGLE', brewStyle: BrewStyle.DRIP, temperature: Temperature.HOT },
  },

  // HAPPY
  [getKey(Mood.HAPPY, CardId.SUN)]: {
    title: '세상을 다 가진 듯한 기분',
    message: '오늘 당신의 미소는 주변 사람들도 기분 좋게 만드네요. 이 행복한 에너지를 더 오래 간직할 수 있도록 향긋한 커피를 추천해요.',
    coffeeRecommendation: { coffeeId: 'ETHIOPIA_SINGLE', brewStyle: BrewStyle.POUR_OVER, temperature: Temperature.ICED },
  },
  [getKey(Mood.HAPPY, CardId.MOON)]: {
    title: '은은하게 퍼지는 행복의 여운',
    message: '잔잔하고 깊은 만족감이 느껴지는 하루군요. 따뜻한 라떼 한 잔과 함께 이 행복을 천천히 음미해보세요.',
    coffeeRecommendation: { coffeeId: 'HONEYROI_BLEND', brewStyle: BrewStyle.LATTE, temperature: Temperature.HOT },
  },
  [getKey(Mood.HAPPY, CardId.STAR)]: {
    title: '축제처럼 터지는 즐거움',
    message: '모든 일이 잘 풀릴 것 같은 예감이 드네요! 톡톡 튀는 즐거움을 더해줄 산뜻한 커피가 완벽한 파트너가 될 거예요.',
    coffeeRecommendation: { coffeeId: 'ETHIOPIA_SINGLE', brewStyle: BrewStyle.AMERICANO, temperature: Temperature.ICED },
  },
};