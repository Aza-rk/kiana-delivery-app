# Kiana Delivery App

An automated online delivery application for picking and delivering parcels across Nairobi and connecting to major courier services.

## Features

- 📍 **Smart Pickup**: Pick parcels from shops, offices, and locations
- 🚚 **Flexible Delivery**: Direct delivery or handoff to courier partners
- 📦 **Parcel Management**: Various weight categories (< 1kg, 1-2kg, 2-5kg, etc.)
- 💳 **M-Pesa Integration**: Secure mobile money transactions
- 👤 **User Authentication**: Login and signup functionality
- 📱 **Responsive Design**: Works on mobile and desktop

## Project Structure

```
kiana-delivery-app/
├── frontend/                 # Frontend (HTML, CSS, JavaScript)
│   ├── index.html           # Landing page
│   ├── signup.html          # User registration
│   ├── login.html           # User login
│   ├── dashboard.html       # User dashboard
│   ├── new-delivery.html    # Create new delivery request
│   ├── css/
│   │   └── styles.css       # Main styles
│   └── js/
│       ├── auth.js          # Authentication logic
│       ├── delivery.js      # Delivery functionality
│       └── api.js           # API communication
├── backend/                  # Backend (Node.js)
│   ├── server.js            # Express server
│   ├── package.json         # Dependencies
│   ├── .env.example         # Environment variables template
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── deliveries.js    # Delivery routes
│   │   └── users.js         # User routes
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── deliveryController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Delivery.js
│   └── middleware/
│       └── auth.js          # JWT authentication
└── docs/
    └── API.md               # API documentation
```

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (recommended)
- **Authentication**: JWT (JSON Web Tokens)
- **Payment**: M-Pesa API
- **Deployment**: Heroku/Railway/Render

## Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- M-Pesa Business Account

### Installation

1. Clone the repository
```bash
git clone https://github.com/Aza-rk/kiana-delivery-app.git
cd kiana-delivery-app
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Create `.env` file
```bash
cp .env.example .env
```

4. Start the server
```bash
npm start
```

5. Open frontend in browser
```bash
cd ../frontend
# Open index.html in your browser or use Live Server
```

## API Endpoints

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/users/:id` - Get user profile
- `POST /api/deliveries` - Create delivery request
- `GET /api/deliveries/:id` - Get delivery details
- `POST /api/payments/mpesa` - Process M-Pesa payment

## Delivery Partners

- ENA COACH
- Guardian
- Kinatwa
- Super Metro
- Easy Coach
- Mombasa Buses
- Western Bus
- Central Parcel Services (2NK, Kukena, Raha)

## Contributing

Feel free to submit issues and pull requests.

## License

MIT

## Contact

For inquiries, reach out to support@kianadelivery.com
