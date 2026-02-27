import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BvmarkCustomerPortal } from './components/bvmark-customer-portal/bvmark-customer-portal';
import { Header } from "./components/header/header";
import { Footer } from "./components/footer/footer";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular_qrcode');
}
