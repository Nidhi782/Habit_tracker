# Healthcare Application with Integrated Chatbot

A comprehensive MERN stack healthcare application for booking nurses, caretakers, and compounders, with an intelligent chatbot assistant and medicine price comparison feature.

## 🌟 Features

### 1. **Intelligent Chatbot Assistant**
- 24/7 AI-powered chatbot to answer patient queries
- Intent-based response system covering:
  - Booking procedures and service information
  - Pricing and availability
  - Service provider qualifications
  - Emergency assistance guidance
  - Medicine queries
- Context-aware conversations with quick reply suggestions
- Chat history tracking

### 2. **Healthcare Service Booking**
- Book qualified professionals:
  - **Nurses**: Medical care, injections, wound dressing, post-operative care
  - **Caretakers**: Elderly care, daily living assistance, companionship
  - **Compounders**: Medication management, prescription assistance
- View professional profiles with:
  - Qualifications and experience
  - Ratings and reviews
  - Hourly rates
  - Specializations
- Flexible scheduling with duration selection
- Real-time availability checking

### 3. **Medicine Price Comparison**
- Search medicines by name or generic name
- Compare prices across multiple pharmacies
- View:
  - Cheapest available price
  - Average market price
  - Maximum savings potential
  - Stock availability
  - Discounts and offers
- Detailed medicine information (manufacturer, dosage form, strength)

### 4. **User-Friendly Interface**
- Modern, responsive design
- Intuitive navigation
- Mobile-friendly layout
- Real-time updates

## 🛠️ Technology Stack

### Backend
- **Node.js** with **Express.js** - RESTful API server
- **MongoDB** with **Mongoose** - Database and ODM
- **bcryptjs** - Password hashing
- **JWT** - Authentication
- **Axios** - HTTP client
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **React Hooks** - State management
- **Axios** - API communication
- **CSS3** - Styling with custom properties

## 📁 Project Structure

```
healthcare-app/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── ServiceProvider.js   # Healthcare professional model
│   │   ├── Booking.js           # Booking model
│   │   ├── Medicine.js          # Medicine model
│   │   └── ChatMessage.js       # Chat history model
│   ├── routes/
│   │   ├── chatbot.js           # Chatbot API routes
│   │   ├── bookings.js          # Booking management routes
│   │   ├── providers.js         # Service provider routes
│   │   └── medicines.js         # Medicine comparison routes
│   ├── utils/
│   │   └── chatbotEngine.js     # Chatbot intelligence engine
│   ├── .env.example             # Environment variables template
│   ├── package.json
│   └── server.js                # Express server entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Header.js/css           # Navigation header
    │   │   ├── Hero.js/css             # Landing hero section
    │   │   ├── Services.js/css         # Services showcase
    │   │   ├── BookingForm.js/css      # Booking interface
    │   │   ├── MedicineComparison.js/css # Price comparison
    │   │   └── Chatbot.js/css          # Chatbot widget
    │   ├── App.js                      # Main app component
    │   ├── App.css                     # Global app styles
    │   ├── index.js                    # React entry point
    │   └── index.css                   # Global styles
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd healthcare-app
```

2. **Setup Backend**
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/healthcare
# JWT_SECRET=your_secret_key
# NODE_ENV=development
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install

# Create .env file (optional)
echo "REACT_APP_API_URL=http://localhost:5000" > .env
```

### Running the Application

1. **Start MongoDB**
```bash
# Make sure MongoDB is running
mongod
```

2. **Start Backend Server**
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

3. **Start Frontend Development Server**
```bash
cd frontend
npm start
# App runs on http://localhost:3000
```

## 📡 API Endpoints

### Chatbot
- `POST /api/chatbot/message` - Send message to chatbot
- `GET /api/chatbot/history/:sessionId` - Get chat history
- `DELETE /api/chatbot/session/:sessionId` - Clear chat session

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - Get all bookings (with filters)
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Service Providers
- `GET /api/providers` - Get all providers (with filters)
- `GET /api/providers/:id` - Get provider by ID
- `POST /api/providers` - Create provider (Admin)
- `PUT /api/providers/:id` - Update provider (Admin)
- `DELETE /api/providers/:id` - Delete provider (Admin)

### Medicines
- `GET /api/medicines/search?query=` - Search medicines
- `GET /api/medicines/compare/:id` - Compare prices
- `GET /api/medicines/:id` - Get medicine details
- `POST /api/medicines` - Add medicine (Admin)
- `PUT /api/medicines/:id` - Update medicine (Admin)

## 🤖 Chatbot Capabilities

The chatbot can handle queries about:

1. **Greetings & General Help**
2. **Service Information**
   - Types of services available
   - Nurse, caretaker, and compounder details
   - Qualifications and certifications
3. **Booking Process**
   - How to book services
   - Availability and scheduling
   - Cancellation policy
4. **Pricing Information**
   - Service rates
   - Payment methods
   - Refund policy
5. **Medicine Queries**
   - Price comparison feature
   - How to search medicines
6. **Emergency Assistance**
   - Emergency contact numbers
   - Urgent booking options
7. **Contact Information**
   - Customer support details
   - Operating hours

## 🎨 UI Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern Gradient Themes**: Eye-catching color schemes
- **Smooth Animations**: Enhanced user experience
- **Floating Chatbot Widget**: Always accessible help
- **Real-time Updates**: Instant feedback on actions
- **Loading States**: Clear indication of processing
- **Error Handling**: User-friendly error messages

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication (ready for implementation)
- Input validation and sanitization
- CORS configuration
- Environment variable protection
- MongoDB injection prevention

## 📝 Sample Data

To test the application, you can add sample data:

### Sample Service Provider
```javascript
{
  "name": "Sarah Johnson",
  "type": "nurse",
  "qualification": "BSc Nursing, RN",
  "experience": 5,
  "specialization": ["ICU Care", "Post-operative Care"],
  "rating": 4.8,
  "hourlyRate": 500,
  "phone": "+91-9876543210",
  "email": "sarah.j@healthcare.com",
  "availability": true
}
```

### Sample Medicine
```javascript
{
  "name": "Paracetamol 500mg",
  "genericName": "Acetaminophen",
  "manufacturer": "PharmaCorp",
  "category": "Pain Relief",
  "dosageForm": "tablet",
  "strength": "500mg",
  "prices": [
    {
      "pharmacy": "MedPlus",
      "price": 50,
      "discount": 10,
      "finalPrice": 45,
      "inStock": true
    },
    {
      "pharmacy": "Apollo Pharmacy",
      "price": 55,
      "discount": 5,
      "finalPrice": 52.25,
      "inStock": true
    }
  ]
}
```

## 🚧 Future Enhancements

- [ ] User authentication and authorization
- [ ] Payment gateway integration
- [ ] Real-time notifications
- [ ] Video consultation feature
- [ ] Prescription upload and management
- [ ] Review and rating system
- [ ] Advanced chatbot with NLP (Dialogflow/OpenAI)
- [ ] Mobile app (React Native)
- [ ] Admin dashboard
- [ ] Analytics and reporting

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👥 Support

For support, email support@healthcare.com or use the chatbot feature in the application.

## 🙏 Acknowledgments

- Icons and emojis for visual enhancement
- MongoDB for robust database solution
- React community for excellent documentation
- Express.js for powerful backend framework

---

**Built with ❤️ for better healthcare accessibility**
