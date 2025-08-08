export interface Product {
  id?: number;
  nom: string;
  description: string;
  prixUnitaire: number;
}

export interface ProductResponse {
  content: Product[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}