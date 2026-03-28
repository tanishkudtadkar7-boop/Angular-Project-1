import { Component } from '@angular/core';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-result',
  imports: [CommonModule, Header],
  templateUrl: './result.html',
  styleUrl: './result.css',
})
export class Result {

}
