import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Transport } from "../models/Transport";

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

}