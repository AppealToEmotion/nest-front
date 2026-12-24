import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.dashboard.title'),
    },
    name: 'Dashboard',
    path: '/dashboard',
    children: [
      {
        name: 'Analytics',
        path: 'analytics',
        component: () => import('#/views/dashboard/analytics/index.vue'),
        meta: {
          affixTab: true,
          icon: 'lucide:area-chart',
          title: $t('page.dashboard.analytics'),
        },
      },
      {
        name: 'Workspace',
        path: 'workspace',
        component: () => import('#/views/dashboard/workspace/index.vue'),
        meta: {
          icon: 'carbon:workspace',
          title: $t('page.dashboard.workspace'),
        },
      },
      {
        name: 'UserManage',
        path: 'user-manage',
        component: () => import('#/views/dashboard/user-manage/index.vue'),
        meta: {
          icon: 'carbon:user',
          title: $t('page.dashboard.usermanage'),
        },
      },
      {
        name: 'ContactManage',
        path: 'contact-manage',
        component: () => import('#/views/dashboard/contact-manage/index.vue'),
        meta: {
          icon: 'carbon:user',
          title: $t('page.dashboard.contactmanage'),
        },
      },
    ],
  },
];

export default routes;
