import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class TaskService {

    private apiUrl = `${environment.apiUrl}/task`;//'http://localhost:3000/api/task'//'https://farmtrackers.net/api/task';//'http://31.97.153.112:3000/api/task';
  constructor(private http: HttpClient) { }

  getTasksByFarm(farm_id:number, page: number, limit: number): Observable<any>{
    let params = new HttpParams()
      .set('page', page)
      .set('limit', limit);

    return this.http.get<any>(`${this.apiUrl}/gettasksbyfarm/${farm_id}`, {params});
  }

  addNewTasks(tree_ids:any[], farmer_id:number, task_date:Date, task_type:string, trees_cods:any[]): Observable<any>{
    return this.http.post(`${this.apiUrl}/addtask`,{tree_ids, farmer_id, task_date, task_type, trees_cods});
  }
  
  getMyTasks(page: number, limit: number): Observable<any>{
     let params = new HttpParams()
      .set('page', page)
      .set('limit', limit);
    return this.http.get(`${this.apiUrl}/getmytasks`, {params});
  }
  
   getMyCompletedTasks(page: number, limit: number): Observable<any>{
     let params = new HttpParams()
      .set('page', page)
      .set('limit', limit);
    return this.http.get(`${this.apiUrl}/getMyCompletedTasks`, {params});
  }

  getMyOtherTasks(page: number, limit: number): Observable<any>{
     let params = new HttpParams()
      .set('page', page)
      .set('limit', limit);
    return this.http.get(`${this.apiUrl}/getmyothertasks`, {params});
  }

  getTaskById(task_id: number): Observable<any>{
    return this.http.get(`${this.apiUrl}/gettaskbyId/${task_id}`);
  }

   updateTask(task_id: number): Observable<any>{
    return this.http.put(`${this.apiUrl}/updatetask/${task_id}`,{note:'',status:'Completed'});
  }
}
