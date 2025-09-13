import { Component, Input } from '@angular/core';
import { Item } from 'src/app/items/items.service';

@Component({
  selector: 'app-category-items',
  templateUrl: 'category-items.component.html',
  styleUrls: ['category-items.component.scss'],
})
export class CategoryItemsComponent {
  @Input() category!: string;
  @Input() items!: Item[];
}
