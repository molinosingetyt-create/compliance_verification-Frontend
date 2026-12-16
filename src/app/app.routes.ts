import { Routes } from '@angular/router';
import { ComplianceVerificationComponent } from './compliance-verification/compliance-verification.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { ConfiguracionShellComponent } from './configuracion/configuracion-shell.component';
import { ConfigUsuariosComponent } from './configuracion/config-usuarios.component';
import { ConfigPerfilesComponent } from './configuracion/config-perfiles.component';
import { ConfigPermisosComponent } from './configuracion/config-permisos.component';
import { ConfigProductosComponent } from './configuracion/config-productos.component';
import { ConfigMarcasComponent } from './configuracion/config-marcas.component';
import { ConfigGramajesComponent } from './configuracion/config-gramajes.component';
import { ConfigAreasComponent } from './configuracion/config-areas.component';
import { ConfigUnidadesHoraComponent } from './configuracion/config-unidades-hora.component';
import { ConfigLotesComponent } from './configuracion/config-lotes.component';
import { ConfigEmpaqueComponent } from './configuracion/config-empaque.component';
import { authGuard } from './core/auth.guard';
import { anyPermissionGuard, configHomeGuard, permissionGuard } from './core/permission.guard';
import { CONFIG_PERMISSIONS } from './core/auth.service';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: 'Ingreso' },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        component: DashboardComponent,
        title: 'Dashboard',
        canActivate: [permissionGuard('sampling:view', '/configuracion/productos')],
      },
      {
        path: 'compliance',
        component: ComplianceVerificationComponent,
        title: 'Verificaciones',
        canActivate: [permissionGuard('sampling:view', '/configuracion/productos')],
      },
      {
        path: 'configuracion',
        component: ConfiguracionShellComponent,
        canActivate: [anyPermissionGuard(...CONFIG_PERMISSIONS)],
        children: [
          { path: '', pathMatch: 'full', canActivate: [configHomeGuard], children: [] },
          {
            path: 'usuarios',
            component: ConfigUsuariosComponent,
            title: 'Usuarios · Configuración',
            canActivate: [permissionGuard('users:manage', '/configuracion/productos')],
          },
          {
            path: 'perfiles',
            component: ConfigPerfilesComponent,
            title: 'Perfiles · Configuración',
            canActivate: [permissionGuard('users:manage', '/configuracion/productos')],
          },
          {
            path: 'permisos',
            component: ConfigPermisosComponent,
            title: 'Permisos · Configuración',
            canActivate: [permissionGuard('users:manage', '/configuracion/productos')],
          },
          {
            path: 'productos',
            component: ConfigProductosComponent,
            title: 'Productos · Configuración',
            canActivate: [permissionGuard('catalog:manage', '/compliance')],
          },
          {
            path: 'marcas',
            component: ConfigMarcasComponent,
            title: 'Marcas · Configuración',
            canActivate: [permissionGuard('catalog:manage', '/compliance')],
          },
          {
            path: 'gramajes',
            component: ConfigGramajesComponent,
            title: 'Gramajes · Configuración',
            canActivate: [permissionGuard('catalog:manage', '/compliance')],
          },
          {
            path: 'areas',
            component: ConfigAreasComponent,
            title: 'Áreas · Configuración',
            canActivate: [permissionGuard('catalog:manage', '/compliance')],
          },
          {
            path: 'unidades-hora',
            component: ConfigUnidadesHoraComponent,
            title: 'Unidades/hora · Configuración',
            canActivate: [permissionGuard('catalog:manage', '/compliance')],
          },
          {
            path: 'tamanos-lote',
            component: ConfigLotesComponent,
            title: 'Tamaños de lote · Configuración',
            canActivate: [permissionGuard('catalog:manage', '/compliance')],
          },
          {
            path: 'proveedores-empaque',
            component: ConfigEmpaqueComponent,
            title: 'Proveedores de empaque · Configuración',
            data: { catalog: 'suppliers' },
            canActivate: [permissionGuard('packaging:manage-suppliers', '/compliance')],
          },
          {
            path: 'disenos-bolsa',
            component: ConfigEmpaqueComponent,
            title: 'Diseños de bolsa · Configuración',
            data: { catalog: 'bag_designs' },
            canActivate: [permissionGuard('packaging:manage-bag-designs', '/compliance')],
          },
          {
            path: 'tipos-empaque',
            component: ConfigEmpaqueComponent,
            title: 'Tipos de empaque · Configuración',
            data: { catalog: 'packaging_types' },
            canActivate: [permissionGuard('packaging:manage-types', '/compliance')],
          },
        ],
      },
      { path: 'admin', redirectTo: 'configuracion/usuarios', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
