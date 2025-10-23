import { Component } from '@angular/core';
import { User } from '../../../models/User';
import { UserService } from '../../../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { DatePipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [NgIf, NgFor, DatePipe],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css'
})
export class UserCardComponent {

  user!: User;

  constructor(private userService: UserService, private route: ActivatedRoute) {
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
  const diffMs = end.getTime() - start.getTime();
  
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}ч ${minutes}м`;
  } else {
    return `${minutes}м`;
  }
}

}
