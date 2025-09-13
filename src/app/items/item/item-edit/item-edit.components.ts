import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { UpdateItem, ItemsService, Item } from '../../items.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-item-edit',
  templateUrl: 'item-edit.components.html',
  styleUrls: ['item-edit.components.scss'],
})
export class ItemEditComponent {
  item!: UpdateItem;
  title = new FormControl('');
  category = new FormControl('');
  price = new FormControl();
  description = new FormControl('');
  addForm = new FormGroup({
    title: this.title,
    category: this.category,
    price: this.price,
    description: this.description,
  });

  constructor(
    private itemsService: ItemsService,
    @Inject(MAT_DIALOG_DATA) public id: number
  ) {}

  ngOnInit() {
    console.log(this.id);
    this.itemsService.getItemById(this.id).subscribe({
      next: (res) => {
        this.title.setValue(res.title)
        this.category.setValue(res.category)
        this.price.setValue(res.price)
        this.description.setValue(res.description)
      },
      error: (e) => console.log(e),
    });
  }

  onSubmit() {
    this.item = {
      title: this.title.value!,
      category: this.category.value!,
      price: this.price.value!,
      description: this.description.value!,
    };
    console.log(this.item);
    this.itemsService.updateItem(this.item, this.id);
  }
}
