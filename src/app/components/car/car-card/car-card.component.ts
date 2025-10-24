import { Component } from '@angular/core';
import { Transport } from '../../../models/Transport';
import { TransportService } from '../../../services/transport.service';
import { ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-car-card',
  standalone: true,
  imports: [NgIf],
  templateUrl: './car-card.component.html',
  styleUrl: './car-card.component.css'
})
export class CarCardComponent {

  url: string = "http://localhost:5000/images/"
  transport!: Transport;
  user_id!: string | null;
  transport_id!: string | null;

  constructor(private transportService: TransportService, private route: ActivatedRoute) {
    const id = this.route.snapshot.paramMap.get("id");
    if (id == undefined || id == '') return;

    this.user_id = sessionStorage.getItem("id");
    this.transport_id = id;

    this.transportService.getById(this.transport_id).subscribe({
      next: transport => {
        this.transport = transport;
      }
    });
  }

  startRent() {
    if (!this.user_id || !this.transport_id) {
      location.href = "/users/auth"
    } else {
      this.transportService.rent(this.transport_id, this.user_id).subscribe({
        next: () => {
          this.goToProfile();
        },
        error: () => {
          alert("Не удалось арендовать!")
        }
      })
    }
  }

  goBack() {
    location.href = "/";
  }

  goToProfile() {
    location.href = "/users/" + this.user_id;
  }

  goAuth() {
    location.href = "/users/auth";
  }

}
