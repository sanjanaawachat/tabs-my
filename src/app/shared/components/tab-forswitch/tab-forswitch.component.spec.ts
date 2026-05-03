import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabForswitchComponent } from './tab-forswitch.component';

describe('TabForswitchComponent', () => {
  let component: TabForswitchComponent;
  let fixture: ComponentFixture<TabForswitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TabForswitchComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TabForswitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
