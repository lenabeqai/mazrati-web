import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { FormsModule } from '@angular/forms';
import { PageTitleService } from '../../shared/page-title.service';
import { DashboardService } from '../dashboard.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {

 stats: any[] = [];
  treeStatus: any[] = [];


  constructor(
    private auth: AuthService,
    private dashboardService: DashboardService,
    private pagetitle: PageTitleService,
    private translate: TranslateService
  ) {}

  ngOnInit() {

    if (!localStorage.getItem('token')) return;
    

    if (this.auth.isAdmin()) {
      this.loadAdminDashboard();
    } else if (this.auth.isOwner()) {
     this.loadOwnerDashboard();
    }

      // set title immediately
    this.setPageTitle();

    // update title when language changes
    this.translate.onLangChange.subscribe(() => {
      this.setPageTitle();
    });

  }

    setPageTitle() {
    this.translate.get('nav.dashboard').subscribe(title => {
      this.pagetitle.setTitle(title);
    });
  }

  /*loadAdminDashboard() {
    this.dashboardService.getAdminDashboard().subscribe(data => {
      this.stats = [
        { title: 'Total Farms',   value: data.totalFarms,   icon: 'bi-tree'          },
        { title: 'Total Users',   value: data.totalUsers,   icon: 'bi-people'        },
        { title: 'Total Trees',   value: data.totalTrees,   icon: 'bi-flower1'       },
        { title: 'Active Tasks',  value: data.activeTasks,  icon: 'bi-check2-square' },
      ];
      this.treeStatus = data.treeStatus;
    });
  }

  loadOwnerDashboard() {
    this.dashboardService.getOwnerDashboard().subscribe(data => {
      this.stats = [
        { title: 'My Farms',      value: data.totalFarms,   icon: 'bi-tree'          },
        { title: 'My Workers',    value: data.totalWorkers, icon: 'bi-people'        },
        { title: 'My Trees',      value: data.totalTrees,   icon: 'bi-flower1'       },
        { title: 'Active Tasks',  value: data.activeTasks,  icon: 'bi-check2-square' },
      ];
      this.treeStatus = data.treeStatus;
    });
  }*/

    loadAdminDashboard() {
  this.dashboardService.getAdminDashboard().subscribe({
    next: (data) => {
      console.log("ddd", data)
      this.stats = [
        { title: 'Total Farms',  value: data.totalFarms,  icon: 'bi-tree'          },
        { title: 'Total Users',  value: data.totalUsers,  icon: 'bi-people'        },
        { title: 'Total Trees',  value: data.totalTrees,  icon: 'bi-flower1'       },
        { title: 'Active Tasks', value: data.activeTasks, icon: 'bi-check2-square' },
      ];
      this.treeStatus = data.treeStatus;
    },
    error: (err) => {
      console.log('Dashboard error:', err.status, err.message);
      // don't redirect — just show empty stats
    }
  });
}

loadOwnerDashboard() {
  this.dashboardService.getOwnerDashboard().subscribe({
    next: (data) => {
      
      this.stats = [
        { title: 'My Farms',    value: data.totalFarms,   icon: 'bi-tree'          },
        { title: 'My Workers',  value: data.totalWorkers, icon: 'bi-people'        },
        { title: 'My Trees',    value: data.totalTrees,   icon: 'bi-flower1'       },
        { title: 'Active Tasks',value: data.activeTasks,  icon: 'bi-check2-square' },
      ];
      this.treeStatus = data.treeStatus;
    },
    error: (err) => {
      console.log('Dashboard error:', err.status, err.message);
    }
  });
}

}
