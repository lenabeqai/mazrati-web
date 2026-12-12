import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { FarmService } from '../../farms/farm.service';
import { ToastService } from '../../services/toast.service';
import { TreeService } from '../../trees/tree.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { TaskService } from '../task.service';
import { PageTitleService } from '../../shared/page-title.service';
import { LoadingService } from '../../shared/loading.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, DatePipe, TranslateModule],
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css'
})
export class TasksListComponent {

  
  photoPreview: string | null = null;
selectedFile: File | null = null;
isSubmitted: boolean = false;
ShowDaily:boolean = false;
Showtasks:boolean = false;
ShowCompletedtasks:boolean = false;


    farmId!: number;
    tasks: any[] = [];
    page = 1;
    limit = 10;
    totalPages = 1;
    pages : number[] = [];
    isLoading!:boolean;
  isComplete!:boolean;
 needsCheck: boolean = false;

    IsUpdate: boolean = false;

     // selectedFile!: File;
    taskform : FormGroup;


      constructor( public authService: AuthService,
         private farmservice: FarmService,
          private toast: ToastService, 
          private treesservice:TreeService,
          private taskservices: TaskService,
           private route: ActivatedRoute,
            private router:Router,
             private taskservice:TaskService,
             private pagetitle: PageTitleService,
            private fb: FormBuilder,
            private translate:TranslateService,
            public lang:LangService,
          private loading:LoadingService) {
  
                this.taskform = this.fb.group({
                  tree_id: [''],
                  task_id: [''],
                  note: [''],
                  needsReview:false
                  });
      }

   
  
      ngOnInit(): void {
  
        this.isComplete = false

        this.loading.show();
       

        this.setPageTitle();

    this.translate.onLangChange.subscribe(() => {
      this.setPageTitle();
    });

       this.farmId = Number(this.route.snapshot.paramMap.get('id')!);
      
       if(this.authService.isAdmin() || this.authService.isOwner())
       {
         this.isLoading = true;
        this.loadTasks();
       }
      }

           setPageTitle() {
    this.translate.get('titles.taskslist').subscribe(title => {
      this.pagetitle.setTitle(title);
    });
  }
    
      loadTasks() {

      if (this.authService.isFarmer())

        {
            this.taskservice.getMyTasks(this.page, this.limit).subscribe(res => {
              this.tasks = res.data;
              this.totalPages = res.pages;

              this.loading.hide();
              this.isLoading = false;
                     this.pages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );

            })

        }
          else
        {
      
       this.taskservice.getTasksByFarm(this.farmId, this.page, this.limit).subscribe(res => {
          this.tasks = res.data;
         // console.log("nnn: ",this.tasks)
          this.totalPages = res.pages;
          this.loading.hide();

              this.isLoading = false;
           this.pages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );
    

        });
      }      


      }
    
  changePage(newPage: number) {
  this.page = newPage;

  //if (this.ShowDaily)
  this.loadTasks();
//else
  if(this.ShowCompletedtasks)
    this.loadcompletedtasks();
}

      Addtask(){
        this.router.navigate(['farms',this.farmId,'tasks', 'addtask'])
      }
    
      editTask(task:any){
      
        if(task.task_type === 'check')
        {
         this.IsUpdate = true
         this.taskform.get('tree_id')?.setValue(task.tree_id);
         this.taskform.get('task_id')?.setValue(task.id);
         this.isSubmitted =false
        }

         else
      {
         this.taskservice.updateTask(task.id).subscribe({ 
          next:(data) => {

    this.translate.get('msgs.markedcompleted').subscribe(msg => {
  this.toast.success(msg);
});

            this.loadothertasks()
          },
          error:(err) =>
      {
         this.translate.get('msgs.notmarkedcompleted').subscribe(msg => {
        this.toast.error(msg);
       });
      }

         })
      }

      }
     

      deleteTask(task:any){

      }

       onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }
/////////////old submit before adding indexed db////////////////
  submit() {

    this.isComplete = true

    this.isSubmitted = true
    if (!this.selectedFile) 
      return;

    const formData = new FormData();

    formData.append("tree_id", this.taskform.value.tree_id!);
    formData.append("task_id", this.taskform.value.task_id!);
    formData.append("note", this.taskform.get('note')?.value || '');
    formData.append("image", this.selectedFile!);
    formData.append('needs_check', this.taskform.get('needsReview')?.value.toString());

    this.treesservice.uploadImage(formData)
      .subscribe(() => {

        this.translate.get('msgs.imageUploaded').subscribe(msg => {
  this.toast.success(msg);
});

        this.taskform.reset();
        this.IsUpdate = false;
    this.isSubmitted = false
  this.selectedFile = null;
  this.photoPreview = null;
  this.isComplete = false;
        this.loadTasks();
      });

  }


    resetTaskForm() {

  this.taskform.reset();

  this.IsUpdate = false;

  this.isSubmitted = false;

  this.selectedFile = null;

  this.photoPreview = null;

  this.isComplete = false;

  this.loadTasks();
}

  onPhotoTaken(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedFile = file;

  // show preview
  const reader = new FileReader();
  reader.onload = (e: any) => {
    this.photoPreview = e.target.result;
  };
  reader.readAsDataURL(file);
}

removePhoto() {
  this.photoPreview = null;
  this.selectedFile = null;
}

ShowDailyTasks(){
       this.loadTasks();
        this.isLoading = true;

  this.ShowDaily = true;
  this.Showtasks = true;
}

loadothertasks(){
    this.taskservice.getMyOtherTasks(this.page, this.limit).subscribe(res => {
  this.tasks = res.data;
  this.totalPages = res.pages;

this.loading.hide();
this.isLoading = false;
                     this.pages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );

            })
}

loadcompletedtasks(){
    this.taskservice.getMyCompletedTasks(this.page, this.limit).subscribe(res => {
  this.tasks = res.data;
  this.totalPages = res.pages;

this.loading.hide();
this.isLoading = false;
                     this.pages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );

            })
}

ShowOtherTasks(){
this.loadothertasks()
        this.isLoading = true;

  this.ShowDaily = false;
  this.Showtasks = true;
  this.ShowCompletedtasks = false;
}

ShowCompletedTasks(){
this.loadcompletedtasks()
        this.isLoading = true;

  this.ShowDaily = false;
  this.Showtasks = true;
  this.ShowCompletedtasks = true;
}

Back(){

this.Showtasks = false
this.ShowCompletedtasks = false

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
