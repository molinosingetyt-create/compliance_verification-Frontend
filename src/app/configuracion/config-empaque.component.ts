import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CatalogAdminService } from '../services/catalog-admin.service';
import type { CatalogEntity, PackagingCatalogKey } from '../models/catalog.model';
import { httpErrorMessage } from '../core/http-error.util';

interface PackagingCatalogTexts {
  title: string;
  subtitle: string;
  /** Sustantivo en singular, en minúscula (ej. "proveedor de empaque"). */
  singular: string;
  /** Artículo indefinido para "Nuevo/Nueva". */
  nuevo: string;
  /** Artículo definido para "el/la". */
  article: string;
  /** Terminación de participios: "o" / "a" (creado/creada). */
  g: 'o' | 'a';
  empty: string;
}

const TEXTS: Record<PackagingCatalogKey, PackagingCatalogTexts> = {
  suppliers: {
    title: 'Proveedores de empaque',
    subtitle: 'Catálogo de proveedores de empaque para muestreo',
    singular: 'proveedor de empaque',
    nuevo: 'Nuevo',
    article: 'el',
    g: 'o',
    empty: 'Sin proveedores de empaque',
  },
  bag_designs: {
    title: 'Diseños de bolsa',
    subtitle: 'Catálogo de diseños de bolsa para muestreo',
    singular: 'diseño de bolsa',
    nuevo: 'Nuevo',
    article: 'el',
    g: 'o',
    empty: 'Sin diseños de bolsa',
  },
  packaging_types: {
    title: 'Tipos de empaque',
    subtitle: 'Catálogo de tipos de empaque para muestreo',
    singular: 'tipo de empaque',
    nuevo: 'Nuevo',
    article: 'el',
    g: 'o',
    empty: 'Sin tipos de empaque',
  },
};

/**
 * CRUD genérico para los catálogos de empaque (proveedor, diseño de bolsa, tipo de empaque).
 * El catálogo se elige con `data.catalog` en la ruta.
 */
@Component({
  selector: 'app-config-empaque',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './config-empaque.component.html',
  styleUrls: ['./config-crud.scss'],
})
export class ConfigEmpaqueComponent implements OnInit {
  private readonly catalog = inject(CatalogAdminService);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);

  readonly key: PackagingCatalogKey =
    (this.route.snapshot.data['catalog'] as PackagingCatalogKey) ?? 'suppliers';
  readonly t = TEXTS[this.key];

  readonly items = signal<CatalogEntity[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly message = signal<string | null>(null);
  readonly error = signal<string | null>(null);
  readonly editingId = signal<number | null>(null);
  readonly viewingItem = signal<CatalogEntity | null>(null);
  readonly showForm = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
  });

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loading.set(true);
    this.error.set(null);
    this.catalog.listPackagingCatalog(this.key).subscribe({
      next: (rows) => {
        this.items.set(rows.filter((r) => r.status !== 0).sort((a, b) => a.id - b.id));
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(httpErrorMessage(err, `No se pudo cargar: ${this.t.title.toLowerCase()}`));
        this.loading.set(false);
      },
    });
  }

  startCreate(): void {
    this.editingId.set(null);
    this.viewingItem.set(null);
    this.showForm.set(true);
    this.form.reset({ name: '' });
  }

  startEdit(p: CatalogEntity): void {
    this.editingId.set(p.id);
    this.viewingItem.set(null);
    this.showForm.set(true);
    this.form.patchValue({ name: p.name });
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
  }

  viewItem(p: CatalogEntity): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.catalog.getPackagingCatalogItem(this.key, p.id).subscribe({
      next: (detail) => this.viewingItem.set(detail),
      error: (err) =>
        this.error.set(httpErrorMessage(err, `No se pudo cargar ${this.t.article} ${this.t.singular}`)),
    });
  }

  closeView(): void {
    this.viewingItem.set(null);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = this.form.getRawValue().name.trim();
    if (!name) {
      this.form.controls.name.setErrors({ required: true });
      return;
    }
    this.saving.set(true);
    this.message.set(null);
    this.error.set(null);
    const id = this.editingId();
    const req =
      id == null
        ? this.catalog.createPackagingCatalogItem(this.key, { name })
        : this.catalog.updatePackagingCatalogItem(this.key, id, { name });
    const label = this.capitalize(this.t.singular);
    req.subscribe({
      next: () => {
        this.saving.set(false);
        this.message.set(
          id == null ? `${label} cread${this.t.g}.` : `${label} actualizad${this.t.g}.`
        );
        this.cancelForm();
        this.reload();
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(httpErrorMessage(err, `No se pudo guardar ${this.t.article} ${this.t.singular}`));
      },
    });
  }

  deleteItem(p: CatalogEntity): void {
    if (!confirm(`¿Eliminar ${this.t.article} ${this.t.singular} "${p.name}"?`)) {
      return;
    }
    this.message.set(null);
    this.error.set(null);
    this.catalog.deletePackagingCatalogItem(this.key, p.id).subscribe({
      next: () => {
        this.message.set(`${this.capitalize(this.t.singular)} eliminad${this.t.g}.`);
        if (this.viewingItem()?.id === p.id) {
          this.closeView();
        }
        this.reload();
      },
      error: (err) =>
        this.error.set(httpErrorMessage(err, `No se pudo eliminar ${this.t.article} ${this.t.singular}`)),
    });
  }

  private capitalize(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
}
