export interface PartnerItem {
  id: number;
  name: string;
  image: string;
  link: string;
  active?: boolean;
  darkBg?: boolean;
  invertColors?: boolean;
}

/**
 * Lista oficial de parceiros da Coop63.
 *
 * Ao inserir parceiros ativos neste array, o carrossel de "Parceiros" na Home
 * (logo após Contato) e o item "Parceiros" no menu são habilitados automaticamente.
 */
export const partnersData: PartnerItem[] = [
  {
    id: 1,
    name: 'Sistema OCB',
    image: '/assets/aistudio/sistema-ocb_casas_60ed6f4a.svg',
    link: 'https://somoscooperativismo.coop.br/institucional/ocb',
    active: true,
  },
  {
    id: 2,
    name: 'SomosCoop',
    image: '/assets/aistudio/somoscoop_135e0f27.webp',
    link: 'https://somos.coop.br',
    active: true,
  },
  {
    id: 3,
    name: 'Grupo Fragata Lavajato',
    image: '/assets/aistudio/fragata_dcd30cb2.png',
    link: 'https://www.instagram.com/fragatalavajato',
    active: true,
  },
  {
    id: 4,
    name: 'Sicoob',
    image: '/assets/aistudio/sicoob_ed8ce3dd.webp',
    link: 'https://www.sicoob.com.br',
    active: true,
  },
  {
    id: 5,
    name: 'Rádio Paz FM 89,9',
    image: '/assets/aistudio/Gemini_Generated_Image_89ceeb4d871f962d_16769a9d.png',
    link: 'https://radiopazpalmas.com.br',
    active: true,
  },
  {
    id: 6,
    name: 'COOPERGECET',
    image: '/assets/aistudio/Logo_Coopergecet_3.jpg_916c9934.jpeg',
    link: 'https://jalapaojunto.com.br/',
    active: true,
  },
  {
    id: 7,
    name: 'BEM Corretora - Thayná Andrade',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_17.36.57_e2efffbc.jpeg',
    link: 'https://www.instagram.com/thaynaseguros',
    active: true,
    invertColors: true,
  },
];

export const activePartners: PartnerItem[] = partnersData.filter(
  (partner) => partner.active !== false
);

export const hasPartners: boolean = activePartners.length > 0;
