import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AddItem, ItemsService } from 'src/app/items/items.service';

@Component({
  selector: 'add-modal',
  templateUrl: 'add-modal.component.html',
  styleUrls: ['add-modal.component.scss']
})
export class AddModalComponent {
    title = new FormControl('')
    category = new FormControl('')
    price = new FormControl(null)
    description = new FormControl('')
    image = new FormControl()
    addForm = new FormGroup({
        "title": this.title,
        "category": this.category,
        "price": this.price,
        "description": this.description,
        "image": this.image
    })
    item!: AddItem

    
  constructor(private itemsService: ItemsService) {}

  uploadFile = (files: FileList | null) => {
    if (files == null) return;
    if (files.length === 0) {
      return;
    }
    this.image.setValue(<File>files[0])
  }

  onSubmit(){
    this.item = {
        title: this.title.value!,
        category: this.category.value!,
        price: this.price.value!,
        description: this.description.value!,
        img: this.image.value!
    }
    console.log(this.item)
    this.itemsService.addItem(this.item);
  }
}
