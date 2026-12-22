import type { BranchMeta, HubChapter } from '../types';
import { BIO_1 } from './bio-1';
import { BIO_2 } from './bio-2';
import { BIO_3 } from './bio-3';
import { BIO_4 } from './bio-4';
import { BIO_5 } from './bio-5';

export const BIOLOGY_CHAPTERS: HubChapter[] = [BIO_1, BIO_2, BIO_3, BIO_4, BIO_5];

export const BIOLOGY_BRANCHES: BranchMeta[] = [
  { name: 'Plant & Human Reproduction', blurb: 'Flowers, double fertilisation, human reproduction and reproductive health with labeled diagrams.' },
  { name: 'Genetics & Evolution', blurb: 'Inheritance, molecular genetics, lac operon and evolution with Punnett diagrams.' },
  { name: 'Human Welfare & Immunity', blurb: 'Microbes in human welfare, diseases, immunity, AIDS, cancer and drug abuse.' },
  { name: 'Biotechnology', blurb: 'Recombinant DNA tools, PCR, insulin, gene therapy and Bt crops.' },
  { name: 'Ecology & Environment', blurb: 'Populations, ecosystems, biodiversity, conservation and pollution.' },
];
