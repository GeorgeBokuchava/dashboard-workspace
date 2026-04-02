# Promotion & Content Management Dashboard

Enterprise-დონის Angular 21 აპლიკაცია, რომელიც აგებულია Zoneless არქიტექტურაზე, Nx Monorepo სტრუქტურასა და NgRx SignalStore-ზე.

---

## როგორ გავუშვათ პროექტი ლოკალურად

პროექტში ინტეგრირებულია მოსახერხებელი NPM სკრიპტები, რათა თავიდან ავიცილოთ გრძელი Nx ბრძანებების წერა.

1. დააინსტალირეთ დამოკიდებულებები: npm install
2. გაუშვით სამუშაო (Dev) სერვერი: npm start
3. დასაბილდად (Production-ისთვის): npm run build
4. ტესტების გასაშვებად: npm run test

 nx ბრძანებების პირდაპირ ტერმინალიდან გამოყენებისთვის, დააინსტალირეთ ის გლობალურად: npm install -g nx

##  პროექტი აგებულია Clean Architecture-ისა და Feature-Sliced Design-ის პრინციპებზე დაყრდნობით.

1. Nx Monorepo და Module Boundaries (დაცული არქიტექტურა)
კოდის ბაზა დაყოფილია ლოგიკურ მოდულებად. იმისათვის, რომ გუნდის ახალმა წევრებმა/(Junior) შეცდომით არ დაარღვიონ დამოკიდებულებების იერარქია, ჩვენ ვიყენებთ Nx ESLint Tags-ს (@nx/enforce-module-boundaries).

apps/dashboard (Tag: type:app): მთავარი აპლიკაცია. აქვს უფლება შემოიტანოს UI და Data-Access.

libs/shared/ui (Tag: type:ui): "Dumb" (პრეზენტაციული) კომპონენტები (ღილაკები, მოდალები, ქარდები).  აკრძალულია აქ State-ის ან სერვისების შემოტანა.

libs/shared/data-access (Tag: type:data-access):  NgRx SignalStores, სერვისები და ინტერცეპტორები.

2. State Management: რატომ NgRx SignalStore?
კლასიკური (RxJS-ზე დაფუძნებული) NgRx-ის ნაცვლად არჩეულია NgRx SignalStore, რადგან:

იდეალურად მუშაობს Zoneless Angular 19 გარემოში (zone.js ამოღებულია პერფორმანსის გასაზრდელად).

ამცირებს Boilerplate-ს (არ გვჭირდება Actions/Reducers ფაილების ხელით წერა).

authInterceptor-ში ტოკენის ამოღება ხდება სინქრონულად, ყოველგვარი subscribe() ან pipe() ოპერატორების გარეშე.

3. Functional APIs
პროექტი სრულად იყენებს თანამედროვე Angular-ის Functional API-ებს:

authInterceptor: Functional Interceptor, რომელიც რეაქტიულად ამატებს Bearer ტოკენს.

authGuard & roleGuard: იცავს როუტებს (/segments დაშვებულია მხოლოდ Admin-ებისთვის).

segmentsResolver: ფუნქციონალური რეზოლვერი გვერდის ჩატვირთვამდე მონაცემების მოსამზადებლად.


### tests
NgRx SignalStore Testing: ვტესტავთ ავტორიზაციის და ბანერების სთეითების ტრანზიციებს, წარმატებულ და წარუმატებელ ეფექტებს.
შევასრულე მხოლოდ 3 ფაილში რათა დამენახებინა  ტესტირების სქილები


#### UI
UI ბიბლიოთეკები: მესამე მხარის (Third-party) მძიმე UI ბიბლიოთეკების ნაცვლად, კრიტიკული კომპონენტები დაწერილია ნულიდან SCSS-ით shared/ui ფოლდერში, რაც გვაძლევს სრულ კონტროლს დიზაინის სისტემაზე და ამცირებს ბანდლის ზომას (Bundle size).


#### 
სამომავლო გეგმები (Future Improvements)
End-to-End (E2E) ტესტები: Cypress-ის ან Playwright-ის ინტეგრაცია.

Virtual Scrolling: @angular/cdk/scrolling-ის ინტეგრაცია Promotions სიაში, რათა აპლიკაციამ უპრობლემოდ დაარენდეროს 1000+ ჩანაწერი ეკრანზე.

PWA (Progressive Web App): Service Worker-ების დამატება აპლიკაციის ქეშირებისთვის (App Shell Offline Support).

