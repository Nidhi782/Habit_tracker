class ChatbotEngine {
  constructor() {
    this.intents = {
      greeting: {
        patterns: ['hi', 'hello', 'hey', 'good morning', 'good evening', 'greetings'],
        responses: [
          'Hello! Welcome to our Healthcare Service. How can I assist you today?',
          'Hi there! I\'m here to help you with booking nurses, caretakers, or compounders. What do you need?',
          'Greetings! How may I help you with your healthcare needs today?'
        ]
      },
      booking_info: {
        patterns: ['how to book', 'booking process', 'how do i book', 'book a nurse', 'book caretaker', 'book compounder', 'make a booking'],
        responses: [
          'To book a service:\n1. Select the type of service (Nurse/Caretaker/Compounder)\n2. Choose your preferred professional\n3. Select date and time\n4. Provide patient details\n5. Confirm your booking\n\nWould you like me to help you start a booking?'
        ]
      },
      service_types: {
        patterns: ['what services', 'types of services', 'available services', 'what do you offer', 'services available'],
        responses: [
          'We offer three main services:\n\n🏥 Nurses - For medical care, injections, wound dressing, and health monitoring\n\n👴 Caretakers - For elderly care, patient assistance, and daily living support\n\n💊 Compounders - For medication management, prescription assistance, and pharmacy support\n\nWhich service are you interested in?'
        ]
      },
      nurse_info: {
        patterns: ['nurse', 'nurses', 'nursing care', 'medical care', 'what do nurses do'],
        responses: [
          'Our nurses provide:\n• Medical care and monitoring\n• Injections and IV administration\n• Wound dressing and care\n• Post-operative care\n• Health assessments\n• Medication administration\n\nRates start from ₹300/hour. Would you like to see available nurses?'
        ]
      },
      caretaker_info: {
        patterns: ['caretaker', 'caretakers', 'elderly care', 'patient care', 'what do caretakers do'],
        responses: [
          'Our caretakers provide:\n• Elderly care and companionship\n• Daily living assistance\n• Mobility support\n• Meal preparation\n• Personal hygiene assistance\n• Medication reminders\n\nRates start from ₹200/hour. Would you like to see available caretakers?'
        ]
      },
      compounder_info: {
        patterns: ['compounder', 'compounders', 'pharmacy', 'medication help', 'what do compounders do'],
        responses: [
          'Our compounders provide:\n• Medication management\n• Prescription assistance\n• Medicine organization\n• Pharmacy coordination\n• Drug interaction checks\n• Dosage guidance\n\nRates start from ₹150/hour. Would you like to see available compounders?'
        ]
      },
      pricing: {
        patterns: ['price', 'cost', 'rates', 'how much', 'charges', 'fees', 'pricing'],
        responses: [
          'Our pricing structure:\n\n🏥 Nurses: ₹300-800/hour\n👴 Caretakers: ₹200-500/hour\n💊 Compounders: ₹150-400/hour\n\nPrices vary based on:\n• Experience and qualifications\n• Service duration\n• Special requirements\n• Time of service (day/night)\n\nWould you like to see specific professionals and their rates?'
        ]
      },
      availability: {
        patterns: ['available', 'availability', 'when available', 'timings', 'schedule', 'working hours'],
        responses: [
          'Our services are available:\n• 24/7 for emergency care\n• Flexible scheduling for regular care\n• Same-day bookings available\n• Long-term care arrangements\n\nYou can check real-time availability of professionals when making a booking. Would you like to check availability now?'
        ]
      },
      medicine_compare: {
        patterns: ['medicine price', 'compare medicine', 'drug price', 'cheapest medicine', 'medicine cost', 'find medicine'],
        responses: [
          'I can help you find the best prices for medicines! 💊\n\nOur medicine price comparison feature:\n• Compares prices across multiple pharmacies\n• Shows you the cheapest options\n• Checks availability\n• Displays discounts and offers\n\nSimply search for the medicine name, and I\'ll show you the best deals. What medicine are you looking for?'
        ]
      },
      payment: {
        patterns: ['payment', 'pay', 'payment method', 'how to pay', 'payment options'],
        responses: [
          'We accept multiple payment methods:\n• Credit/Debit Cards\n• UPI (Google Pay, PhonePe, Paytm)\n• Net Banking\n• Cash on Service\n\nPayment is processed securely. You can pay after confirming your booking or after service completion.'
        ]
      },
      cancellation: {
        patterns: ['cancel', 'cancellation', 'refund', 'cancel booking', 'cancellation policy'],
        responses: [
          'Cancellation Policy:\n• Free cancellation up to 4 hours before service\n• 50% refund for cancellations 2-4 hours before\n• No refund for cancellations within 2 hours\n\nTo cancel a booking, go to "My Bookings" and select the booking you wish to cancel.'
        ]
      },
      emergency: {
        patterns: ['emergency', 'urgent', 'immediate', 'asap', 'right now', 'critical'],
        responses: [
          '🚨 For medical emergencies, please call:\n• Ambulance: 108 or 102\n• Emergency Helpline: 112\n\nFor urgent healthcare service booking, we offer same-day appointments. Would you like me to show you immediately available professionals?'
        ]
      },
      contact: {
        patterns: ['contact', 'phone', 'email', 'reach you', 'customer support', 'help'],
        responses: [
          'You can reach us at:\n📞 Phone: +91-1800-XXX-XXXX\n📧 Email: support@healthcare.com\n⏰ Support Hours: 24/7\n\nOr continue chatting with me, and I\'ll help you with your queries!'
        ]
      },
      qualification: {
        patterns: ['qualified', 'qualification', 'certified', 'credentials', 'experience', 'trained'],
        responses: [
          'All our healthcare professionals are:\n✓ Fully qualified and certified\n✓ Background verified\n✓ Experienced in their field\n✓ Regularly trained and updated\n✓ Insured for your safety\n\nYou can view each professional\'s qualifications, experience, and ratings in their profile.'
        ]
      },
      thanks: {
        patterns: ['thank', 'thanks', 'thank you', 'appreciate'],
        responses: [
          'You\'re welcome! Is there anything else I can help you with?',
          'Happy to help! Feel free to ask if you have more questions.',
          'My pleasure! Let me know if you need anything else.'
        ]
      },
      goodbye: {
        patterns: ['bye', 'goodbye', 'see you', 'exit', 'quit'],
        responses: [
          'Goodbye! Take care and feel free to return if you need any healthcare services.',
          'Thank you for using our service. Have a great day!',
          'See you soon! Stay healthy!'
        ]
      }
    };
  }

  findIntent(message) {
    const lowerMessage = message.toLowerCase();
    let bestMatch = null;
    let highestScore = 0;

    for (const [intent, data] of Object.entries(this.intents)) {
      for (const pattern of data.patterns) {
        if (lowerMessage.includes(pattern)) {
          const score = pattern.length / lowerMessage.length;
          if (score > highestScore) {
            highestScore = score;
            bestMatch = intent;
          }
        }
      }
    }

    return {
      intent: bestMatch,
      confidence: highestScore
    };
  }

  getResponse(intent) {
    if (intent && this.intents[intent]) {
      const responses = this.intents[intent].responses;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    return this.getDefaultResponse();
  }

  getDefaultResponse() {
    const defaultResponses = [
      'I\'m not sure I understand. Could you please rephrase your question?',
      'I can help you with:\n• Booking nurses, caretakers, or compounders\n• Service information and pricing\n• Medicine price comparison\n• Availability and scheduling\n\nWhat would you like to know?',
      'I didn\'t quite get that. You can ask me about our services, booking process, pricing, or medicine prices.'
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  }

  processMessage(message) {
    const { intent, confidence } = this.findIntent(message);
    const response = this.getResponse(intent);
    
    return {
      response,
      intent,
      confidence,
      suggestions: this.getSuggestions(intent)
    };
  }

  getSuggestions(intent) {
    const suggestionMap = {
      greeting: ['View Services', 'Book Now', 'Compare Medicine Prices'],
      booking_info: ['Book Nurse', 'Book Caretaker', 'Book Compounder'],
      service_types: ['Nurses', 'Caretakers', 'Compounders'],
      medicine_compare: ['Search Medicine', 'View Pharmacies'],
      default: ['Our Services', 'Pricing', 'Book Now', 'Contact Us']
    };

    return suggestionMap[intent] || suggestionMap.default;
  }
}

module.exports = new ChatbotEngine();
