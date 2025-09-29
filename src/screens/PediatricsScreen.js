import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet } from 'react-native';

const PediatricsScreen = () => {
  const benefits = [
    {
      title: "24/7 Availability",
      description: "Doctors available round the clock, including weekends and holidays.",
      icon: "🕒"
    },
    {
      title: "Faster Access",
      description: "Pediatricians typically reach within 30–60 minutes, depending on location.",
      icon: "⚡"
    },
    {
      title: "Trusted DHA-Certified Doctors",
      description: "Licensed professionals with pediatric expertise.",
      icon: "🏥"
    },
    {
      title: "Comfort of Home",
      description: "No stress of travel, queues, or crowded waiting rooms.",
      icon: "🏠"
    },
    {
      title: "Comprehensive Care",
      description: "From fever & infections to routine check-ups and follow-up care.",
      icon: "👶"
    }
  ];

  const clientStories = [
    {
      name: "Sarah Ahmed",
      location: "Dubai Marina",
      story: "Had a great experience with the healthcare professional who came home to administer the influenza vaccine. He was punctual, polite, and maintained excellent hygiene throughout the process. The vaccination was quick and painless and the nurse took the time to explain everything clearly. Highly appreciate the convenience and quality of service. Would definitely recommend 10/10.",
      rating: 5,
      image: require('../assets/images/testimonial1.jpg')
    },
    {
      name: "Francesco Lazzarotto",
      location: "Jumeirah",
      story: "Namita provided an excellent home blood test service. She was punctual, precise, and carried out the procedure quickly and smoothly. Very professional and respectful of my home environment. Highly recommended.",
      rating: 5,
      image: require('../assets/images/testimonial2.jpg')
    }
  ];

  const faqs = [
    {
      question: "What services are covered through the pediatrician at home service?",
      answer: "Our pediatric home visits cover a wide range of services including routine check-ups, vaccinations, fever and infection treatment, growth monitoring, developmental assessments, and follow-up care for chronic conditions."
    },
    {
      question: "Does the pediatrician treat newborns at home?",
      answer: "Yes, our DHA-certified pediatricians are experienced in treating newborns and infants. They can provide newborn care, feeding guidance, jaundice treatment, and routine newborn examinations in the comfort of your home."
    },
    {
      question: "Can your pediatrician handle emergencies at home?",
      answer: "While our pediatrician at home in Dubai is perfect for non-emergency medical requirements, for urgent or serious situations, we recommend visiting the nearest hospital. Our expert pediatrician can assist with various health problems, but severe emergencies may necessitate immediate hospital care."
    },
    {
      question: "What should I do before the pediatrician reaches my home?",
      answer: "Please ensure your child is comfortable and ready for examination. Have their medical history and any current medications ready. Clear a small area for the doctor to examine your child and ensure good lighting in the room."
    },
    {
      question: "When soon should I schedule a pediatric home visit for ongoing care?",
      answer: "For ongoing care like routine vaccinations, growth monitoring, or follow-up visits, you can schedule in advance. For sick visits, we recommend calling as soon as symptoms appear so we can arrange a prompt visit."
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Text key={index} style={styles.star}>
        ⭐
      </Text>
    ));
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>
            Pediatrician Home Visit in Dubai – 24/7 Expert Child Care at Your Doorstep
          </Text>
          <Text style={styles.heroDescription}>
            If your child is unwell, skip the hospital waiting rooms. Call My Doctor provides licensed pediatricians at home, 24/7 across Dubai—bringing expert care, comfort, and peace of mind directly to your family.
          </Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Book a Pediatrician at Home</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Benefits Section */}
      <View style={styles.benefitsSection}>
        <Text style={styles.sectionTitle}>Why Choose Our Pediatric Home Visits?</Text>
        {benefits.map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>{benefit.icon}</Text>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>{benefit.title}</Text>
              <Text style={styles.benefitDescription}>{benefit.description}</Text>
            </View>
          </View>
        ))}
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>

      {/* Steps Section */}
      <View style={styles.stepsSection}>
        <Text style={styles.sectionTitle}>Book A Pediatrician at Home in 3 Simple Steps</Text>
        <Text style={styles.sectionDescription}>
          Avoid the waiting rooms of crowded hospitals and give your little one the luxury of being cured with the best pediatricians in Dubai at your home. Follow these three quick and easy steps to book a pediatrician's visit at home.
        </Text>

        <View style={styles.stepsContainer}>
          <View style={styles.step}>
            <View style={styles.stepIcon}>
              <Text style={styles.stepIconText}>📞</Text>
            </View>
            <Text style={styles.stepTitle}>Call Us 24/7 To Schedule A Pediatrician Home Visit</Text>
            <Text style={styles.stepDescription}>
              You can directly call or WhatsApp us anytime to book a pediatrician to visit your home at your desired time.
            </Text>
          </View>

          <View style={styles.step}>
            <View style={styles.stepIcon}>
              <Text style={styles.stepIconText}>📍</Text>
            </View>
            <Text style={styles.stepTitle}>Share Your Location & Doctor Will Reach In 30 Mins</Text>
            <Text style={styles.stepDescription}>
              Share your correct home address and contact info, and our pediatrician will reach you after 30 minutes of booking.
            </Text>
          </View>

          <View style={styles.step}>
            <View style={styles.stepIcon}>
              <Text style={styles.stepIconText}>👨‍⚕️</Text>
            </View>
            <Text style={styles.stepTitle}>Give Your Child Quality Pediatric Care</Text>
            <Text style={styles.stepDescription}>
              After the appointment confirmation, our pediatrician will arrive to provide your child with excellent medical care.
            </Text>
          </View>
        </View>
      </View>

      {/* Client Stories Section */}
      <View style={styles.clientStoriesSection}>
        <Text style={styles.sectionTitle}>Our Client's Success Stories</Text>
        <View style={styles.testimonialsContainer}>
          {clientStories.map((story, index) => (
            <View key={index} style={styles.testimonialCard}>
              <View style={styles.testimonialHeader}>
                <Image source={story.image} style={styles.clientImage} />
                <View style={styles.clientInfo}>
                  <Text style={styles.clientName}>{story.name}</Text>
                  <Text style={styles.clientLocation}>{story.location}</Text>
                  <View style={styles.ratingContainer}>
                    {renderStars(story.rating)}
                  </View>
                </View>
              </View>
              <Text style={styles.testimonialText}>"{story.story}"</Text>
            </View>
          ))}
        </View>
      </View>

      {/* FAQ Section */}
      <View style={styles.faqSection}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {faqs.map((faq, index) => (
          <View key={index} style={styles.faqItem}>
            <View style={styles.faqHeader}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqArrow}>▼</Text>
            </View>
            <Text style={styles.faqAnswer}>{faq.answer}</Text>
          </View>
        ))}
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Book A Pediatrician Home Visit in Dubai Today.</Text>
        <Text style={styles.ctaDescription}>Your child deserves the best care without the stress of hospitals.</Text>
        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  heroSection: {
    backgroundColor: '#E7FFE7',
    padding: 40,
    alignItems: 'center',
  },
  heroContent: {
    maxWidth: 800,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#028650',
    marginBottom: 20,
  },
  heroDescription: {
    fontSize: 18,
    textAlign: 'center',
    color: '#028650',
    marginBottom: 30,
    lineHeight: 28,
  },
  ctaButton: {
    backgroundColor: '#028650',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 15,
    elevation: 8,
    shadowColor: '#30B230',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.24,
    shadowRadius: 23,
  },
  ctaButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  benefitsSection: {
    backgroundColor: '#fff',
    padding: 40,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    backgroundColor: '#01437C',
    padding: 20,
    borderRadius: 15,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#f8f9fa',
    padding: 20,
    marginVertical: 10,
    borderRadius: 15,
    width: '100%',
    maxWidth: 800,
  },
  benefitIcon: {
    fontSize: 30,
    marginRight: 20,
    marginTop: 5,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#028650',
    marginBottom: 10,
  },
  benefitDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  secondaryButton: {
    backgroundColor: '#028650',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 15,
    marginTop: 20,
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  stepsSection: {
    backgroundColor: '#E7FFE7',
    padding: 40,
    alignItems: 'center',
  },
  sectionDescription: {
    fontSize: 18,
    textAlign: 'center',
    color: '#666',
    marginBottom: 40,
    maxWidth: 800,
    lineHeight: 28,
  },
  stepsContainer: {
    width: '100%',
    maxWidth: 1000,
  },
  step: {
    backgroundColor: '#fff',
    padding: 30,
    marginVertical: 15,
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  stepIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#028650',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepIconText: {
    fontSize: 30,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#028650',
    marginBottom: 15,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  clientStoriesSection: {
    backgroundColor: '#f8f9fa',
    padding: 40,
    alignItems: 'center',
  },
  testimonialsContainer: {
    width: '100%',
    maxWidth: 1000,
  },
  testimonialCard: {
    backgroundColor: '#fff',
    padding: 30,
    marginVertical: 15,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  testimonialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  clientImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 20,
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  clientLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  star: {
    fontSize: 16,
    color: '#FFD700',
    marginRight: 2,
  },
  testimonialText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 26,
    fontStyle: 'italic',
  },
  faqSection: {
    backgroundColor: '#fff',
    padding: 40,
  },
  faqItem: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    marginVertical: 10,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#028650',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  faqQuestion: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 20,
  },
  faqArrow: {
    fontSize: 16,
    color: '#028650',
  },
  faqAnswer: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  ctaSection: {
    backgroundColor: '#004984',
    padding: 40,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
  },
  ctaDescription: {
    fontSize: 18,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 30,
  },
});

export default PediatricsScreen;
