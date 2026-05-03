import { Component, ContentChild, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab-for',
  templateUrl: './tab-for.component.html',
  styleUrls: ['./tab-for.component.scss']
})
export class TabForComponent implements OnInit {

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
 
tabs: string[] = ['html', 'css', 'javascript', 'bootstrap', 'git', 'angular'];

selectedTab: string = 'html';

tabContent: any = {
  html: 'HTML content here...',
  css: 'CSS content here...',
  javascript: 'JavaScript content here...',
  bootstrap: 'Bootstrap content here...',
  git: 'Git content here...',
  angular: 'Angular content here...'
};

selectTab(tab: string) {
  this.selectedTab = tab;
}




}