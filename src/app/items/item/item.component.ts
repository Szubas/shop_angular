import { Component, Input } from '@angular/core';
import { Item } from '../items.service';
import { CartService } from 'src/app/cart/cart.service';
import { AuthService } from 'src/app/Auth/auth.service';

@Component({
  selector: 'item-card',
  templateUrl: 'item.component.html',
  styleUrls: ['item.component.scss']
})
export class ItemComponent {
  @Input() item!: Item
  imgUrl?: string
  activeUser?: number
  constructor(private cartService: CartService, private authService: AuthService){}

  ngOnInit() {
    this.imgUrl = `http://localhost:5185/image/${this.item.img}`
  }

  async onBuyClick() {
    this.activeUser = await this.authService.getActiveUser()
    this.cartService.addToCart(this.item.id, this.activeUser!)
  }
}
