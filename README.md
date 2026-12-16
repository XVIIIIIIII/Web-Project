# Web Project | Rental Homes

Browse rental properties in a React Native Android app backed by Laravel and SQLite. The database seeder creates 12 sample listings.

| Screen | What you can do | Laravel endpoint |
| --- | --- | --- |
| [Property list](frontend/src/PropertiesScreen.tsx) | Browse listings, filter by property type and availability, and reset filters. | `GET /api/properties` |
| [Property details](frontend/src/DetailsScreen.tsx) | Tap a listing to load its details, then return to the filtered list. | `GET /api/properties/{id}` |

The [request hook](frontend/src/properties.ts) fetches JSON from the [Laravel routes](backend/routes/api.php). Both screens support retrying failed requests. See the [API examples](docs/api.md) for sample requests.

## Run the API

Use PHP 8.3 or newer with PDO SQLite and Composer. Run these commands from the repository root on the first launch.

```sh
cd backend
composer install
php -r "file_exists('.env') || copy('.env.example', '.env');"
php artisan key:generate
php -r "file_exists('database/database.sqlite') || touch('database/database.sqlite');"
php artisan migrate --seed
php artisan serve
```

Keep the server running. Open [the list endpoint](http://127.0.0.1:8000/api/properties) on the host computer to check the JSON response.

## Run the Android app

Use Node.js 22.11 or newer, JDK 17, Android SDK 37 and Build Tools 37.0.0. Start an Android emulator. In a second terminal at the repository root, run

```sh
cd frontend
npm ci
npm start
```

In a third terminal at the repository root, run

```sh
cd frontend
npm run android
```

The emulator reaches the host through `10.0.2.2:8000`. Change [config.ts](frontend/src/config.ts) if your API uses another address.

## Verify

- In `backend`, run `php artisan test`. The tests use an in-memory SQLite database.
- In `frontend`, run `npm test -- --runInBand` and `npx tsc --noEmit`.
- Select **Shop** and **Available**, open a property and return. The list should retain both filters.
