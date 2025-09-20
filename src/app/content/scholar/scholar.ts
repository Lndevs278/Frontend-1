import { Component, OnInit } from '@angular/core';
import { Contentservice } from '../contentservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'scholar',
  imports: [CommonModule],
  templateUrl: './scholar.html',
  styleUrl: './scholar.scss'
})
export class Scholar implements OnInit {
  subjects: Subject[] = [];
  isLoading: boolean = true;

  constructor(
    private contentService: Contentservice
  ) {}

  ngOnInit() {
    this.contentService.getSubjects().subscribe(response => {
      this.subjects = response.Data || [];
      console.log(this.subjects);
      this.isLoading = false;
    }, error => {
      console.error('Error fetching subjects:', error);
      this.isLoading = false;
    });
  }
}

interface Subject {
  subjectid: number;
  subjectname: string;
  description: string;
  status: number;
}
