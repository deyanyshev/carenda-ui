import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

  userLogin: string = '';
  userPassword: string = '';

  constructor(private userService: UserService) {
  }
  

  onSubmit() {
    this.userService.authUser({login: this.userLogin, password: this.userPassword}).subscribe({
      next: id => {
        sessionStorage.setItem('id', id.id.toString());
        location.href = `/`;
      },
      error: () => {
        alert('Логин или пароль неверный!');
      }
    })
  }

}
