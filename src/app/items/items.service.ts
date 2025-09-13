import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../Auth/auth.service';

export interface Item {
  id: number;
  title: string;
  category: string;
  price: number;
  img: string;
  description: string;
}

export interface AddItem {
  title: string;
  category: string;
  price: number;
  img: string;
  description: string;
}

export interface UpdateItem {
  title: string;
  category: string;
  price: number;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class ItemsService {
  constructor(private http: HttpClient, private authService: AuthService) {}
  token = this.authService.getToken();
  image: any;
  headers = {
    Authorization: `Bearer ${this.token}`,
  };

  getCategories() {
    return this.http.get<string[]>('http://localhost:5185/categories');
  }

  getItemsByCategory(category: string) {
    return this.http.get<Item[]>(`http://localhost:5185/category/${category}`);
  }

  getAllItems() {
    return this.http.get<Item[]>('http://localhost:5185/product');
  }

  getItemById(id: number): Observable<Item> {
    return this.http.get<Item>(`http://localhost:5185/product/${id}`);
  }

  async deleteItem(id: number) {
    return this.http
      .delete(`http://localhost:5185/product/${id}`, {
        headers: this.headers,
      })
      .subscribe({
        error: (e) => {
          console.log(e.message);
        },
      });
  }

  addItem(item: AddItem) {
    let formData: FormData = new FormData();
    formData.append('title', item.title);
    formData.append('category', item.category);
    formData.append('price', item.price.toString());
    formData.append('description', item.description);
    formData.append('img', item.img);
    this.http
      .post('http://localhost:5185/product', formData, {
        headers: this.headers,
      })
      .subscribe({
        next: (res) => {
          console.log(`${res} added`);
        },
        error: (e) => {
          console.log(e.message);
        },
      });
  }

  updateItem(item: UpdateItem, id: number) {
    let data = {
      title: item.title,
      category: item.category,
      price: item.price,
      description: item.description
    };
    this.http
      .put(`http://localhost:5185/product/${id}`, data, {
        headers: this.headers,
      })
      .subscribe({
        next: (res) => {
          console.log(`${res} added`);
        },
        error: (e) => {
          console.log(e.message);
        },
      });
  }
}
