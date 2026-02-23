import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  products:any[]=[];
  books:any[]=[];
  searchQuery:string='';
  selectedProduct: any = null;
  selectedBook: any = null;
  showBooks: boolean = false;
  
  constructor(private apiservice:Apiservice) {}
  
  ngOnInit(){
    this.apiservice.getproducts().subscribe((result:any)=>{
      console.log(result);
      this.products=result;
    });
    // Load popular books by default
    this.searchQuery = 'fiction';
    this.searchBooks();
    this.showBooks = true;
  }

  viewDetails(product: any) {
    this.selectedProduct = product;
  }

  closeModal() {
    this.selectedProduct = null;
  }

  getStars(rate: number): any[] {
    return new Array(Math.floor(rate));
  }

  searchBooks() {
    if (this.searchQuery.trim()) {
      this.apiservice.searchbooks(this.searchQuery).subscribe((result: any) => {
        this.books = result.docs || [];
        this.showBooks = true;
      });
    }
  }

  viewBookDetails(book: any) {
    this.selectedBook = book;
  }

  closeBookModal() {
    this.selectedBook = null;
  }

  getBookCover(key: string): string {
    if (key) {
      const bookId = key.split('/').pop();
      return `https://covers.openlibrary.org/b/olid/${bookId}-M.jpg`;
    }
    return 'https://via.placeholder.com/150';
  }

  toggleView() {
    this.showBooks = !this.showBooks;
    this.searchQuery = '';
  }
}