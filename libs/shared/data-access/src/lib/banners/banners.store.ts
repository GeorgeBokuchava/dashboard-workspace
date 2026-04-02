import { inject, computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, pipe, switchMap, tap } from 'rxjs';
import { moveItemInArray } from '@angular/cdk/drag-drop';
import { Banner, BannersState } from './banners.models';
import { BannersService } from './banners.service';

const initialState: BannersState = {
  banners: [],
  isLoading: false,
  isPublishing: false,
  error: null,
  publishSuccessMessage: null,
};

export const BannersStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ banners }) => ({
    sortedBanners: computed(() => [...banners()].sort((a, b) => a.displayOrder - b.displayOrder)),
    activeBannersCount: computed(() => banners().filter(b => b.isActive).length)
  })),
  withMethods((store, bannersService = inject(BannersService)) => ({
    reorderBanners(previousIndex: number, currentIndex: number): void {
      const currentBanners = [...store.sortedBanners()];
      moveItemInArray(currentBanners, previousIndex, currentIndex);

      const updatedBanners = currentBanners.map((banner, index) => ({
        ...banner,
        displayOrder: index
      }));

      patchState(store, { banners: updatedBanners, publishSuccessMessage: null });
    },

    toggleBannerStatus(id: string): void {
      const updated = store.banners().map(b => b.id === id ? { ...b, isActive: !b.isActive } : b);
      patchState(store, { banners: updated, publishSuccessMessage: null });
    },

    removeBanner(id: string): void {
      patchState(store, {
        banners: store.banners().filter(b => b.id !== id),
        publishSuccessMessage: null
      });
    },

    addBanner(banner: Omit<Banner, 'id' | 'displayOrder'>): void {
      const newBanner: Banner = {
        ...banner,
        id: crypto.randomUUID(),
        displayOrder: store.banners().length
      };
      patchState(store, { banners: [...store.banners(), newBanner], publishSuccessMessage: null });
    },

    clearMessages(): void {
      patchState(store, { error: null, publishSuccessMessage: null });
    },

    loadBanners: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap(() => bannersService.getBanners().pipe(
          tap((banners) => patchState(store, { banners, isLoading: false })),
          catchError((error) => {
            patchState(store, { error: error.message, isLoading: false });
            return [];
          })
        ))
      )
    ),

    publishOrder: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isPublishing: true, error: null, publishSuccessMessage: null })),
        switchMap(() => bannersService.publishOrder(store.banners()).pipe(
          tap(() => {
            patchState(store, {
              isPublishing: false,
              publishSuccessMessage: 'Banner order published successfully!'
            });
            setTimeout(() => patchState(store, { publishSuccessMessage: null }), 3000);
          }),
          catchError((error) => {
            patchState(store, { error: error.message, isPublishing: false });
            setTimeout(() => patchState(store, { error: null }), 4000);
            return [];
          })
        ))
      )
    )
  }))
);