import { Component } from '@angular/core';
import { Item, ItemsService } from '../items/items.service';

@Component({
  selector: 'app-categories',
  templateUrl: 'categories.component.html',
  styleUrls: ['categories.component.scss'],
})
export class CategoriesComponent {
  categories: string[] = [];
  items: Item[] = []
  constructor(private itemsService: ItemsService) {}
  choosedCategoryName: string = ""

  ngOnInit() {
    this.itemsService.getCategories().subscribe((categories) => {
      this.categories = categories;
    });
  }

  onCategoryBtnClick(category: string) {
    this.choosedCategoryName = category
    this.itemsService.getItemsByCategory(this.choosedCategoryName).subscribe((items) => {
      this.items = items;
    });
  }

}
