import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book-service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetails implements OnInit {
  bookId!: string;
  book: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') || '';
    this.bookService.getBookById(this.bookId).subscribe(data => {
      this.book = data;
    });
  }

  goToHome() {
    this.router.navigate(['/']);
  }
}
