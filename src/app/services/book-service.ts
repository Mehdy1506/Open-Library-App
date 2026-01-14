import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BookService {

    constructor(private http: HttpClient) {}

  
  getBooks(): Observable<any> {
    return this.http.get(`${environment.API_SUBJECTS}/computers.json`);
  }

 
  getBookById(id: string): Observable<any> {
    return this.http.get(`${environment.API_WORKS}/${id}.json`);
  }

  
  searchByTitle(title: string): Observable<any> {
    return this.http.get(
      `https://openlibrary.org/search.json?title=${title}`
    );
  }

  
  searchByYear(year: number): Observable<any> {
    return this.http.get(
      `https://openlibrary.org/search.json?first_publish_year=${year}`
    );
  }

  // Wishlist management
  private wishlist: any[] = [];

  addToWishlist(book: any): void {
    if (!this.isInWishlist(book)) {
      this.wishlist.push(book);
      this.saveWishlistToStorage();
    }
  }

  removeFromWishlist(book: any): void {
    this.wishlist = this.wishlist.filter(b => b.key !== book.key);
    this.saveWishlistToStorage();
  }

  getWishlist(): any[] {
    this.loadWishlistFromStorage();
    return this.wishlist;
  }

  isInWishlist(book: any): boolean {
    return this.wishlist.some(b => b.key === book.key);
  }

  private saveWishlistToStorage(): void {
    localStorage.setItem('bookWishlist', JSON.stringify(this.wishlist));
  }

  private loadWishlistFromStorage(): void {
    const stored = localStorage.getItem('bookWishlist');
    if (stored) {
      this.wishlist = JSON.parse(stored);
    }
  }

}
