import { Injectable } from '@angular/core';
import { Item, ItemsService } from '../items/items.service';
import { HttpClient } from '@angular/common/http';

export interface DbCartItem {
  product: number;
  user: number;
  count: number;
}

export interface CartItem {
  id: number;
  title: string;
  category: string;
  price: number;
  img: string;
  description: string;
  count: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems: CartItem[] = [];
  cartItem: DbCartItem[] = [];
  counter!: number;
  constructor(private http: HttpClient, private itemsService: ItemsService) {}

  readCart(user: number) {
    this.cartItems = []
    this.http
      .get<DbCartItem[]>(`http://localhost:5185/cart/${user}`)
      .subscribe((cart) => {
        this.cartItem = cart;
        cart.forEach((c) => {
          this.itemsService.getItemById(c.product).subscribe((item) => {
            this.cartItems.push({
              id: item.id,
              title: item.title,
              category: item.category,
              price: item.price,
              img: item.img,
              description: item.description,
              count: c.count,
            });
          });
        });
      });
    return this.cartItems;
  }

  addToCart(item: number, user: number) {
    const itemID = item;
    const userID = user;
    this.http
      .post<DbCartItem>(`http://localhost:5185/cart`, {
        Product: itemID,
        User: userID,
      })
      .subscribe({
        error: (e) => {
          console.log(e.message);
        },
      });
  }

  async remFromCart(item: Item) {
    let cartIndex = this.cartItems.findIndex(
      (cartItem) => cartItem.id === item.id
    );
    let index!: number;
    this.http.get<Item>(`http://localhost:5185/title/${item.title}`).subscribe({
      next: (res) => {
        index = res.id;
        this.http.delete(`http://localhost:5185/cart/${index}`).subscribe({
          next: (_res) => {
            this.cartItems.splice(cartIndex, 1);
          },
          error: (e) => console.log(e.message),
        });
      },
      error: (e) => {
        console.log(e.message);
      },
    });
  }

  async remOne(item: Item) {
    let index!: number;

    this.http.get<Item>(`http://localhost:5185/title/${item.title}`).subscribe({
      next: (res) => {
        index = res.id;
        this.http.put(`http://localhost:5185/cart/${index}`, '').subscribe({
          error: (e) => console.log(e.message),
        });
      },
      error: (e) => {
        console.log(e.message);
      },
    });
  }

  clearCart() {
    this.cartItems.forEach((c) => {
      this.remFromCart(c);
    });
    this.cartItems = [];
  }
}
