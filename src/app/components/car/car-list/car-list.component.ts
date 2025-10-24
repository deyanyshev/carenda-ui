import { Component } from '@angular/core';
import { TransportService } from '../../../services/transport.service';
import { Transport } from '../../../models/Transport';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './car-list.component.html',
  styleUrl: './car-list.component.css'
})
export class CarListComponent {

  url: string = "http://localhost:5000/images/";
  transports: Transport[] = [];
  user_id!: string | null;

  constructor(private transportService: TransportService) {
    this.transportService.getAll().subscribe({
      next: transports => {
        this.transports = transports;
      }
    })

    this.user_id = sessionStorage.getItem("id");
  }

  startRent(id: number) {
    const user_id = sessionStorage.getItem("id");

    if (!user_id) {
      location.href = "/users/auth"
    } else {
      this.transportService.rent(id, user_id).subscribe({
        next: () => {
          this.goToProfile();
        },
        error: () => {
          alert("Не удалось арендовать!");
        }
      })
    }
  }

  setTransport(id: number) {
    location.href = "/cars/" + id;
  }

  goToProfile() {
    location.href = "/users/" + this.user_id;
  }

  goAuth() {
    location.href = "/users/auth";
  }

}
