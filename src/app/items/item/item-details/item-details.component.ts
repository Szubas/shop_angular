import { Component } from '@angular/core';
import { Item, ItemsService } from '../../items.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from 'src/app/cart/cart.service';
import { AuthService } from 'src/app/Auth/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { ItemEditComponent } from '../item-edit/item-edit.components';

@Component({
  selector: 'app-item-details',
  templateUrl: 'item-details.component.html',
  styleUrls: ['item-details.component.scss'],
})
export class ItemDetailsComponent {
  admin: boolean = false;
  id = parseInt(this.route.snapshot.paramMap.get('id')!);
  activeUser?: number;
  item: Item = {
    id: this.id,
    title: '',
    category: '',
    price: 0,
    img: '',
    description: '',
  };
  categories: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private itemsService: ItemsService,
    private router: Router,
    private cartService: CartService,
    private authService: AuthService,
    public dialog: MatDialog
  ) {}

  async openQueryModal() {
    const dialogRef = this.dialog.open(ItemEditComponent, {
      width: '400px',
      data: this.id,
    });

    const result = await dialogRef
      .afterClosed()
      .toPromise()
      .then(() => {
        this.loadItem();
      });

    return result;
  }

  loadItem() {
    this.itemsService
      .getItemById(this.id)
      .subscribe((item) => (this.item = item));
  }

  ngOnInit() {
    this.loadItem();
    this.authService.getAdmin().then((admin) => {
      this.admin = admin;
      console.log(this.admin);
    });
  }

  async onBuyClick() {
    this.activeUser = await this.authService.getActiveUser();
    this.cartService.addToCart(this.id, this.activeUser!);
  }

  onDelete() {
    console.log(this.id);
    this.itemsService.deleteItem(this.id);
    this.router.navigate([`/`]);
  }
}
