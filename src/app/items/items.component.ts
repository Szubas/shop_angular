import { Component, inject } from '@angular/core';
import { Item, ItemsService } from './items.service';

@Component({
  selector: 'items-list',
  templateUrl: 'items.component.html',
  styleUrls: ['./items.component.scss'],
})
export class ItemsComponent {
  items: Item[] = [];

  constructor(private itemsService: ItemsService) {}

  ngOnInit() {
    this.itemsService.getAllItems().subscribe((items) => {
      this.items = items;
    });
  }
}
