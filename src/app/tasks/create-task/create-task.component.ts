import { Component, input, NgModule, OnInit } from '@angular/core';
import { TreeService } from '../../trees/tree.service';
import { AuthService } from '../../auth/auth.service';
import { ActivatedRoute, Route } from '@angular/router';
import { CommonModule, DatePipe, Location } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';
import { FarmService } from '../../farms/farm.service';
import { TaskService } from '../task.service';
import { ToastService } from '../../services/toast.service';
import { PageTitleService } from '../../shared/page-title.service';
import { FarmUsersService } from '../../farms/farm-users.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LangService } from '../../services/lang.service';
import { LoadingService } from '../../shared/loading.service';
import { firstValueFrom } from 'rxjs';


@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [DatePipe, CommonModule, FormsModule, TranslateModule],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.css'
})
export class CreateTaskComponent implements OnInit {
     
  isMasterChecked = false;

  trees:any[] = [];

  allTrees: any[] = [];   
  selectedTreeIds: Set<number> = new Set();
  isAllSelected = false;
  isIndeterminate = false;
  isLoadingAll = false;

  //selectedTreeIds: string[] = [];
  selectedTreeCods: string[] = [];
  iscreating!: boolean;
  isLoading!:boolean;
isSelectingAll = false;
  farmId!: number;
  farmUsers: any[] = [];
  selectedfarmername = '';
  selectedtasktype  = '';
selectedfarmerid = 0;
page = 1;
limit = 10;
totalPages = 1;
 pages : number[] = [];

      constructor(private  treeservice: TreeService, private auth:AuthService,
         private route:ActivatedRoute, private farmservice: FarmService,
          private taskservice:TaskService, private toast: ToastService,
           private _location: Location, private pagetitle: PageTitleService,
            private farmusersservice: FarmUsersService,
             private translate:TranslateService,
             public lang:LangService,
             private loading:LoadingService
            ){}

      ngOnInit(): void {

        this.loading.show()

        this.iscreating = false;

         this.setPageTitle();

    this.translate.onLangChange.subscribe(() => {
      this.setPageTitle();
    });


         this.farmId = Number(this.route.snapshot.paramMap.get('id')!);

         this.isLoading = true;

         this.treeservice.getFarmTrees(this.farmId, this.page, this.limit).subscribe({
          next:(res) => {
             this.trees =  res.data
  
             this.totalPages = res.pages;

             //console.log("trees: ", this.trees)
                     this.loading.hide();
              this.isLoading = false;

                     this.pages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );
          },
          error:(err) =>
            console.log(err)
        })

       // this.farmservice.getFarmUsers(this.farmId).subscribe({
     this.farmusersservice.getFarmersByFarmId(this.farmId).subscribe({
          next:(data) => {
            this.farmUsers = data
           // this.farmUsers = data.filter(item => item.role == "FARMER" && item.farm_id == this.farmId);
            //console.log("farmusers", this.farmUsers)
          },
          error:(err) =>{
            console.log(err)
          }
        })
         
      }

toggleTree(tree: any): void {

  const id = Number(tree.id);

  if (this.selectedTreeIds.has(id)) {

    this.selectedTreeIds.delete(id);
    this.selectedTreeCods =
      this.selectedTreeCods.filter(c => c !== tree.code);

  } else {

    this.selectedTreeIds.add(id);
    this.selectedTreeCods.push(tree.code);

  }

  this.isMasterChecked =
    this.allTrees.length > 0 &&
    this.selectedTreeIds.size === this.allTrees.length;
}


    isSelected(tree: any): boolean {
    return this.selectedTreeIds.has(Number(tree.id));
  }


async loadAllTrees(): Promise<void> {

  if (this.allTrees.length) {
    return;
  }

  this.isLoadingAll = true;

  try {

    const result = await firstValueFrom(
      this.treeservice.getFarmTrees(this.farmId, 1, 99999)
    );

    this.allTrees = result.data;

  } finally {

    this.isLoadingAll = false;

  }
}


async toggleAllRows(checked: boolean): Promise<void> {

  this.isMasterChecked = checked;

  if (checked) {

    this.isSelectingAll = true;

    try {

      await this.loadAllTrees();

      this.selectedTreeIds.clear();
      this.selectedTreeCods = [];

      this.allTrees.forEach(tree => {
        this.selectedTreeIds.add(Number(tree.id));
        this.selectedTreeCods.push(tree.code);
      });

    } finally {

      this.isSelectingAll = false;

    }

  } else {

    this.selectedTreeIds.clear();
    this.selectedTreeCods = [];
  }
}


 

setPageTitle() {

    this.translate.get('titles.addtasks').subscribe(title => {
      this.pagetitle.setTitle(title);
    });

  }

selectOwner(user:any){
   this.selectedfarmername = user.username;
   this.selectedfarmerid = user.user_id;
}

selecttasktype(tasktype:string){
 this.selectedtasktype = tasktype;
}

Createtask(){

  

const taskdate = new Date()

if(this.selectedTreeIds.size > 0 && this.selectedfarmerid && this.selectedtasktype)
{
  //console.log("selected trees: ", this.selectedTreeIds)

  this.iscreating = true

  const treeIds = Array.from(this.selectedTreeIds);

    this.taskservice.addNewTasks(treeIds, this.selectedfarmerid, taskdate, this.selectedtasktype, this.selectedTreeCods).subscribe({
      next:(msg) =>{
        this.iscreating = false
            //this.toast.success('Task added successfully');
             this.translate.get('msgs.taskadded').subscribe(msg => {
       this.toast.success(msg);
       })
            this._location.back();
      },
      error:(error) =>{
        this.iscreating = false
            this.toast.error('failed to add the task');
      }
    })
  }
    else
    {
       this.translate.get('msgs.requiredtoaddtask').subscribe(msg => {
       this.toast.error(msg);
       })
      }
      //this.toast.error("Please Select Trees, farmer and task type")
}



onSearch(event: any) {
 // this.searchTerm = event.target.value;
  //this.page = 1;
  //this.loadTrees();
}

changePage(newPage: number) {
  this.page = newPage;
this.treeservice.getFarmTrees(this.farmId, this.page, this.limit).subscribe({
          next:(res) => {
             this.trees = res.data;

             this.trees.map(item => ({ ...item, IsSelected: false }));

             if(this.isMasterChecked)
             {
    this.trees.forEach(item => item.IsSelected = true);
             }

             this.totalPages = res.pages;

                     this.loading.hide();
              this.isLoading = false;

                     this.pages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );
          },
          error:(err) =>
            console.log(err)
        })
}


get visiblePages(): (number | string)[] {
  const total = this.totalPages;
  const current = this.page;

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | string)[] = [];

  pages.push(1);

  if (current > 4) {
    pages.push('...');
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 3) {
    pages.push('...');
  }

  pages.push(total);

  return pages;
}
}
