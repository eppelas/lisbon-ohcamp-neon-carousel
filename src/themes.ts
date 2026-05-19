export type ParticlePalette = {
  primary: string;
  secondary: string;
  tertiary: string;
  soft: string;
};

export type CarouselTheme = {
  id: 'atlantic' | 'sunset' | 'garden' | 'night';
  name: string;
  shortName: string;
  concept: string;
  swatch: string;
  primary: string;
  secondary: string;
  tertiary: string;
  ink: string;
  shell: string;
  panel: string;
  card: string;
  cardGradient: string;
  titleGradient: string;
  haloA: string;
  haloB: string;
  haloC: string;
  borderGlow: string;
  buttonGlow: string;
  particlePalette: ParticlePalette;
};

export const THEMES: CarouselTheme[] = [
  {
    id: 'atlantic',
    name: 'Atlantic Cyan',
    shortName: 'Океан',
    concept: 'соленый воздух, стекло, утренний свет',
    swatch: '#35e7ff',
    primary: '#35e7ff',
    secondary: '#27f6b8',
    tertiary: '#ffcf66',
    ink: '#effcff',
    shell: '#03131d',
    panel: 'rgba(3, 19, 29, 0.88)',
    card: 'rgba(3, 20, 30, 0.9)',
    cardGradient: 'linear-gradient(160deg, #061924 0%, #09293a 45%, #06151c 100%)',
    titleGradient: 'linear-gradient(90deg, #35e7ff 0%, #27f6b8 55%, #ffcf66 100%)',
    haloA: 'rgba(53, 231, 255, 0.28)',
    haloB: 'rgba(39, 246, 184, 0.16)',
    haloC: 'rgba(255, 207, 102, 0.24)',
    borderGlow: '0 0 46px rgba(53, 231, 255, 0.32), inset 0 0 42px rgba(39, 246, 184, 0.08)',
    buttonGlow: '0 0 24px rgba(39, 246, 184, 0.3)',
    particlePalette: {
      primary: '53, 231, 255',
      secondary: '39, 246, 184',
      tertiary: '255, 207, 102',
      soft: '239, 252, 255'
    }
  },
  {
    id: 'sunset',
    name: 'Lisbon Sunset',
    shortName: 'Закат',
    concept: 'терракота, розовое небо, теплые фасады',
    swatch: '#ff6f61',
    primary: '#ff6f61',
    secondary: '#ffd166',
    tertiary: '#ff9bd2',
    ink: '#fff7ec',
    shell: '#1d0907',
    panel: 'rgba(29, 9, 7, 0.9)',
    card: 'rgba(37, 11, 8, 0.9)',
    cardGradient: 'linear-gradient(155deg, #2a0d09 0%, #5b2016 48%, #160807 100%)',
    titleGradient: 'linear-gradient(90deg, #ffd166 0%, #ff6f61 48%, #ff9bd2 100%)',
    haloA: 'rgba(255, 111, 97, 0.3)',
    haloB: 'rgba(255, 209, 102, 0.2)',
    haloC: 'rgba(255, 155, 210, 0.2)',
    borderGlow: '0 0 48px rgba(255, 111, 97, 0.34), inset 0 0 38px rgba(255, 209, 102, 0.08)',
    buttonGlow: '0 0 24px rgba(255, 209, 102, 0.28)',
    particlePalette: {
      primary: '255, 111, 97',
      secondary: '255, 209, 102',
      tertiary: '255, 155, 210',
      soft: '255, 247, 236'
    }
  },
  {
    id: 'garden',
    name: 'Botanical Lime',
    shortName: 'Сад',
    concept: 'дворики, лайм, дневной фокус',
    swatch: '#96ff67',
    primary: '#96ff67',
    secondary: '#35e7ff',
    tertiary: '#f4ff8f',
    ink: '#f6fff2',
    shell: '#06190e',
    panel: 'rgba(6, 25, 14, 0.9)',
    card: 'rgba(7, 28, 15, 0.9)',
    cardGradient: 'linear-gradient(150deg, #071b0f 0%, #123520 46%, #05140c 100%)',
    titleGradient: 'linear-gradient(90deg, #f4ff8f 0%, #96ff67 50%, #35e7ff 100%)',
    haloA: 'rgba(150, 255, 103, 0.25)',
    haloB: 'rgba(53, 231, 255, 0.16)',
    haloC: 'rgba(244, 255, 143, 0.18)',
    borderGlow: '0 0 44px rgba(150, 255, 103, 0.28), inset 0 0 34px rgba(53, 231, 255, 0.06)',
    buttonGlow: '0 0 24px rgba(150, 255, 103, 0.28)',
    particlePalette: {
      primary: '150, 255, 103',
      secondary: '53, 231, 255',
      tertiary: '244, 255, 143',
      soft: '246, 255, 242'
    }
  },
  {
    id: 'night',
    name: 'Neon Night',
    shortName: 'Ночь',
    concept: 'сцена, неон, поздние демо',
    swatch: '#9d7cff',
    primary: '#9d7cff',
    secondary: '#ff4fd8',
    tertiary: '#38f5ff',
    ink: '#f8f2ff',
    shell: '#080512',
    panel: 'rgba(8, 5, 18, 0.9)',
    card: 'rgba(12, 7, 28, 0.92)',
    cardGradient: 'linear-gradient(155deg, #10081f 0%, #241052 50%, #070410 100%)',
    titleGradient: 'linear-gradient(90deg, #38f5ff 0%, #9d7cff 48%, #ff4fd8 100%)',
    haloA: 'rgba(157, 124, 255, 0.3)',
    haloB: 'rgba(255, 79, 216, 0.18)',
    haloC: 'rgba(56, 245, 255, 0.2)',
    borderGlow: '0 0 50px rgba(157, 124, 255, 0.34), inset 0 0 42px rgba(255, 79, 216, 0.08)',
    buttonGlow: '0 0 24px rgba(255, 79, 216, 0.3)',
    particlePalette: {
      primary: '157, 124, 255',
      secondary: '255, 79, 216',
      tertiary: '56, 245, 255',
      soft: '248, 242, 255'
    }
  }
];
