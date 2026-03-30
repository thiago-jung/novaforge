export interface CardSpec {
  label: string;
  value: string;
  unit: string;
}

export interface CardData {
  name: string;
  title: string;
  department: string;
  email: string;
  phone: string;
  website: string;
  tagline: string;
  qrUrl: string;
  specs: CardSpec[];
}

export interface CardLabels {
  download: string;
  share: string;
  print: string;
  flip: string;
  flipBack: string;
  scan: string;
  contact: string;
  copied: string;
}
