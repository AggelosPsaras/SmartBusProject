# Smart City Bus System

A web prototype of the onboard software for a smart tourist bus in Athens. The app has two roles: **passengers**, who use an in-seat tablet, and **drivers**, who control the vehicle and its systems from a dashboard.

> This is a front-end prototype. Vehicle data, GPS, payments and partner shops are simulated.

## Features

### Passenger
- **Tablet home screen:** welcome header with connection status and weather
- **Driver's view:** simulated live feed of the road ahead
- **GPS tour guide:** list of nearby landmarks (Parthenon, Panathenaic Stadium, National Garden) with distance and a detail view for each
- **Onboard ordering:** pick a partner coffee shop, browse the menu, customise drinks, manage a cart and pay. The order is delivered at an upcoming bus stop.

### Driver (PIN protected)
- **Driving simulation:** hold-to-press accelerator and brake with simple physics (acceleration, braking, friction, 0–120 km/h) and a live speedometer
- **Safety rules:** the bus won't move with the doors open, and the doors won't open while it's moving
- **Roof and solar panel control:** opening roof with a rain warning, and solar energy readout
- **Climate control:** cabin temperature adjustment
- **Cleaning robot:** seat-by-seat vacuum control for 12 seats, with a lost-item scenario that finds a hidden object (e.g. a wallet or passport) during cleaning

### Access control
- Role selection at launch, with a PIN screen for the driver
- Protected routes: passengers who navigate to `/driver` or `/vacuum` are redirected to the home screen

## Tech Stack

- **React 19** with hooks (`useState`, `useEffect`)
- **React Router 7** for routing and route protection
- **Vite** for development and builds
- **ESLint** for linting

## Getting Started

```bash
git clone https://github.com/AggelosPsaras/SmartBusProject.git
cd SmartBusProject
npm install
npm run dev
```

Open the local URL that Vite prints (usually `http://localhost:5173`).

**Demo access:** choose *Passenger*, or choose *Driver* and enter PIN `1234`.

### Production build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── App.jsx               # Routing, navigation and role-based access
├── Login.jsx             # Role selection and driver PIN
├── TouristDashboard.jsx  # Passenger tablet: view, tour guide, ordering entry
├── CoffeeOrder.jsx       # Multi-step ordering and checkout flow
├── DriverDashboard.jsx   # Driving simulation, doors, roof, solar, climate
├── VacuumControl.jsx     # Cleaning robot and lost-item detection
└── main.jsx              # Entry point
```

## Author

**Aggelos Psaras**, Department of Informatics, University of Piraeus  
GitHub: [@AggelosPsaras](https://github.com/AggelosPsaras)
