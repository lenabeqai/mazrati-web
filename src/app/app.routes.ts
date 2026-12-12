import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './dashboard/dashboard/dashboard.component';
import { TasksListComponent } from './tasks/tasks-list/tasks-list.component';
import { authGuard } from './guards/auth.guard';
import { UsersListComponent } from './users/users-list/users-list.component';
import { FarmsListComponent } from './farms/farms-list/farms-list.component';
import { TreesListComponent } from './trees/trees-list/trees-list.component';
import { CreateTaskComponent } from './tasks/create-task/create-task.component';
import { NotificationsListComponent } from './notifications/notifications-list/notifications-list.component';
import { FarmUsersComponent } from './farms/farm-users/farm-users.component';
import { AdminDashboardComponent } from './dashboard/admin-dashboard/admin-dashboard.component';
import { TreeHistoryComponent } from './trees/tree-history/tree-history.component';
import { roleGuard } from './guards/role-guard';


const ADMIN = ['ADMIN'];
const ADMIN_OWNER = ['ADMIN', 'OWNER'];
const MANAGERS = ['ADMIN', 'OWNER', 'ENGINEER'];

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'dashboard', component: AdminDashboardComponent, canActivate: [roleGuard], data: { roles: ADMIN_OWNER } },
  { path: 'users', component: UsersListComponent, canActivate: [roleGuard], data: { roles: ADMIN } },
  { path: 'farm-users', component: FarmUsersComponent, canActivate: [roleGuard], data: { roles: ADMIN_OWNER } },

  // Any logged-in user
  { path: 'tasks', component: TasksListComponent, canActivate: [roleGuard] },
  { path: 'notifications', component: NotificationsListComponent, canActivate: [roleGuard] },

  {
    path: 'farms',
    canActivate: [roleGuard],
    children: [
      {
        path: '',
        canActivate: [roleGuard],
        data: { roles: MANAGERS },
        loadComponent: () => import('./farms/farms-list/farms-list.component').then(m => m.FarmsListComponent),
      },
      {
        path: ':id/trees',
        loadComponent: () => import('./trees/trees-list/trees-list.component').then(m => m.TreesListComponent),
      },
      {
        path: ':id/tasks',
        loadComponent: () => import('./tasks/tasks-list/tasks-list.component').then(m => m.TasksListComponent),
      },
      {
        path: ':id/tasks/addtask',
        canActivate: [roleGuard],
        data: { roles: MANAGERS },
        loadComponent: () => import('./tasks/create-task/create-task.component').then(m => m.CreateTaskComponent),
      },
      {
        path: ':id/tasks/:task_id/taskdetails',
        loadComponent: () => import('./tasks/task-details/task-details.component').then(m => m.TaskDetailsComponent),
      },
    ],
  },

  { path: 'trees/:id/history', component: TreeHistoryComponent, canActivate: [roleGuard], data: { roles: MANAGERS } },

  { path: '**', redirectTo: 'login' },
];