import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {


  title: string = '';
  year: string = '';

  @Output() searchTitle = new EventEmitter<string>();
  @Output() searchYear = new EventEmitter<string>();

  onTitleChange() {
    this.searchTitle.emit(this.title);
  }

  onYearChange() {
    this.searchYear.emit(this.year);
  }

  onSearchTitle() {
    this.searchTitle.emit(this.title);
  }

  onSearchYear() {
    this.searchYear.emit(this.year);
  }
}
