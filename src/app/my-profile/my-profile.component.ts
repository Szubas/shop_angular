import { Component } from '@angular/core';
import { AddModalComponent } from './add-modal/add-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from '../Auth/auth.service';

@Component({
  selector: 'app-my-profile',
  templateUrl: 'my-profile.component.html',
  styleUrls: ['my-profile.component.scss'],
})
export class MyProfileComponent {
  admin: boolean = false

  constructor(public dialog: MatDialog, private authService: AuthService) {}

  async openQueryModal(): Promise<string> {
    const dialogRef = this.dialog.open(AddModalComponent, {
      width: '400px',
    });

    const result = await dialogRef.afterClosed().toPromise();

    return result;
  }

  ngOnInit() {
    this.authService.getAdmin().then(admin => {
      this.admin = admin;
    });
  }

  onAccountDelete(){
    this.authService.deleteLoggedUser();
  }

  onAccountDeactive(){
    let email = localStorage.getItem("user")!
    this.authService.setUserDeactive(email)
    this.authService.clearState()
  }

}
