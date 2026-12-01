export interface ComplianceVerificationItemPayload {
  sample_weight_agm: string;
  average_weight: string;
}

export type MarketDestination = 'nacional' | 'exportacion';

export interface ComplianceVerificationCreatePayload {
  sampled: string;
  market_destination: MarketDestination;
  product_id: number | null;
  brand_id: number | null;
  grammage_id: number | null;
  analyzed: string;
  machine_id: number | null;
  lot_expires: string;
  /** Fecha de fabricación (YYYY-MM-DD). */
  manufacture_date: string;
  packaging_supplier_id: number | null;
  bag_design_id: number | null;
  packaging_type_id: number | null;
  /** Pesos de empaques (sin contenido). */
  package_weights?: Array<string | number>;
  package_average?: string;
  items: ComplianceVerificationItemPayload[];
}

/** Fila devuelta por GET /compliance_verifications/list-all */
export interface ComplianceVerificationRow {
  id: number;
  created_at: string;
  sampled: string;
  market_destination?: MarketDestination | string | null;
  product_id?: number | null;
  machine_id?: number | null;
  brand_id?: number | null;
  grammage_id?: number | null;
  packaging_area_id?: number | null;
  packaging_area_name?: string | null;
  product_name: string | null;
  machine_name: string | null;
  grammage_name: string | null;
  brand_name: string | null;
  packaging_supplier_id?: number | null;
  bag_design_id?: number | null;
  packaging_type_id?: number | null;
  packaging_supplier_name?: string | null;
  bag_design_name?: string | null;
  packaging_type_name?: string | null;
  tolerance: number;
  avg_net_weight: number;
  avg_gross_weight: number;
  t1_errors_count: number;
  t2_errors_count: number;
  standard_deviation: number;
  under_nominal_count: number;
  percentage_under_nominal: number;
  lot_expires?: string | null;
  manufacture_date?: string | null;
  reviewed?: boolean;
  reviewed_at?: string | null;
  reviewed_by_name?: string | null;
  status: number;
}

/** GET /compliance_verifications/list-page */
export interface ComplianceVerificationPage {
  items: ComplianceVerificationRow[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
}

export interface ComplianceVerificationListFilters {
  dateFrom?: string | null;
  dateTo?: string | null;
  productId?: number | null;
  brandId?: number | null;
  grammageId?: number | null;
  status?: number | null;
  lot?: string | null;
  sampled?: string | null;
}

export interface ComplianceDetailProduct {
  name?: string;
}

export interface ComplianceDetailNested {
  name?: string;
  alias?: string;
}

export interface ItemComplianceVerificationRow {
  id?: number;
  sample_weight_agm: string;
  average_weight: string;
  actual_quantity: string;
  status: number;
}

export interface ComplianceVerificationDetail {
  id: number;
  created_at?: string;
  sampled?: string;
  market_destination?: MarketDestination | string | null;
  lot_expires?: string;
  manufacture_date?: string | null;
  status?: number;
  product?: ComplianceDetailProduct;
  brand?: ComplianceDetailNested;
  grammage?: ComplianceDetailNested;
  machine?: ComplianceDetailNested;
  packaging_supplier?: ComplianceDetailNested | null;
  bag_design?: ComplianceDetailNested | null;
  packaging_type?: ComplianceDetailNested | null;
  item_compliance_verifications: ItemComplianceVerificationRow[];
}

export interface UpdateItemPayload {
  sample_weight_agm?: number;
  actual_quantity?: number;
}

export interface UpdateItemMetrics {
  verification_status: number;
  errors_found: { T1: number; T2: number };
  allowed_t1: number;
  avg_net_weight: number;
}

export interface UpdateItemResponse {
  detail: string;
  metrics: UpdateItemMetrics;
  item?: ItemComplianceVerificationRow;
}

/** PUT /compliance_verifications/list/{id}: datos de la muestra editables. */
export interface UpdateVerificationDataPayload {
  market_destination: MarketDestination;
  product_id: number;
  brand_id: number;
  grammage_id: number;
  machine_id: number;
  lot_expires: string;
  /** YYYY-MM-DD */
  manufacture_date: string;
}

export interface UpdateVerificationDataResponse {
  detail: string;
  metrics: UpdateItemMetrics;
}

export interface ReviewVerificationResponse {
  detail: string;
  reviewed: boolean;
  reviewed_at: string | null;
  reviewed_by_name: string | null;
}

export interface UpdatePackageWeightsResponse {
  detail: string;
  package_weights: number[];
  average_weight: number;
  metrics: UpdateItemMetrics;
}

export interface ComplianceVerificationPackageWeights {
  package_weights: number[];
  average_weight: number;
}

export interface CreateComplianceVerificationResponse {
  detail: string;
  result: number;
  errors_found: Record<string, number>;
  allowed_t1: number;
  data: unknown;
}

export type ItemComplianceStatusClass = 'T1' | 'T2';
