import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { FarmService } from '../../farms/farm.service';
import { ToastService } from '../../services/toast.service';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TreeService } from '../tree.service';
import { PageTitleService } from '../../shared/page-title.service';
import { LoadingService } from '../../shared/loading.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-trees-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, DatePipe, ConfirmDialogComponent, TranslateModule],
  templateUrl: './trees-list.component.html',
  styleUrl: './trees-list.component.css'
})
export class TreesListComponent implements OnInit{

  photoPreview: string | null = null;
selectedFile: File | null = null;

  trees: any[] = [];
  farmId!: number;
  page = 1;
limit = 10;
totalPages = 1;
pages! : number[];

  isEditMode = false;
  selectedTreeId: number | null = null;
  selectedIdToDelete:number = 0;
  showConfirm = false;

      farms: any[] = [];
      users: any[] = [];
  
       selectedStatus: string = '';
  
    showForm = false;
    showlist = true;
     IsSubmitted = false;
     treeForm: FormGroup;
     isLoading!:boolean;
     iscreating!:boolean;

    constructor(private fb: FormBuilder, private authService: AuthService, private farmservice: FarmService,
       private toast: ToastService, private treesservice:TreeService,
        private route: ActivatedRoute, 
        private pagetitle: PageTitleService,
         private loading:LoadingService,
         private translate:TranslateService,
         public lang:LangService,
         private router: Router
        ) {

      this.treeForm = this.fb.group({
        farm_id: ['', ],
        code: ['', Validators.required],
        treestatus: ['', Validators.required],
        owner_notes: ['', Validators.required],
        planted_at: [Date, Validators.required],
      });
    
    }

    ngOnInit(): void {

       this.iscreating = false;

       this.loading.show();
       this.isLoading = true

    this.setPageTitle();

   
    this.translate.onLangChange.subscribe(() => {
      this.setPageTitle();
    });

     this.farmId = Number(this.route.snapshot.paramMap.get('id')!);
        this.treeForm.get('farm_id')?.setValue(this.farmId);
     
     this.loadTrees();

      this.farmservice.getAllFarms().subscribe({
        next:(data) =>{
          this.farms = data;

          this.loading.hide();

          this.isLoading = false;

        },
        error:(err) =>{
          console.log(err);
        }
    })
  
    }
  
      setPageTitle() {
    this.translate.get('titles.treeslist').subscribe(title => {
      this.pagetitle.setTitle(title);
    });
  }

