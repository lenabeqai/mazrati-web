import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { TranslateService } from '@ngx-translate/core';
import { TreeService } from '../tree.service';
import { PageTitleService } from '../../shared/page-title.service';
import { LangService } from '../../services/lang.service';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-tree-history',
  standalone: true,
  imports: [CommonModule, TranslateModule, FormsModule],
  templateUrl: './tree-history.component.html',
  styleUrl: './tree-history.component.css'
})
export class TreeHistoryComponent implements OnInit {
  tree: any = null;
  history: any[] = [];


  isLoading = false;

  dateFrom = '';
dateTo = '';
statusFilter = '';

  constructor(
    private route: ActivatedRoute,
    private treeService: TreeService,
    private pageTitle: PageTitleService,
    private translate: TranslateService,
    public lang:LangService
  ) {}

  ngOnInit() {
    const treeId = this.route.snapshot.params['id'];
    this.loadHistory(treeId);

    this.translate.get('titles.history').subscribe(t => {
      this.pageTitle.setTitle(t);
    });
  }

  loadHistory(treeId: number) {
    this.isLoading = true;
    this.treeService.getTreeHistory(treeId).subscribe({
      next: (data) => {
        console.log("data: ", data)
        this.tree = data.tree;
        
       if(this.tree.image_url){
    this.tree.image_url = environment.uploadsUrl + this.tree.image_url;

}
        this.history = data.history;
           this.history = data.history.map((item: any) => ({
        ...item,
        images: item.images
          ? item.images.map((image: any) => ({
              ...image,
              image_url: environment.uploadsUrl + image.image_url
            }))
          : []
      }));
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  get completedCount(): number {
    return this.history.filter(t => t.status === 'Completed').length;
  }

  get totalPhotos(): number {
    return this.history.reduce((sum, t) => sum + (t.images?.length || 0), 0);
  }

  getDotClass(status: string): string {
    switch (status) {
      case 'completed': return 'dot-green';
      case 'pending': return 'dot-amber';
      case 'cancelled': return 'dot-red';
      default: return 'dot-gray';
    }
  }

  getBadgeClass(status: string): string {
    switch (status) {
      case 'completed': return 'badge-green';
      case 'pending': return 'badge-amber';
      case 'cancelled': return 'badge-red';
      default: return 'badge-gray';
    }
  }

  openImage(url: string) {
    window.open(url, '_blank');
  }

  get filteredHistory() {
  return this.history.filter(task => {
    const taskDate = new Date(task.task_date);
    if (this.dateFrom && taskDate < new Date(this.dateFrom)) return false;
    if (this.dateTo && taskDate > new Date(this.dateTo)) return false;
    if (this.statusFilter && task.status !== this.statusFilter) return false;
    return true;
  });
}

applyFilters(){

}

resetFilter() {
  this.dateFrom = '';
  this.dateTo = '';
  this.statusFilter = '';

}
}