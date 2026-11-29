import heroSuiteImg from '../assets/images/hero_sanctuary_suite_1795925696955.jpg';
import aromatherapyOilsImg from '../assets/images/ritual_aromatherapy_oils_1795925698664.jpg';
import hotStoneImg from '../assets/images/ritual_hot_stone_therapy_1795925699141.jpg';
import bodyMassageImg from '../assets/images/ritual_body_massage_1795925700205.jpg';
import facialBotanicalsImg from '../assets/images/ritual_facial_botanicals_1795925701286.jpg';
import loungeTeaImg from '../assets/images/sanctuary_lounge_tea_1795925700898.jpg';
import type { MediaKey } from './business';

export const MEDIA_ASSETS: Record<MediaKey, { src: string; alt: string }> = {
  heroSuite: {
    src: heroSuiteImg,
    alt: 'Private candlelit therapy suite with warm alabaster walls and natural linens',
  },
  aromatherapyOils: {
    src: aromatherapyOilsImg,
    alt: 'Amber glass essential oil apothecary bottles with eucalyptus and warm cotton towels',
  },
  hotStone: {
    src: hotStoneImg,
    alt: 'Smooth heated dark basalt massage stones arranged beside crisp ivory linen and candlelight',
  },
  bodyMassage: {
    src: bodyMassageImg,
    alt: 'Freshly prepared private AC massage suite with sanitized cream cotton linens and warm lighting',
  },
  facialBotanicals: {
    src: facialBotanicalsImg,
    alt: 'Botanical clay bowl, herbal petals, warm steamed cotton compress, and stone facial roller',
  },
  loungeTea: {
    src: loungeTeaImg,
    alt: 'Calm spa relaxation lounge corner with travertine table and warm herbal tea',
  },
};

export const HERO_AMBIENT_VIDEO_URL =
  'https://videos.pexels.com/video-files/6629720/6629720-uhd_2732_1440_25fps.mp4';
