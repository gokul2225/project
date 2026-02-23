import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http: HttpClient) {}
  getproducts() {
    return this.http.get('https://dummyjson.com/products');
  }
  getsingleproduct(id: string) {
    return this.http.get('https://dummyjson.com/products/' + id);
  }
  
  // OpenLibrary API methods
  searchbooks(title: string) {
    return this.http.get('https://openlibrary.org/search.json?title=' + encodeURIComponent(title));
  }
  
  getbook(workid: string) {
    return this.http.get('https://openlibrary.org/works/' + workid + '.json');
  }
  
}