import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/book-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  selector: 'app-book-list',
  standalone: true,
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
  imports: [CommonModule, SearchBar]
})
export class BookList implements OnInit {
    allBooks: any[] = [];
    booksList: any[] = [];
    noBooksFound: boolean = false;

  constructor(
    private bookService: BookService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.bookService.getBooks().subscribe((data: any) => {
      this.allBooks = data.works;
      this.booksList = [...this.allBooks];
    });
  }

  goToDetails(book: any) {
    const id = book.key.split('/').pop();
    this.router.navigate(['/book', id]);
  }

  goToHome() {
    this.titleSearchTerm = '';
    this.yearSearchTerm = '';
    this.booksList = [...this.allBooks];
    this.noBooksFound = false;
  }

  onSearchTitle(searchTerm: string) {
    this.titleSearchTerm = searchTerm;
    this.filterBooks(this.titleSearchTerm, this.yearSearchTerm);
  }

  onSearchYear(searchTerm: string) {
    this.yearSearchTerm = searchTerm;
    this.filterBooks(this.titleSearchTerm, this.yearSearchTerm);
  }

  private titleSearchTerm: string = '';
  private yearSearchTerm: string = '';

  private filterBooks(titleTerm: string, yearTerm: string) {
    this.booksList = this.allBooks.filter(book => {
      const titleMatch = !titleTerm ||
        book.title.toLowerCase().startsWith(titleTerm.toLowerCase());

      const yearMatch = !yearTerm ||
        (book.first_publish_year && book.first_publish_year.toString().startsWith(yearTerm));

      return titleMatch && yearMatch;
    });

    this.noBooksFound = this.booksList.length === 0 && (titleTerm.length > 0 || yearTerm.length > 0);
  }

}
