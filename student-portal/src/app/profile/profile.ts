import { Component } from '@angular/core';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, Header],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

}
