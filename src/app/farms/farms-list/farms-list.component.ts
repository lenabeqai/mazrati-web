import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { ToastService } from '../../services/toast.service';
import { CommonModule } from '@angular/common';
import { FarmService } from '../farm.service';
import { Router, RouterModule } from '@angular/router';
import { PageTitleService } from '../../shared/page-title.service';
import { LoadingService } from '../../shared/loading.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-farms-list',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, RouterModule, ConfirmDialogComponent, TranslateModule],
  templateUrl: './farms-list.component.html',
  styleUrl: './farms-list.component.css'
})
export class FarmsListComponent{

  isEditMode = false;
selectedFarmId: number | null = null;
selectedfarmidtodelete =0;
showConfirm = false;

    farms: any[] = [];
    users: any[] = [];
  page = 1;
    limit = 100;
    totalPages = 1;

     selectedownername = '';

  showForm = false;
  showlist = true;
   IsSubmitted = false;
   isAdmin : boolean = false;
   isLoading!:boolean;
   farmForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private farmservice: FarmService, private toast: ToastService, private router:Router, private pagetitle:PageTitleService, private loading:LoadingService, private translate: TranslateService) {
    this.farmForm = this.fb.group({
      FarmName: ['', Validators.required],
      OwnerId: ['', Validators.required],
    });
  }
 
  ngOnInit(): void {
   
    this.loading.show();
    this.isLoading = true

    this.setPageTitle();

  
    this.translate.onLangChange.subscribe(() => {
      this.setPageTitle();
    });

    this.authService.isAdmin() ? this.isAdmin = true : this.isAdmin = false;
    
    this.loadFarms();

    this.authService.getallusers(this.page, this.limit).subscribe({
      next:(res) =>{
        this.users = res.data;
        this.loading.hide();
        this.isLoading = false;

        this.totalPages = res.pages;
         this.users = this.users.filter(user => user.role == "OWNER")
      },
      error:(err) =>{
        console.log(err);
      }
  })

  }

    setPageTitle() {
    this.translate.get('titles.FarmsList').subscribe(title => {
      this.pagetitle.setTitle(title);
    });
  }

  loadFarms() {
   this.farmservice.getAllFarms().subscribe(data => {
      this.farms = data;
      //console.log("usersdata", this.farms)
    });
  }

  addFarm() {

     this.IsSubmitted = true;

      if (this.farmForm.invalid) {
      this.farmForm.markAllAsTouched();
      return;
    }

     const newFarm = {
    FarmName: this.farmForm.get('FarmName')?.value,
    ownerId: this.farmForm.get('OwnerId')?.value
  };

    if (this.isEditMode)
    {
      this.farmservice.updateFarm(this.selectedFarmId!,  newFarm.FarmName).subscribe({
            next: () => {

  this.translate.get('msgs.farmupdated').subscribe(msg => {
  this.toast.success(msg);
});

      this.isEditMode = false;
      this.selectedFarmId = null;
      this.farmForm.markAsPristine();
      this.farmForm.markAsUntouched();
      this.showForm = false;
      this.showlist = true;
         this.loadFarms();
          this.farmForm.reset();
    },
    error: () => {
      this.translate.get('msgs.farmnotupdated').subscribe(msg => {
  this.toast.error(msg);
});
    }
    });
      
    }
    else
    {
    this.farmservice.AddFarm(newFarm.FarmName, newFarm.ownerId).subscribe({
      next:()=>{
     
    this.translate.get('msgs.farmadded').subscribe(msg => {
  this.toast.success(msg);
});

      this.loadFarms();
   
      this.farmForm.reset();
  this.farmForm.markAsPristine();
  this.farmForm.markAsUntouched();
      this.showForm = false;
      this.showlist = true;
      },

      error:() =>
      {
        console.log("fff", newFarm)

   this.translate.get('msgs.farmnotadded').subscribe(msg => {
  this.toast.error(msg);
});

      }
    });
    }
  }

  toggleform(){
    this.showForm = !this.showForm
     this.showlist=!this.showlist
     this.farmForm.markAsUntouched();
     this.isEditMode = false;
     this.farmForm.reset;
     this.selectedFarmId = 0;
     this.selectedownername = '';
       this.farmForm.patchValue({
    FarmName: '',
    OwnerId: ''
  
  });
  }

  selectOwner(user:any){

    this.selectedownername = user.name;
      this.farmForm.get('OwnerId')?.setValue(user.id);
  }


editFarm(farm: any) {

   this.isEditMode = true;
  this.selectedFarmId = farm.id;
  this.selectedownername = farm.username;

  this.farmForm.patchValue({
    FarmName: farm.name,
    OwnerId: farm.owner_id
  
  });

  this.showForm = true;

}

 onDeleteClick(farm: any) {
    this.selectedfarmidtodelete = farm.id;
    this.showConfirm = true;
  }


//deleteFarm(farm: any) {
  //const confirmed = confirm(`Are you sure you want to delete ${farm.name}?`);
  //if (confirmed) {

onConfirmed(){

    this.farmservice.deleteFarm(this.selectedfarmidtodelete).subscribe({
      
      next:()=>{
      this.loadFarms();
          this.showConfirm = false;
    this.selectedfarmidtodelete = 0;
    
this.translate.get('msgs.farmdeleted').subscribe(msg => {
  this.toast.success(msg);
});
      },
      error:()=>{
       
this.translate.get('msgs.farmnotdeleted').subscribe(msg => {
  this.toast.error(msg);
});

      }
    })
  }

  onCancelled() {
    this.showConfirm = false;
    this.selectedfarmidtodelete = 0;
  }

}

