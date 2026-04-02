import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BannersComponent } from './banners.component';
import { BannersStore } from '@dashboard/shared/data-access';
import { signal } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('BannersComponent', () => {
    let component: BannersComponent;
    let fixture: ComponentFixture<BannersComponent>;
    let mockStore: any;

    beforeAll(() => {
        HTMLDialogElement.prototype.showModal = jest.fn();
        HTMLDialogElement.prototype.close = jest.fn();
    });

    beforeEach(async () => {
        mockStore = {
            banners: signal([]),
            sortedBanners: signal([]),
            activeBannersCount: signal(0),
            isLoading: signal(false),
            isPublishing: signal(false),
            error: signal(null),
            publishSuccessMessage: signal(null),

            loadBanners: jest.fn(),
            addBanner: jest.fn(),
            removeBanner: jest.fn(),
            publishOrder: jest.fn(),
        };

        await TestBed.configureTestingModule({
            imports: [BannersComponent, NoopAnimationsModule],
            providers: [
                { provide: BannersStore, useValue: mockStore }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(BannersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should call loadBanners if banners list is empty on init', () => {
        expect(mockStore.loadBanners).toHaveBeenCalled();
    });

    it('should open modal and reset form when openModal is called', () => {
        const showModalSpy = jest.spyOn(HTMLDialogElement.prototype, 'showModal');
        component.openModal();
        expect(component.bannerForm.value.isActive).toBe(true);
        expect(showModalSpy).toHaveBeenCalled();
    });

    it('should call addBanner in store with valid form data', () => {
        component.bannerForm.patchValue({
            title: 'Test Promo',
            imageUrl: 'https://test.com/img.jpg',
            targetUrl: '/test',
            isActive: true
        });

        component.onAddBanner();

        expect(mockStore.addBanner).toHaveBeenCalledWith({
            title: 'Test Promo',
            imageUrl: 'https://test.com/img.jpg',
            targetUrl: '/test',
            isActive: true
        });
    });
});