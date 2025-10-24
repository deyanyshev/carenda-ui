import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AuthUserRequest, User } from "../models/User";
import { Observable } from "rxjs";
import { Id } from "../models/Id";
import { defaultHeader } from "./headers";

@Injectable({providedIn: 'root'})
export class UserService {

    url = 'http://localhost:5000';
    
    constructor(private http: HttpClient) {
    }

    saveUser(user: User): Observable<Id> {
        return this.http.post<Id>(this.url + '/register', JSON.stringify(user), {headers: defaultHeader});
    }

    authUser(user: AuthUserRequest): Observable<Id> {
        return this.http.post<Id>(this.url + "/login", JSON.stringify(user), {headers: defaultHeader});
    }

    getUser(id: number | string): Observable<User> {
        return this.http.get<User>(this.url + "/users/" + id);
    }

    endRent(user_id: number | string): Observable<any> {
        return this.http.patch(`${this.url}/users/${user_id}/return`, {}, {headers: defaultHeader});
    }
    
}