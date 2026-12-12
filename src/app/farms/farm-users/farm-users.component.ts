import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { ToastService } from '../../services/toast.service';
import { PageTitleService } from '../../shared/page-title.service';
import { FarmUsersService } from '../farm-users.service';
import { CommonModule } from '@angular/common';
import { FarmService } from '../farm.service';
import { identifierName } from '@angular/compiler';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-farm-users',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, ConfirmDialogComponent, TranslateModule],
  templateUrl: './farm-users.component.html',
  styleUrl: './farm-users.component.css'
})
export class FarmUsersComponent {

  isEditMode = false;
  selectedUserId!: number;
  selectedfarmId!: number;
  selecteduseridtodelete = 0;
  selectedfarmidtodelete = 0;

  showConfirm = false;

      users: any[] = [];
      allUsers: any[] = [];
      farms: any[] = [];
    page = 1;
      limit = 10;
      totalPages = 1;
      pages : number[] = [];
  
    showForm = false;
    showlist = true;
     IsSubmitted = false;
    isLoading!:boolean;
     userForm: FormGroup;
  
    constructor(private fb: FormBuilder, private authService: AuthService,
       private toast: ToastService, private pagetitle: PageTitleService, 
       private farmusersservice: FarmUsersService, 
       private farmservices: FarmService,
       private translate: TranslateService
      )
        {
      this.userForm = this.fb.group({
        farm_id: ['', Validators.required],
        user_id: ['', Validators.required],
        role: ['', Validators.required],
      });
    }
   
    ngOnInit(): void {

      this.isLoading = true;

      this.loadUsers();
  
       this.setPageTitle();

  
    this.translate.onLangChange.subscribe(() => {
      this.setPageTitle();
    });

   /*   this.authService.getallusersNoPagination().subscribe(res => { 
        //if (this.userForm.get('role')?.value)
         this.allUsers = res;
        this.allUsers.filter(user => user.role === this.userForm.get('role')?.value)
        console.log("all users: ", this.allUsers)
      })*/

        this.farmservices.getAllFarms().subscribe(data => {
      this.farms = data;
     // console.log("usersdata", this.farms)
    });

    }
  
       setPageTitle() {
    this.translate.get('titles.userslist').subscribe(title => {
      this.pagetitle.setTitle(title);
    });
  }
    loadUsers() {
      /*this.authService.getallusers(this.page, this.limit).subscribe(res => {
        this.users = res.data;
        this.totalPages = res.pages;
  
         this.pages = Array.from(
          { length: this.totalPages },
          (_, i) => i + 1
        );
      
        console.log("usersdata", this.users)
      });*/

      this.farmusersservice.getFarmUsers().subscribe({
        next:(data) => {
          this.users = data;
          this.users = this.users.filter(user => user.role !== 'OWNER')
          this.isLoading = false;
        },

        error:(err) => {
          this.toast.error("Failed To Fetch Users")
        }
      })
    }
  
        changePage(newPage: number) {
    this.page = newPage;
    this.loadUsers();
  }
    addUser() {
  
       this.IsSubmitted = true;
  
        if (this.userForm.invalid) {
        this.userForm.markAllAsTouched();
        return;
      }
  
       const newUser = {
      user_id: this.selectedUserId,//this.userForm.get('name')?.value,
      farm_id: this.selectedfarmId,//this.userForm.get('email')?.value,
      role: this.userForm.get('role')?.value
    };
  
      /*if (this.isEditMode)
      {*/
        this.farmusersservice.addUserToFarm(newUser.farm_id, newUser.user_id, newUser.role).subscribe({
              next: () => {
      this.translate.get('msgs.useradded').subscribe(msg => {
       this.toast.success(msg);
      });

        this.isEditMode = false;
        this.selectedUserId = 0;
        this.selectedfarmId = 0;
        this.userForm.markAsPristine();
        this.userForm.markAsUntouched();
        this.showForm = false;
        this.showlist = true;
      
      },
      error: () => {

       this.translate.get('msgs.useraddfailed').subscribe(msg => {
        this.IsSubmitted = true;
       this.toast.error(msg);
      });
      }
      });
           this.loadUsers();
            this.userForm.reset();
      }
      /*else
      {
      this.authService.register(newUser.name, newUser.email, newUser.password, newUser.role).subscribe({
        next:()=>{
        
        this.toast.success('User added successfully');
        this.loadUsers();
     
        this.userForm.reset();
    this.userForm.markAsPristine();
    this.userForm.markAsUntouched();
        this.showForm = false;
        this.showlist = true;
        },
  
        error:() =>
        {
          this.toast.error('Failed to add user');
        }
      });
      }
    }*/
  
    toggleform(){
      this.showForm = !this.showForm
       this.showlist=!this.showlist
       this.userForm.markAsUntouched();
       this.userForm.reset()
    }
  
    selectrole(role:string){
  
       this.userForm.patchValue({ role });
        this.userForm.get('role')?.setValue(role);
      // this.userForm.markAllAsTouched;//.controls.role.markAsTouched();

         this.authService.getallusersNoPagination().subscribe(res => { 
         this.allUsers = res;
        this.allUsers = this.allUsers.filter(user => user.role === role)
        console.log("all users: ", this.allUsers)
      })
    }

    selectFarm(farm: any){
      this.userForm.get('farm_id')?.setValue(farm.name);
      this.selectedfarmId = farm.id;
    }

    selectUser(user:any){
      this.userForm.get('user_id')?.setValue(user.name);
      this.selectedUserId = user.id;
    }
  
    getRoleClass(role: string): string {
    return `badge-${role.toLowerCase()}`;
  }
  
  /*editUser(user: any) {
  
     this.isEditMode = true;
    this.selectedUserId = user.id;
  
    this.userForm.patchValue({
      name: user.username,
      email: user.useremail,
      role: user.role
    });
  
    this.showForm = true;
     this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
  
  }*/
  
   onDeleteClick(user: any) {
    this.selecteduseridtodelete = user.user_id;
    this.selectedfarmidtodelete = user.farm_id;
    this.showConfirm = true;
  }

  //deleteUser(user: any) {
   // const confirmed = confirm(`Are you sure you want to delete ${user.username}?`);
   // if (confirmed) {
   onConfirmed(){

      //this.authService.deleteUSer(user.id).subscribe({
        this.farmusersservice.removeUser(this.selectedfarmidtodelete, this.selecteduseridtodelete).subscribe({
        next:()=>{
        this.loadUsers();
           this.showConfirm = false;
    this.selectedfarmidtodelete = 0;
    this.selecteduseridtodelete = 0;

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
    this.selectedfarmidtodelete = 0;
    this.selecteduseridtodelete = 0;
  }

}
