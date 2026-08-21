export interface EngineerInfo {
  name: string;
  title: string;
  role: string;
  phone: string;
  experience: string;
  specialization: string[];
  bio: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  cardTitle: string;
  tagline: string;
  description: string;
  iconName: string;
  deliverables: string[];
  standards: string;
  turnaroundTime: string;
}

export interface DrawingItem {
  id: number;
  slug: string;
  sheetNo: string;
  title: string;
  marathiHindiTitle?: string;
  category: 'Architectural' | 'Structural' | 'MEP & Services' | 'Execution Details' | 'Site & Spatial';
  scale: string;
  purpose: string;
  description: string;
  isCodeRef: string;
  deliverables: string[];
  keyParameters: { label: string; value: string }[];
  checklist: string[];
  svgType: 
    | 'setting-out'
    | 'floor-plans'
    | 'site-plan'
    | 'views-3d'
    | 'working-drawings'
    | 'elevation-drawings'
    | 'section-drawings'
    | 'electrical-layout'
    | 'plumbing-layout'
    | 'opening-schedule'
    | 'roof-plan'
    | 'flooring-plan'
    | 'furniture-layout'
    | 'typical-details'
    | 'toilet-details';
}

export interface QuoteRequest {
  clientName: string;
  phone: string;
  plotLocation: string;
  plotSize: string;
  builtUpAreaSqFt: number;
  projectType: 'Residential Bungalow' | 'G+1 / G+2 Residence' | 'Commercial Complex' | 'Renovation / Remodeling' | 'Industrial Shed';
  selectedDrawings: number[];
  includeCivilExecution: boolean;
  notes: string;
}
