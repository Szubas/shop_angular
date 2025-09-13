import { Component, ViewChild } from '@angular/core';
import { AuthService, UserDb } from '../Auth/auth.service';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-users',
  templateUrl: 'users.component.html',
  styleUrls: ['users.component.scss'],
})
export class UsersComponent {
  users!: UserDb[];
  filteredUsers: UserDb[] = [];
  editMode: boolean = false;
  filterValue: string = '';

  displayedColumns: string[] = [
    'email',
    'name',
    'lastname',
    'role',
    'isactive',
    'delete',
  ];

  dataSource = new MatTableDataSource<UserDb>(this.filteredUsers);
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private authService: AuthService) {}

  onToggleBtn(state: boolean, user: UserDb) {
    console.log(state, user.email);
    if (state) {
      this.authService.setUserActive(user.email);
    } else {
      this.authService.setUserDeactive(user.email);
    }

    this.users.forEach((element) => {
      if (element.email === user.email) {
        element.isactive = state;
      }
    });
  }

  onDelete(user: UserDb) {
    this.authService.deleteUser(user.email);
    this.users = this.users.filter((u) => u !== user);
    this.applyFilter(this.filterValue);
  }

  ngOnInit() {
    this.refreshUsers();
    this.applyFilter('');
  }

  onEditMode() {
    this.editMode = !this.editMode;
  }

  private refreshUsers() {
    this.authService
      .getAllUsers()
      .subscribe({
        next: (res) => {
          let curUser = localStorage.getItem('user');
          res = res.filter((r) => r.email !== curUser);
          this.users = res;
          this.filteredUsers = this.users;
          console.log(this.users);
        },
        error: (err) => console.log(err),
      });
  }

  filteredResults(text: string) {
    this.filterValue = text
    if (!text) {
      this.applyFilter('');
    }

    this.applyFilter(text);
  }

  private applyFilter(text: string) {
    this.filteredUsers = this.users.filter(
      user => user?.name.toLowerCase().includes(text.toLowerCase())
    );
    this.dataSource = new MatTableDataSource<UserDb>(this.filteredUsers);
    this.dataSource.sort = this.sort;
  }

  compare(a: number | string, b: number | string, isAsc: boolean) {
    return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
  }

  sortData(sort: Sort) {
    const data = this.filteredUsers.slice();
    if (!sort.active || sort.direction === '') {
      this.applyFilter(this.filterValue)
      return;
    }

    this.filteredUsers = data.sort((a, b) => {
      const isAsc = sort.direction === 'asc';
      switch (sort.active) {
        case 'name':
          return this.compare(a.name, b.name, isAsc);
        case 'email':
          return this.compare(a.email, b.email, isAsc);
        case 'lastname':
          return this.compare(a.lastname, b.lastname, isAsc);
        case 'role':
          return this.compare(a.role, b.role, isAsc);
        default:
          return 0;
      }
    });

    this.dataSource = new MatTableDataSource<UserDb>(this.filteredUsers);
    this.dataSource.sort = this.sort;
  }
}
