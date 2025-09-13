import { Component } from "@angular/core";
import { CartItem, CartService } from "./cart.service";
import { AuthService } from "../Auth/auth.service";

@Component({
    selector: "app-cart",
    templateUrl: "cart.component.html",
    styleUrls: ['cart.component.scss']
})
export class CartComponent {
    cartItems: CartItem[] = []
    activeUser?: number
    constructor(private cartService: CartService, private authService: AuthService) {}

    async ngOnInit() {
        this.activeUser = await this.authService.getActiveUser()
        this.cartItems = this.cartService.readCart(this.activeUser!)
    }

    onCartClear() {
        this.cartItems = []    
        this.cartService.clearCart()
    }
}
