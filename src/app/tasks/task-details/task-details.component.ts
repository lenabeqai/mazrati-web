import { CommonModule, DatePipe, Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService } from '../task.service';
import { ToastService } from '../../services/toast.service';
import { TranslateModule } from '@ngx-translate/core';
import { LangService } from '../../services/lang.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [CommonModule,DatePipe, TranslateModule],
  templateUrl: './task-details.component.html',
  styleUrl: './task-details.component.css'
})
export class TaskDetailsComponent implements OnInit {

  taskId!:number;
  taskdata: any;

  constructor(private route: ActivatedRoute, private taskservice: TaskService,
     private toast: ToastService, private _location: Location,
     public lang:LangService
    
    ){}

  ngOnInit(): void {
    this.taskId = Number(this.route.snapshot.paramMap.get('task_id'));
  
    this.taskservice.getTaskById(this.taskId).subscribe({
      next:(data) =>{
          this.taskdata = data;
          console.log("task data", this.taskdata)

          if(this.taskdata.task_type === 'check')
         this.taskdata.imageurl = environment.uploadsUrl+this.taskdata.imageurl
      },

      error:() =>{
        this.toast.error("Failed to fetch task data")
      }
    })
  }

  Back(){
   this._location.back()
  }

}
