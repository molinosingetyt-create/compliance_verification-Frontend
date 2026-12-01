import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import type {
  ComplianceVerificationCreatePayload,
  ComplianceVerificationDetail,
  ComplianceVerificationRow,
  ComplianceVerificationPackageWeights,
  CreateComplianceVerificationResponse,
  UpdateItemPayload,
  UpdateItemResponse,
  UpdatePackageWeightsResponse,
  UpdateVerificationDataPayload,
  UpdateVerificationDataResponse,
  ReviewVerificationResponse,
  ComplianceVerificationPage,
  ComplianceVerificationListFilters,
} from '../models/compliance.model';

@Injectable({ providedIn: 'root' })
export class ComplianceVerificationService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/v1/compliance_verifications`;

  createComplianceVerification(
    data: ComplianceVerificationCreatePayload
  ): Observable<CreateComplianceVerificationResponse> {
    return this.http.post<CreateComplianceVerificationResponse>(`${this.apiUrl}/create`, data);
  }

  /** Listado paginado con filtros resueltos en el API. */
  getComplianceVerificationsPage(
    page: number,
    pageSize: number,
    filters: ComplianceVerificationListFilters = {}
  ): Observable<ComplianceVerificationPage> {
    let params = new HttpParams().set('page', page).set('page_size', pageSize);
    const add = (key: string, value: string | number | null | undefined) => {
      if (value !== null && value !== undefined && String(value).trim() !== '') {
        params = params.set(key, String(value).trim());
      }
    };
    add('date_from', filters.dateFrom);
    add('date_to', filters.dateTo);
    add('product_id', filters.productId);
    add('brand_id', filters.brandId);
    add('grammage_id', filters.grammageId);
    add('status', filters.status);
    add('lot', filters.lot);
    add('sampled', filters.sampled);
    return this.http.get<ComplianceVerificationPage>(`${this.apiUrl}/list-page`, { params });
  }

  getComplianceVerifications(
    dateFrom?: string | null,
    dateTo?: string | null
  ): Observable<ComplianceVerificationRow[]> {
    let params = new HttpParams();
    if (dateFrom) {
      params = params.set('date_from', dateFrom);
    }
    if (dateTo) {
      params = params.set('date_to', dateTo);
    }
    return this.http.get<ComplianceVerificationRow[]>(`${this.apiUrl}/list-all`, { params });
  }

  exportComplianceVerificationsExcel(
    dateFrom?: string | null,
    dateTo?: string | null
  ): Observable<Blob> {
    let params = new HttpParams();
    if (dateFrom) {
      params = params.set('date_from', dateFrom);
    }
    if (dateTo) {
      params = params.set('date_to', dateTo);
    }
    return this.http.get(`${this.apiUrl}/export-excel`, { params, responseType: 'blob' });
  }

  deleteComplianceVerification(id: number): Observable<{ detail: string }> {
    return this.http.delete<{ detail: string }>(`${this.apiUrl}/list/${id}`);
  }

  getComplianceVerificationDetail(id: number): Observable<ComplianceVerificationDetail> {
    return this.http.get<ComplianceVerificationDetail>(`${this.apiUrl}/list/${id}`);
  }

  getComplianceVerificationPackageWeights(
    id: number
  ): Observable<ComplianceVerificationPackageWeights> {
    return this.http.get<ComplianceVerificationPackageWeights>(
      `${this.apiUrl}/list/${id}/package-weights`
    );
  }

  updateItem(itemId: number, body: UpdateItemPayload): Observable<UpdateItemResponse> {
    return this.http.put<UpdateItemResponse>(`${this.apiUrl}/items/${itemId}`, body);
  }

  updateVerificationData(
    id: number,
    body: UpdateVerificationDataPayload
  ): Observable<UpdateVerificationDataResponse> {
    return this.http.put<UpdateVerificationDataResponse>(`${this.apiUrl}/list/${id}`, body);
  }

  setReviewed(id: number, reviewed: boolean): Observable<ReviewVerificationResponse> {
    return this.http.put<ReviewVerificationResponse>(`${this.apiUrl}/list/${id}/review`, { reviewed });
  }

  updatePackageWeights(
    id: number,
    packageWeights: number[]
  ): Observable<UpdatePackageWeightsResponse> {
    return this.http.put<UpdatePackageWeightsResponse>(`${this.apiUrl}/list/${id}/package-weights`, {
      package_weights: packageWeights,
    });
  }
}
