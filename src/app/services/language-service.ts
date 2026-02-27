import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {

  selectedLang = 'en';
  labels: any = {};

  constructor(private http: HttpClient) { }

  loadLabels(lang: string) {
    this.selectedLang = lang;
    this.http.get(`assets/resource-bundle/BVMarkScreenLabelResource_${lang}.json`)
      .subscribe({
        next: (res) => {
          console.log("labels:", res);
          this.labels = res;
          //window.scrollTo(0, 500);

          // setTimeout(() => {
          //   const section = document.querySelector('.columns') as HTMLElement;
          //   const header = document.querySelector('header') as HTMLElement;

          //   if (section) {
          //     section.scrollIntoView({ behavior: 'auto' });

          //     const offset = header?.offsetHeight || 0;
          //     window.scrollBy(0, -115);
          //   }
          // }, 0);

        },
        error: (err) => console.error("Error in loading label", err)
      });
  }

}
