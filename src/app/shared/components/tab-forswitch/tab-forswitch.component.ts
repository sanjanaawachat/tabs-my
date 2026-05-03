import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab-forswitch',
  templateUrl: './tab-forswitch.component.html',
  styleUrls: ['./tab-forswitch.component.scss']
})
export class TabForswitchComponent implements OnInit {
selectedSkill:string='html';
tabs = [
  { skillframework: 'html', content: 'HTML is markup language' },
  { skillframework: 'css', content: 'CSS is styling language' },
  { skillframework: 'angular', content: 'Angular is framework' }
];



ontabchange(skill: string) {
  this.selectedSkill = skill;
}


  constructor() { }

  ngOnInit(): void {
  }



}