    loadTrees() {

     this.treesservice.getFarmTrees(this.farmId, this.page, this.limit).subscribe(res => {
        this.trees = res.data;
        console.log(this.trees)
        this.totalPages = res.pages;

          this.pages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );
    

      });
    }
  
    changePage(newPage: number) {
  this.page = newPage;
  this.loadTrees();
}

    addTree() {
  
     this.iscreating = true
       this.IsSubmitted = true;
  
        if (this.treeForm.invalid) {
        this.treeForm.markAllAsTouched();
        return;
      }
  
      /* const newTree = {
      code: this.treeForm.get('code')?.value,
      owner_notes: this.treeForm.get('owner_notes')?.value,
      treestatus: this.treeForm.get('treestatus')?.value,
      planted_at: this.treeForm.get('planted_at')?.value
    };*/
  
      if (this.isEditMode)
      {
              const formData = new FormData();
  //formData.append('farm_id', this.farmId.toString());
  formData.append('code', this.treeForm.get('code')?.value);
  formData.append('planted_at', this.treeForm.get('planted_at')?.value);
  formData.append('treestatus', this.treeForm.get('treestatus')?.value);
  formData.append('owner_notes', this.treeForm.get('owner_notes')?.value || '');

  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }
  
        console.log("bnbn", this.selectedTreeId)
        this.treesservice.updateTree(this.selectedTreeId!, formData).subscribe({
              next: () => {
  
            this.translate.get('msgs.treeupdated').subscribe(msg => {
            this.toast.success(msg);
             });

        this.isEditMode = false;
        this.selectedTreeId = null;
        this.treeForm.markAsPristine();
        this.treeForm.markAsUntouched();
        this.showForm = false;
        this.showlist = true;
           this.loadTrees();
            this.treeForm.reset();
            this.iscreating = false;
      },
      error: () => {
            this.iscreating = false;

        this.translate.get('msgs.treenotupdated').subscribe(msg => {
         this.toast.error(msg);
        });
      }
      });
        
      }
      else
      {

        const formData = new FormData();
  formData.append('farm_id', this.farmId.toString());
  formData.append('code', this.treeForm.get('code')?.value);
  formData.append('planted_at', this.treeForm.get('planted_at')?.value);
  formData.append('treestatus', this.treeForm.get('treestatus')?.value);
  formData.append('owner_notes', this.treeForm.get('owner_notes')?.value || '');

  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }

      this.treesservice.addTree(formData).subscribe({
        next:()=>{
        
      this.translate.get('msgs.treeadded').subscribe(msg => {
       this.toast.success(msg);
      });
        this.loadTrees();
     
        this.treeForm.reset();
    this.treeForm.markAsPristine();
    this.treeForm.markAsUntouched();
        this.showForm = false;
        this.showlist = true;
            this.iscreating = false;

        },
  
        error:() =>
        {
            this.iscreating = false;

        this.translate.get('msgs.treeaddfailed').subscribe(msg => {
         this.toast.error(msg);
        });

        }
      });
      }
    }
  
    toggleform(){
      this.showForm = !this.showForm
       this.showlist=!this.showlist
       this.treeForm.markAsUntouched();
       this.isEditMode = false;
       this.treeForm.reset;
       this.selectedTreeId = 0;
       this.selectedStatus = '';
       this.photoPreview = null;
       this.treeForm.patchValue({
      code: '',
      owner_notes: '',
      treestatus: '',
      planted_at:''

    
    });
    }
  
    selectStatus(status:string){
  
      this.selectedStatus = status;
        this.treeForm.get('treestatus')?.setValue(status);
    }
  
  
  editTree(tree: any) {
  
     this.isEditMode = true;
    this.selectedTreeId = tree.id;
    this.selectedStatus = tree.treestatus;
     
     const formattedDate = tree.planted_at ? new Date(tree.planted_at).toISOString().split('T')[0]
    : '';

    this.treeForm.patchValue({
      code: tree.code,
      owner_notes: tree.owner_notes,
      treestatus: tree.treestatus,
      planted_at: formattedDate

    
    });
  
if(tree.image_url){
    this.photoPreview = 'http://localhost:3000'+ tree.image_url;

}
    else
      this.photoPreview = null;
    
    console.log("formdd: ", this.treeForm.value)
    this.showForm = true;
  
  }
  
   onDeleteClick(tree: any) {
    this.selectedIdToDelete = tree.id;
    this.showConfirm = true;
  }
  
  //deleteTree(tree: any) {
    //const confirmed = confirm(`Are you sure you want to delete ${tree.code}?`);
    //if (confirmed) {

  onConfirmed(){
      this.treesservice.deleteTree(this.selectedIdToDelete).subscribe({
        
        next:()=>{
        this.loadTrees();
        this.showConfirm = false;
    this.selectedIdToDelete = 0;

      this.translate.get('msgs.treedeleted').subscribe(msg => {
       this.toast.success(msg);
      });

        },
        error:()=>{
        this.translate.get('msgs.treedeletedfailed').subscribe(msg => {
       this.toast.error(msg);
      });
        }
      })
    }

    onCancelled() {
    this.showConfirm = false;
    this.selectedIdToDelete = 0;
  }

  goToHistory(tree_id: number) {
  this.router.navigate(['/trees', tree_id, 'history']);
}

onPhotoSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;
  this.selectedFile = file;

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

getImageUrl(image_url : string){

  return `http://localhost:3000${image_url}`;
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
