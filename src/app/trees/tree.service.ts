import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TreeService {

  private apiUrl = `${environment.apiUrl}/tree`;//'http://localhost:3000/api/tree'//'https://farmtrackers.net/api/tree'; //'http://31.97.153.112:3000/api/tree';
  private imgUrl = `${environment.apiUrl}/images`;//'http://localhost:3000/api/images'//'https://farmtrackers.net/api/images'; //'http://31.97.153.112:3000/api/images';

  constructor(private http: HttpClient) { }

  getFarmTrees(farm_id:number, page: number, limit:number): Observable<any> {
    let params = new HttpParams()
      .set('page', page)
      .set('limit', limit);

    return this.http.get<any>(`${this.apiUrl}/gettreesbyfarm/${farm_id}`, {params})
  }

  addTree(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/addtree`,formData);
  }

    updateTree(tree_id:number, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/updatetree/${tree_id}`, formData);
  }

  deleteTree(tree_id:number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/deletetree/${tree_id}`);
}

 uploadImage(formData: FormData) {
    return this.http.post(this.imgUrl + "/addtreeimage", formData);
  }

getTreeHistory(tree_id: number) {
  return this.http.get<any>(`${this.apiUrl}/${tree_id}/history`);
}

}
