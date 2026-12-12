import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../users/user.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FarmUsersService {

   private apiUrl = `${environment.apiUrl}/farmusers`;//'http://localhost:3000/api/farmusers'//'https://farmtrackers.net/api/farmusers'; 
  
    constructor(private http: HttpClient) {}
  
    getFarmUsers(): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}/getfarmusers`);
    }


     getFarmersByFarmId(farm_id:number): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}/farmers/${farm_id}`);
    }
  
   removeUser(farm_id: number, user_id: number):Observable<any> {
    return this.http.delete(`${this.apiUrl}/removeuser/${farm_id}/${user_id}`);
   }

   addUserToFarm(farm_id: number, user_id: number, role:string):Observable<any>{
    return this.http.post(`${this.apiUrl}/adduser/${farm_id}`, {user_id, role});
   }
}
