import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FarmService {

  private apiUrl = `${environment.apiUrl}/farms`; //'http://localhost:3000/api/farms'//'https://farmtrackers.net/api/farms';

  constructor(private http: HttpClient) { }

  getAllFarms(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/getallfarms`);
  }

  AddFarm(FarmName:string, ownerId:number): Observable<any> {
    return this.http.post(`${this.apiUrl}/newfarm`,{FarmName, ownerId});
  }

updateFarm(id:number, name:string): Observable<any> {
  return this.http.put(`${this.apiUrl}/updatefarm/${id}`,{name});
}

deleteFarm(id:number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/deletefarm/${id}`);
}

/*getFarmUsers(farm_id:number):Observable<any[]>{
  return this.http.get<any[]>(`http://localhost:3000/api/farmusers/getfarmusers/${farm_id}`);
}*/

}