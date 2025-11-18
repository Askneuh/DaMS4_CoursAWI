import { Routes } from '@angular/router';
import { StudentList } from './components/student-list/student-list';
import { Counter } from './components/counter/counter';
import { About } from './components/about/about';
import { Home } from './components/home/home';
import { LogViewer } from './components/log-viewer/log-viewer';
import { NotFond } from './components/not-fond/not-fond';
import { StudentDetails } from './components/student-details/student-details';
import { authGuard } from './utils/authGuard';
import { PostListComponent } from './components/post-list-component/post-list-component';

export const routes: Routes = [
    
    {path: 'counter', component: Counter, title: 'Compteur'},
    {path: 'about', component: About, title: 'About'},
    {path: 'liste', component: StudentList, title: 'Liste des étudiants'},
    {path:'log', component:LogViewer, canActivate: [authGuard], title: 'Logs'},
    {path:'students/:id', component: StudentDetails, title: 'Détail student'},
    {path:'listeuh', redirectTo: 'liste', pathMatch: 'full'},
    {path:'posts', component: PostListComponent, title: 'Posts'},
    {path: '', component: Home, title: 'Home'},
    {path: '**', component: NotFond, title: '404 Page Not Found' }
];
