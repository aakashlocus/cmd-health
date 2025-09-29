const API_BASE_URL = 'https://api.callmydoctor.ae';

class ApiService {
  async sendLeadData(leadData) {
    try {
      // For development, return a mock successful response
      console.log('Mock lead data submission:', leadData);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return {
        success: true,
        message: 'Lead data submitted successfully',
        leadId: `lead_${Date.now()}`,
        data: leadData
      };
      
      // Uncomment below for real API calls
      /*
      const response = await fetch(`${API_BASE_URL}/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
      */
    } catch (error) {
      console.error('Error sending lead data:', error);
      throw error;
    }
  }

  async submitBookingForm(formData) {
    try {
      // For development, return a mock successful response
      console.log('Mock booking submission with data:', formData);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: true,
        message: 'Booking submitted successfully',
        bookingId: `booking_${Date.now()}`,
        data: formData
      };
      
      // Uncomment below for real API calls
      /*
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
      */
    } catch (error) {
      console.error('Error submitting booking:', error);
      throw error;
    }
  }

  async getDoctorProfiles() {
    try {
      const response = await fetch(`${API_BASE_URL}/doctors`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching doctor profiles:', error);
      return this.getMockDoctorProfiles();
    }
  }

  getMockDoctorProfiles() {
    return [
      {
        id: 1,
        name: 'Dr. Sarah Ahmed',
        specialization: 'Pediatrician',
        experience: '8 years',
        rating: 4.9,
        image: 'https://example.com/doctor1.jpg',
      },
      {
        id: 2,
        name: 'Dr. Mohammed Hassan',
        specialization: 'General Practitioner',
        experience: '12 years',
        rating: 4.8,
        image: 'https://example.com/doctor2.jpg',
      },
    ];
  }

  async getTestimonials() {
    try {
      const response = await fetch(`${API_BASE_URL}/testimonials`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      return this.getMockTestimonials();
    }
  }

  getMockTestimonials() {
    return [
      {
        id: 1,
        name: 'VJ',
        rating: 5,
        comment: 'Had a great experience with the healthcare professional who came home to administer the influenza vaccine. He was punctual, polite, and maintained excellent hygiene throughout the process.',
        image: 'https://example.com/patient1.jpg',
      },
      {
        id: 2,
        name: 'Francesco Lazzarotto',
        rating: 5,
        comment: 'Namita provided an excellent home blood test service. She was punctual, precise, and carried out the procedure quickly and smoothly. Very professional and respectful of my home environment.',
        image: 'https://example.com/patient2.jpg',
      },
    ];
  }
}

export default new ApiService();
