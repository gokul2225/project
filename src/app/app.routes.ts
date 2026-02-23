import { Routes } from '@angular/router';
import { Product } from './ui/product/product';
import { Singleview } from './ui/singleview/singleview';
import { Carousel } from './ui/carousel/carousel';
import { Cloud } from './ui/cloud/cloud';
import { Cyber } from './ui/cyber/cyber';
import { Data } from './ui/data/data';
import { About } from './ui/about/about';
import { Contact } from './ui/contact/contact';

export const routes: Routes = [
  { path: '', component: Carousel },
  { path: 'products', component: Product },
  { path: 'singleview/:titleid', component: Singleview },
  { path: 'cloud', component: Cloud },
  { path: 'cyber', component: Cyber },
  { path: 'data', component: Data },
  { path: 'about', component: About },
  { path: 'contact', component: Contact }
];