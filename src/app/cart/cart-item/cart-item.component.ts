import { Component, Input } from "@angular/core";
import { CartItem, CartService } from "../cart.service";



@Component({
    selector: 'app-cart-item',
    styleUrls: ['cart-item.component.scss'],
    templateUrl: 'cart-item.component.html'
})
export class CartItemComponent {
    @Input() cartItem!: CartItem

    constructor(private cartService: CartService){}

    onRemove(){
        this.cartService.remFromCart(this.cartItem)
    }

    onRemoveOne(){
        this.cartService.remOne(this.cartItem)
        this.cartItem.count -= 1
        if(this.cartItem.count === 0){
            this.onRemove()
        }
    }
}
