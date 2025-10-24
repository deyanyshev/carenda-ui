import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Transport } from "../models/Transport";
import { defaultHeader } from "./headers";

@Injectable({providedIn: 'root'})
export class TransportService {

    url = 'http://localhost:5000';
        
    constructor(private http: HttpClient) {
    }

    getAll(): Observable<Transport[]> {
        return this.http.get<Transport[]>(this.url + "/transports");
    }

    getById(id: number | string): Observable<Transport> {
        return this.http.get<Transport>(this.url + "/transports/" + id);
    }

    rent(transport_id : number | string,  user_id: number | string): Observable<any> {
        return this.http.patch(`${this.url}/transports/${transport_id}/rent`, {'user_id': user_id}, {headers: defaultHeader});
    }

}