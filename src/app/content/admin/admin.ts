import { Component } from '@angular/core';
import { Contentservice } from '../contentservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'admin',
  imports: [FormsModule, CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class Admin {
  users: any[] = [];
  usersLoading: boolean = true;
  courses: any[] = [];
  coursesLoading: boolean = true;
  accountTypes: AccountType[] = ['scholar', 'tutor', 'admin'];
  newUser: NewUser = {username: '', email: '', password: '', accountType: 'scholar'};
  newCourse: NewCourse = {subjectname: '', description: '', ownerid: undefined};
  showAddUserForm: boolean = false;
  showAddCourseForm: boolean = false;

  constructor(
    private contentService: Contentservice
  ) { }

  ngOnInit() {
    this.loadUsers();
    this.loadCourses();
  }

  loadUsers() {
    this.usersLoading = true;
    this.contentService.getUsers().subscribe((response) => {
        this.users = response.Data || [];
        this.usersLoading = false;
      },
      (error) => {
        console.error('Error fetching users:', error);
        this.usersLoading = false;
      }
    );
  }

  loadCourses() {
    this.coursesLoading = true;
    this.contentService.getSubjects().subscribe((response) => {
        this.courses = response.Data || [];
        this.coursesLoading = false;
      },
      (error) => {
        console.error('Error fetching courses:', error);
        this.coursesLoading = false;
      }
    );
  }

  addUser() {
    // Logic to add a new user
  }

  addCourse() {
    // Logic to add a new course
  }

}


type AccountType = 'scholar' | 'tutor' | 'admin';
interface NewUser {
  username: string;
  email: string;
  password: string;
  accountType: AccountType;
}
interface NewCourse {
  subjectname: string;
  description: string;
  ownerid?: number;
}