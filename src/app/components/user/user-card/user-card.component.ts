import { Component } from '@angular/core';
import { User } from '../../../models/User';
import { UserService } from '../../../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { TransportService } from '../../../services/transport.service';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [NgIf, NgFor, DatePipe],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css'
})
export class UserCardComponent {

  user!: User;

  constructor(private userService: UserService, private route: ActivatedRoute, private transportService: TransportService) {
    const id = this.route.snapshot.paramMap.get("id");
    if (id == undefined || id == '') return;

    this.userService.getUser(id).subscribe({
      next: user => {
        this.user = user;
      }
    })
  }

  logout() {
    sessionStorage.setItem("id", '');
    this.goBack();
  }

  goBack() {
    location.href = '/';
  }

  calculateDuration(start: Date, endDate: Date | undefined): string {
    const end = endDate ? new Date(endDate) : new Date();
    const startDate = new Date(start);
    const diffMs = end.getTime() - startDate.getTime();
    
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours} ч ${minutes} мин.`;
    } else {
      return `${minutes} мин.`;
    }
  }

  calculatePrice(start: Date, endDate: Date | undefined, price_per_hour: number) {
    const end = endDate ? new Date(endDate) : new Date();
    const startDate = new Date(start);
    const diffMs = end.getTime() - startDate.getTime();
    
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    return hours * price_per_hour + minutes * price_per_hour / 60
  }

  endRent() {
    if (this.user.id == undefined) return;

    this.userService.endRent(this.user.id).subscribe({
      next: () => {
        if (this.user.id == undefined) return;
        this.userService.getUser(this.user.id).subscribe({
          next: user => {
            this.user = user;
          }
        })
      }
    })
  }

  repeatRide(transport_id: number) {
    if (!this.user.id) return;
    
    this.transportService.rent(transport_id, this.user.id).subscribe({
      next: () => {
        if (this.user.id == undefined) return;

        this.userService.getUser(this.user.id).subscribe({
          next: user => {
            this.user = user;
          }
        })
      },
      error: () => {
        alert("Не удалось повторить!")
      }
    })
  }

}
