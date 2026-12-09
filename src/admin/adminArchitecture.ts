import type { AdminAuthPort, AdminModuleId } from './types';

export interface AdminModuleBlueprint {
  readonly id: AdminModuleId;
  readonly requiresServerAuth: boolean;
  readonly endpointNamespace: string;
}

export const ADMIN_ARCHITECTURE_REGISTRY: readonly AdminModuleBlueprint[] = [
  {
    id: 'auth',
    requiresServerAuth: true,
    endpointNamespace: '/api/admin/auth',
  },
  {
    id: 'software',
    requiresServerAuth: true,
    endpointNamespace: '/api/admin/software',
  },
  {
    id: 'expertises',
    requiresServerAuth: true,
    endpointNamespace: '/api/admin/expertises',
  },
  {
    id: 'realisations',
    requiresServerAuth: true,
    endpointNamespace: '/api/admin/realisations',
  },
  {
    id: 'news',
    requiresServerAuth: true,
    endpointNamespace: '/api/admin/news',
  },
  {
    id: 'contacts',
    requiresServerAuth: true,
    endpointNamespace: '/api/admin/contacts',
  },
  {
    id: 'i18n',
    requiresServerAuth: true,
    endpointNamespace: '/api/admin/i18n',
  },
  {
    id: 'media',
    requiresServerAuth: true,
    endpointNamespace: '/api/admin/media',
  },
];

/**
 * Implémentation neutre tant que le fournisseur d'identité serveur
 * n'est pas provisionné. Refuse explicitement toute session simulée.
 */
export const unconfiguredAdminAuth: AdminAuthPort = {
  async getSession() {
    return null;
  },
  async signOut() {
    return;
  },
};
