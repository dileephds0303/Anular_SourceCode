import { Routes } from '@angular/router';
import { BvmarkCustomerPortal } from './components/bvmark-customer-portal/bvmark-customer-portal';

export const routes: Routes = [
    {
        path: 'bvMarkCustomerPortal',component: BvmarkCustomerPortal
    },
    {
        path: '', redirectTo: '/bvMarkCustomerPortal', pathMatch: 'full'
    },
    {
        path: '**', redirectTo: '/bvMarkCustomerPortal', pathMatch: 'full'
    }
];
