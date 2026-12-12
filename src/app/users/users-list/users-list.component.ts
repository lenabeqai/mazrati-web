import { Component } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';
import { PageTitleService } from '../../shared/page-title.service';
import { LoadingService } from '../../shared/loading.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, ConfirmDialogComponent, TranslateModule],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent {

  isEditMode = false;
  showConfirm = false;
selectedUserId: number | null = null;
selectedIdToDelete!: number;
iscreating!:boolean;

    users: any[] = [];
  page = 1;
    limit = 10;
    totalPages = 1;
    pages : number[] = [];

  showForm = false;
  showlist = true;
   IsSubmitted = false;

   isLoading!: boolean;

   userForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private toast: ToastService, private pagetitle: PageTitleService, private loading:LoadingService, private translate:TranslateService) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
 
  ngOnInit(): void {

    this.iscreating = false;
    
    this.loading.show();
this.isLoading = true
     
    this.loadUsers();

        this.setPageTitle();

    this.translate.onLangChange.subscribe(() => {
      this.setPageTitle();
    });

  }

          setPageTitle() {
    this.translate.get('titles.userslist').subscribe(title => {
      this.pagetitle.setTitle(title);
    });
  }

  loadUsers() {
    this.authService.getallusers(this.page, this.limit).subscribe(res => {
      this.users = res.data;
      this.totalPages = res.pages;

       this.pages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );
    
       this.loading.hide();
       this.isLoading = false
      //console.log("usersdata", this.users)
    });
  }

      changePage(newPage: number) {
  this.page = newPage;
  this.loadUsers();
}
  addUser() {

     this.IsSubmitted = true;
     this.iscreating = true

      if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

     const newUser = {
    name: this.userForm.get('name')?.value,
    email: this.userForm.get('email')?.value,
    password:this.userForm.get('password')?.value,
    role: this.userForm.get('role')?.value
  };

    if (this.isEditMode)
    {
      this.authService.updateUser(newUser.name, newUser.email, newUser.password, newUser.role, this.selectedUserId!).subscribe({
            next: () => {
  
      this.translate.get('msgs.userupdated').subscribe(msg => {
       this.toast.success(msg);
      });

      this.isEditMode = false;
      this.selectedUserId = null;
      this.userForm.markAsPristine();
      this.userForm.markAsUntouched();
      this.showForm = false;
      this.showlist = true;
      this.iscreating = false;

    
    },
    error: () => {
      this.iscreating = false
    
        this.translate.get('msgs.userupdatefailed').subscribe(msg => {
       this.toast.error(msg);
      });
    }
    });
         this.loadUsers();
          this.userForm.reset();
    }
    else
    {
    this.authService.register(newUser.name, newUser.email, newUser.password, newUser.role).subscribe({
      next:()=>{
      
        this.translate.get('msgs.useradded').subscribe(msg => {
       this.toast.success(msg);
      });

      this.loadUsers();
   
      this.userForm.reset();
  this.userForm.markAsPristine();
  this.userForm.markAsUntouched();
      this.showForm = false;
      this.showlist = true;
      this.iscreating = false

      },

      error:() =>
      {
      this.iscreating = false

          this.translate.get('msgs.useraddfailed').subscribe(msg => {
       this.toast.error(msg);
      });
      }
    });
    }
  }

  toggleform(){

    this.showForm = !this.showForm
     this.showlist=!this.showlist
       this.userForm.reset;
       this.iscreating = false;
     this.userForm.markAsUntouched();
        this.userForm.patchValue({
      name: '',
      email: '',
      role: '',
      password:''

    
    });
  }

  cancel(){
    this.showForm = !this.showForm
    this.isEditMode = !this.isEditMode
    this.userForm.reset()
      this.iscreating = false;

  }

  selectrole(role:string){

     this.userForm.patchValue({ role });
      this.userForm.get('role')?.setValue(role);
    // this.userForm.markAllAsTouched;//.controls.role.markAsTouched();
  }

  getRoleClass(role: string): string {
  return `badge-${role.toLowerCase()}`;
}

editUser(user: any) {

   this.isEditMode = true;
  this.selectedUserId = user.id;

  this.userForm.patchValue({
    name: user.name,
    email: user.email,
    role: user.role
  });
this.iscreating = false

  this.showForm = true;
   this.userForm.get('password')?.clearValidators();
  this.userForm.get('password')?.updateValueAndValidity();

}

 onDeleteClick(user:any) {
    this.selectedIdToDelete = user.id;
    this.showConfirm = true;
  }

//deleteUser(user: any) {
onConfirmed(){
  //const confirmed = confirm(`Are you sure you want to delete ${this.selectedIdToDelete}?`);
  
    this.authService.deleteUSer(this.selectedIdToDelete).subscribe({
      
      next:()=>{
      this.loadUsers();
      this.showConfirm = false;
    this.selectedIdToDelete = 0;

    this.translate.get('msgs.userdeleted').subscribe(msg => {
       this.toast.success(msg);
      });

      },
      error:()=>{
 
      this.translate.get('msgs.userdeletedfailed').subscribe(msg => {
       this.toast.error(msg);
      });

      }
    })
  
}

onCancelled() {
    this.showConfirm = false;
    this.selectedIdToDelete = 0;
  }

}
