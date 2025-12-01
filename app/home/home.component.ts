import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  featuredPets = [
    {
      empId: 'EMP001',
      name: 'Bella',
      type: 'Dog',
      img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a'
    },
    {
      empId: 'EMP002',
      name: 'Milo',
      type: 'Cat',
      img: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131'
    },
    {
      empId: 'EMP003',
      name: 'Coco',
      type: 'Dog',
      img: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a'
    }
  ];
}
