import { Component } from '@angular/core';
import { User } from '../../../models/User';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [NgIf, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  user: User = {login: '', password: '', phone: ''}

  constructor(private userService: UserService) {
  }

  onSubmit() {
    this.userService.saveUser(this.user).subscribe({
      next: id => {
        sessionStorage.setItem('id', id.id.toString())
        location.href = `/`;
      },
      error: () => {
        alert('Упс, что-то пошло не так...');
      }
    })
  }

}
