import { Component, ElementRef, Renderer2 } from '@angular/core';
import { LanguageService } from '../../services/language-service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  //styleUrl: './header.css',
})
export class Header {
  constructor(public langService: LanguageService, private renderer: Renderer2, private el: ElementRef) {
  }

  updateSelectedLocale1(event: any) {
    const val = event.innerHTML.trim();
    const list = this.el.nativeElement.querySelector('.site-lang--list');
    this.renderer.setStyle(list, 'display', 'none');
    this.langService.selectedLang = val;
    const wrapper = this.el.nativeElement.querySelector('#block-languageswitcher');
    this.renderer.removeClass(wrapper, 'expanded');
    this.langService.loadLabels(val);
  }

  isOpen = false;
  openLangDropdown() {
    this.isOpen = !this.isOpen;

    const list = this.el.nativeElement.querySelector('.site-lang--list');
    const wrapper = this.el.nativeElement.querySelector('#block-languageswitcher');

    if (this.isOpen) {
      this.renderer.setStyle(list, 'display', 'block');
      this.renderer.addClass(wrapper, 'expanded');
    } else {
      this.renderer.setStyle(list, 'display', 'none');
      this.renderer.removeClass(wrapper, 'expanded');
    }
    if (window.innerWidth < 991) {
      const links = this.el.nativeElement.querySelectorAll('.site-lang--list li a');
      links.forEach((el: HTMLElement) => {
        el.style.fontSize = `calc(18.8px + 3.2 * (100vw - 960px) / 320)`;
      });
    }
  }

  scrollToSection() {
    console.log("scrollToSection called")
    const element = document.getElementById('whatsbvmark');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      })
    }

  }

}
