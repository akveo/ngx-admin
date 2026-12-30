/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NbDialogService, NbMediaBreakpointsService, NbThemeService } from '@nebular/theme';
import { BehaviorSubject } from 'rxjs';

import { DescriptionsService } from '../../@core/data/service/descriptions.service';
import { FreeBannerSectionComponent } from './free-banner-section/free-banner-section.component';
import { MainInfoSectionComponent } from './main-info-section/main-info-section.component';
import { NgxLandingSectionsContainerComponent } from './sections-container/ngx-landing-sections-container.component';

describe('Landing page image links', () => {
  const breakpoint = new BehaviorSubject([null, { width: 768 }]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FreeBannerSectionComponent, MainInfoSectionComponent, NgxLandingSectionsContainerComponent],
      providers: [
        DescriptionsService,
        { provide: NbThemeService, useValue: { onMediaQueryChange: () => breakpoint } },
        { provide: NbMediaBreakpointsService, useValue: { getBreakpointsMap: () => ({ md: 768, sm: 576 }) } },
        { provide: NbDialogService, useValue: {} },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  it('names the two linked banners by destination', () => {
    const fixture = TestBed.createComponent(NgxLandingSectionsContainerComponent);
    fixture.detectChanges();
    const banners = fixture.nativeElement.querySelectorAll('ngx-free-banner-section a img');
    expect(banners.length).toBe(2);
    expect(banners[0].alt).toContain('Fleet Management');
    expect(banners[1].alt).toContain('UI Bakery');
  });

  it('removes the demo image link from the tab order when its image disappears', () => {
    const fixture = TestBed.createComponent(MainInfoSectionComponent);
    breakpoint.next([null, { width: 768 }]);
    fixture.detectChanges();
    const root = fixture.nativeElement;
    expect(root.querySelector('.hero-image-link img').alt).toContain('demo');

    breakpoint.next([null, { width: 576 }]);
    fixture.detectChanges();
    expect(root.querySelector('.hero-image-link')).toBeNull();
    expect(root.querySelector('a.btn-demo')).toBeTruthy();
  });
});
