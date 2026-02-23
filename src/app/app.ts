import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from './ui/navbar/navbar';
import { Apiservice } from './apiservice';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  protected readonly title = signal('nest');
  products: any[] = [];

  constructor(private apiservice: Apiservice) {}

  ngOnInit() {
    this.apiservice.getproducts().subscribe((result: any) => {
      this.products = result;
    });
  }
}
