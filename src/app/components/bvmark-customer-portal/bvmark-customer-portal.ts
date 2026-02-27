import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, Renderer2, ViewEncapsulation } from '@angular/core';
import { Header } from "../header/header";
import { LanguageService } from '../../services/language-service';
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-bvmark-customer-portal',
  imports: [],
  templateUrl: './bvmark-customer-portal.html',
  //encapsulation :ViewEncapsulation.ShadowDom
})
export class BvmarkCustomerPortal {
  
  constructor(public langService:LanguageService){
    this.langService.loadLabels(this.langService.selectedLang)
  }
  
updateSelectedLocale1(event: any){
  const val = event.innerHTML.trim();
   this.langService.loadLabels(val);
}


}
