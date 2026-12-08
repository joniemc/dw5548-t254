import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-posts',
  imports: [CommonModule],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss'
})
export class PostsComponent implements OnInit {
  posts: any[] = [];
  errorMessage: string = '';
  isLoading: boolean = false;

  pageSize: number = 10;
  currentPage: number = 1;

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.postService.getPosts().subscribe({
      next: (response) => {
        this.posts = response.data;
        this.currentPage = 1;
        this.isLoading = false;
      },
      error: (error) => {
        if (error.status === 401) {
          this.errorMessage = error.error?.message || 'No autorizado para consumir este recurso.';
        } else {
          this.errorMessage = error.error?.message || 'No fue posible cargar los posts.';
        }

        this.isLoading = false;
      }
    });
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.posts.length / this.pageSize));
  }

  get pagedPosts(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.posts.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }

    this.currentPage = page;
  }

  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }
}
