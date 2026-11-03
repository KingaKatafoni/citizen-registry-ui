import {Routes} from '@angular/router';
import {CitizenList} from './citizen-list/citizen-list';
import {CitizenDetail} from './citizen-detail/citizen-detail';
import {CitizenForm} from './citizen-form/citizen-form';
import {Login} from './login/login';

export const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch: 'full'},
  {path: 'login', component: Login},
  {path: 'citizens', component: CitizenList},
  {path: 'citizens/new', component: CitizenForm},
  {path: 'citizens/:id', component: CitizenDetail},
];
