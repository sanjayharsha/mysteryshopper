export interface AuditQuestion {
  id: string;
  question: string;
  lookFor: string;
  red: string;
  amber: string;
  green: string;
  score: number | null;
}

export interface Section {
  id: number;
  title: string;
  questions: AuditQuestion[];
  comments: {
    bestObservation: string;
    weakestObservation: string;
    immediateAction: string;
  };
}

export interface ReportData {
  header: {
    brand: string;
    location: string;
    date: string;
    auditorName: string;
  };
  sections: Section[];
  finalComments: string;
}

export const REPORT_TEMPLATE: ReportData = {
  header: {
    brand: "",
    location: "",
    date: "",
    auditorName: "",
  },
  sections: [
    {
      id: 1,
      title: "1. Lead Response & Appointment Setting",
      questions: [
        { id: "1.1", question: "How long did it take to respond to the lead?", lookFor: "Measure response time from enquiry submission to first contact.", red: "No response within 2 hours.", amber: "Response between 15 minutes and 2 hours.", green: "Response within 15 minutes.", score: null },
        { id: "1.2", question: "Was WhatsApp communication professional?", lookFor: "Check tone, spelling, structure, and confidence.", red: "Poor, robotic, or unprofessional communication.", amber: "Acceptable but generic communication.", green: "Professional, warm, and engaging.", score: null },
        { id: "1.3", question: "Did staff introduce themselves?", lookFor: "Check if the staff member created a personal connection.", red: "No introduction.", amber: "Basic name introduction only.", green: "Professional introduction with role and support offered.", score: null },
        { id: "1.4", question: "Was an appointment attempted?", lookFor: "Did the team actively try to secure a club visit?", red: "No attempt made.", amber: "Passive suggestion only.", green: "Strong appointments close with specific time options.", score: null },
        { id: "1.5", question: "Was a reminder sent before the appointment?", lookFor: "Check if the appointment was confirmed before arrival.", red: "No reminder.", amber: "Late or basic reminder.", green: "Professional reminder with time, location, and contact details.", score: null },
        { id: "1.6", question: "We’re parking and location details explained?", lookFor: "Assess if arrival instructions were clear.", red: "No explanation.", amber: "Basic explanation.", green: "Clear guidance with location, parking, and direct contact.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 2,
      title: "2. Arrival Experience",
      questions: [
        { id: "2.1", question: "Was the location easy to find?", lookFor: "Use Google Maps, signage, and access route.", red: "Difficult to locate.", amber: "Average visibility.", green: "Easy to find with clear signage.", score: null },
        { id: "2.2", question: "Was parking convenient?", lookFor: "Assess availability, ease, and convenience.", red: "Poor or difficult parking.", amber: "Average parking experience.", green: "Easy, convenient, and stress-free parking.", score: null },
        { id: "2.3", question: "How was the reception greeting?", lookFor: "Observe acknowledgment, smile, and professionalism.", red: "Ignored or poor greeting.", amber: "Basic greeting.", green: "Warm, energetic, and welcoming.", score: null },
        { id: "2.4", question: "Was reception clean and organized?", lookFor: "Review desk, waiting area, smell, and presentation.", red: "Untidy or poor first impression.", amber: "Acceptable standard.", green: "Clean, organized, and professional.", score: null },
        { id: "2.5", question: "How long did you wait to be assisted?", lookFor: "Measure time before salesperson or staff assists you.", red: "More than 10 minutes.", amber: "3 to 10 minutes.", green: "Immediate or within 2 minutes.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 3,
      title: "3. Sales Consultation & Club Tour",
      questions: [
        { id: "3.1", question: "Did the salesperson ask about your goals?", lookFor: "Assess the quality of the needs analysis.", red: "No goal questions asked.", amber: "Basic questions only.", green: "Detailed understanding of goals and motivation.", score: null },
        { id: "3.2", question: "Did they ask about injuries or limitations?", lookFor: "Assess care, safety, and suitability of recommendations.", red: "Not asked.", amber: "Briefly asked with limited detail.", green: "Discussed professionally and linked to training options.", score: null },
        { id: "3.3", question: "Were you offered a seat or water?", lookFor: "Measure hospitality and professionalism.", red: "No hospitality offered.", amber: "Basic hospitality.", green: "Professional welcome with seat/water offered.", score: null },
        { id: "3.4", question: "Did they explain the club USP?", lookFor: "Assess value proposition and differentiation.", red: "No USP explained.", amber: "Basic explanation.", green: "Strong value presentation linked to your needs.", score: null },
        { id: "3.5", question: "Were PT and GX explained?", lookFor: "Assess whether key services were integrated into the sale.", red: "Not explained.", amber: "Briefly mentioned.", green: "Clearly explained with benefits.", score: null },
        { id: "3.6", question: "Were you introduced to trainers or staff?", lookFor: "Review staff interaction and engagement culture.", red: "No introductions.", amber: "Limited interaction.", green: "Strong introductions with relevant team members.", score: null },
        { id: "3.7", question: "Did the club feel energetic?", lookFor: "Assess atmosphere, people, music, and staff presence.", red: "Dead or flat atmosphere.", amber: "Average atmosphere.", green: "Energetic, motivating, and welcoming.", score: null },
        { id: "3.8", question: "Was the music appropriate?", lookFor: "Assess volume, energy, and suitability.", red: "Poor volume or wrong atmosphere.", amber: "Acceptable.", green: "Strong motivating atmosphere.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 4,
      title: "4. Facility Standards",
      questions: [
        { id: "4.1", question: "Was the gym floor clean?", lookFor: "Check floor, mirrors, equipment, and general tidiness.", red: "Dirty or untidy.", amber: "Average standard.", green: "Very clean and organized.", score: null },
        { id: "4.2", question: "Did the club smell clean?", lookFor: "Assess smell across reception, gym floor, and lockers.", red: "Bad smell or stale air.", amber: "Neutral or acceptable.", green: "Fresh and clean throughout.", score: null },
        { id: "4.3", question: "Was any equipment broken?", lookFor: "Check if visible equipment was out of order.", red: "Multiple broken items.", amber: "Minor issues.", green: "No visible issues.", score: null },
        { id: "4.4", question: "Were weights reracked?", lookFor: "Check member discipline and floor control.", red: "Weights left everywhere.", amber: "Some disorganization.", green: "Highly organized and controlled.", score: null },
        { id: "4.5", question: "Were locker rooms clean?", lookFor: "Assess hygiene, smell, showers, toilets, and presentation.", red: "Poor hygiene or smell.", amber: "Average standard.", green: "Clean, fresh, and well maintained.", score: null },
        { id: "4.6", question: "Was the AC comfortable?", lookFor: "Assess comfort during visit and workout.", red: "Too hot or too cold.", amber: "Acceptable.", green: "Comfortable throughout.", score: null },
        { id: "4.7", question: "Was lighting appropriate?", lookFor: "Assess brightness, mood, and safety.", red: "Poor lighting.", amber: "Average lighting.", green: "Bright, professional, and suitable.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 5,
      title: "5. Exit & Follow-Up",
      questions: [
        { id: "5.1", question: "Did staff thank you for visiting?", lookFor: "Assess professionalism at exit.", red: "No thank you or weak exit.", amber: "Basic farewell.", green: "Warm and professional farewell.", score: null },
        { id: "5.2", question: "Were next steps explained?", lookFor: "Check clarity on joining, trial, or follow up.", red: "No next steps.", amber: "Basic explanation.", green: "Clear next steps with commitment.", score: null },
        { id: "5.3", question: "Were contact details or business card provided?", lookFor: "Assess relationship-building and ease of contact.", red: "No details provided.", amber: "Limited details.", green: "Professional handover with direct contact.", score: null },
        { id: "5.4", question: "Were you invited back for a workout or GX class?", lookFor: "Assess re-engagement effort.", red: "No invitation.", amber: "Weak invitation.", green: "Strong invitation with specific option.", score: null },
        { id: "5.5", question: "How long before follow-up happened?", lookFor: "Measure CRM discipline after the visit.", red: "No follow-up.", amber: "Follow-up after 48 hours.", green: "Professional follow-up within 24 hours.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 6,
      title: "6. Member Joining Experience",
      questions: [
        { id: "6.1", question: "Was online joining suggested?", lookFor: "Assess whether convenience was offered.", red: "No online option explained.", amber: "Mentioned briefly.", green: "Easy online joining explained confidently.", score: null },
        { id: "6.2", question: "Was the joining process smooth?", lookFor: "Assess time, ease, and professionalism.", red: "Complicated or slow.", amber: "Average process.", green: "Smooth, quick, and professional.", score: null },
        { id: "6.3", question: "How long did joining take?", lookFor: "Measure total time from decision to completed sign-up.", red: "Over 20 minutes.", amber: "10 to 20 minutes.", green: "Under 10 minutes.", score: null },
        { id: "6.4", question: "Were terms and conditions explained?", lookFor: "Assess contract transparency.", red: "Not explained.", amber: "Partially explained.", green: "Fully explained in a clear way.", score: null },
        { id: "6.5", question: "Were billing terms explained clearly?", lookFor: "Assess monthly charge, payment dates, failed payments, and cancellation rules.", red: "Confusing or not explained.", amber: "Basic explanation.", green: "Very clear and transparent.", score: null },
        { id: "6.6", question: "Was app access explained?", lookFor: "Assess digital onboarding.", red: "No explanation.", amber: "Basic explanation.", green: "Full walkthrough and confidence to use it.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 7,
      title: "7. Fitness Assessment & PT Consultation",
      questions: [
        { id: "7.1", question: "Was a free fitness assessment offered?", lookFor: "Check if new member onboarding included a clear assessment offer.", red: "Not offered.", amber: "Mentioned casually.", green: "Offered confidently with clear benefits.", score: null },
        { id: "7.2", question: "Was the purpose of the assessment explained?", lookFor: "Assess whether the member understood why it matters.", red: "No explanation.", amber: "Basic explanation.", green: "Clear link to goals, results, safety, and training plan.", score: null },
        { id: "7.3", question: "Were multiple appointment times offered?", lookFor: "Assess flexibility and member convenience.", red: "Only one fixed time given.", amber: "Limited flexibility.", green: "Multiple suitable options offered.", score: null },
        { id: "7.4", question: "Were trainer options discussed?", lookFor: "Assess personalization and matching.", red: "No choice or explanation.", amber: "Limited explanation.", green: "Trainer matched to goals, availability, or preference.", score: null },
        { id: "7.5", question: "Did the trainer ask about goals, injuries, and training history?", lookFor: "Assess consultation quality and duty of care.", red: "No proper consultation.", amber: "Basic questions only.", green: "Detailed and professional consultation.", score: null },
        { id: "7.6", question: "Were measurements or assessment results explained clearly?", lookFor: "Assess education and confidence in the process.", red: "Not explained or confusing.", amber: "Basic explanation.", green: "Clear, useful, and motivating explanation.", score: null },
        { id: "7.7", question: "Did the trainer connect the assessment to a training plan?", lookFor: "Assess whether the assessment led to a practical solution.", red: "No plan linked.", amber: "Generic recommendation.", green: "Clear plan linked to member goals.", score: null },
        { id: "7.8", question: "Did the assessment feel supportive rather than pushy?", lookFor: "Assess tone and member comfort.", red: "Hard sell or uncomfortable.", amber: "Some value but sales-led.", green: "Supportive, professional, and trust building.", score: null },
        { id: "7.9", question: "Were next steps agreed after the assessment?", lookFor: "Check whether there was a clear plan after the consultation.", red: "No next steps.", amber: "Loose or unclear next steps.", green: "Clear next steps with appointment or follow-up.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 8,
      title: "8. First Week Experience",
      questions: [
        { id: "8.1", question: "Were you greeted as a new member?", lookFor: "Assess staff awareness and recognition.", red: "Ignored.", amber: "Basic greeting.", green: "Warm welcome.", score: null },
        { id: "8.2", question: "Did anybody assist you on the floor?", lookFor: "Assess member engagement and confidence.", red: "No assistance.", amber: "Minimal engagement.", green: "Active assistance.", score: null },
        { id: "8.3", question: "Did staff recognize you during your first week?", lookFor: "Measure retention culture and personal connection.", red: "No recognition.", amber: "Some recognition.", green: "Strong engagement and name use.", score: null },
        { id: "8.4", question: "Did you feel part of the club?", lookFor: "Assess community and belonging.", red: "Disconnected.", amber: "Neutral.", green: "Strong sense of belonging.", score: null },
        { id: "8.5", question: "Did the club motivate you to return?", lookFor: "Assess first-week retention psychology.", red: "No motivation.", amber: "Moderate motivation.", green: "Strong motivation to return.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 9,
      title: "9. PT Follow-Up - If PT Was Not Purchased",
      questions: [
        { id: "9.1", question: "Was there follow-up after the assessment?", lookFor: "Assess PT lead nurturing.", red: "No follow-up.", amber: "Generic follow-up.", green: "Personalized follow-up.", score: null },
        { id: "9.2", question: "Did staff continue building value?", lookFor: "Assess education and relationship building.", red: "Only sales pressure.", amber: "Some value shared.", green: "Educational and motivating.", score: null },
        { id: "9.3", question: "Were your goals referenced again?", lookFor: "Assess personalization in follow-up.", red: "No reference.", amber: "Generic mention.", green: "Personalized to your goals.", score: null },
        { id: "9.4", question: "Were you invited back for another session?", lookFor: "Assess re-engagement effort.", red: "No effort.", amber: "Weak effort.", green: "Strong invitation with clear next step.", score: null },
        { id: "9.5", question: "Did the follow-up make you reconsider PT?", lookFor: "Assess sales effectiveness without pressure.", red: "No.", amber: "Maybe.", green: "Definitely.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 10,
      title: "10. PT Experience - If PT Was Purchased",
      questions: [
        { id: "10.1", question: "Was the trainer on time?", lookFor: "Assess professionalism and respect for member time.", red: "Late.", amber: "Slightly delayed.", green: "Fully punctual.", score: null },
        { id: "10.2", question: "Did the trainer know your goals?", lookFor: "Assess preparation and personalization.", red: "No understanding.", amber: "Basic understanding.", green: "Detailed understanding.", score: null },
        { id: "10.3", question: "Did the trainer correct your technique?", lookFor: "Assess coaching quality and safety.", red: "No correction.", amber: "Some correction.", green: "Excellent coaching.", score: null },
        { id: "10.4", question: "Did the trainer motivate you?", lookFor: "Assess energy and engagement.", red: "Low energy.", amber: "Average.", green: "Highly motivating.", score: null },
        { id: "10.5", question: "Did the session feel personalized?", lookFor: "Assess program quality.", red: "Generic session.", amber: "Some personalization.", green: "Fully tailored.", score: null },
        { id: "10.6", question: "Did the trainer explain progression?", lookFor: "Assess future plan and long-term value.", red: "No plan.", amber: "Basic explanation.", green: "Clear progression roadmap.", score: null },
        { id: "10.7", question: "Did the session feel worth the investment?", lookFor: "Assess perceived value.", red: "Poor value.", amber: "Acceptable value.", green: "High value.", score: null },
        { id: "10.8", question: "Would you continue training with this trainer?", lookFor: "Assess PT retention likelihood.", red: "No.", amber: "Maybe.", green: "Definitely.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
    {
      id: 11,
      title: "11. GX Experience",
      questions: [
        { id: "11.1", question: "Was it easy to book a GX class?", lookFor: "Assess ease of booking.", red: "Difficult or confusing.", amber: "Average.", green: "Very easy.", score: null },
        { id: "11.2", question: "Was the timetable easy to understand?", lookFor: "Assess clarity and accessibility.", red: "Confusing.", amber: "Average.", green: "Very clear.", score: null },
        { id: "11.3", question: "Did you receive booking confirmation?", lookFor: "Assess operational process.", red: "No confirmation.", amber: "Delayed or unclear.", green: "Immediate confirmation.", score: null },
        { id: "11.4", question: "Was the instructor welcoming?", lookFor: "Assess first class experience.", red: "Ignored.", amber: "Basic acknowledgment.", green: "Warm welcome.", score: null },
        { id: "11.5", question: "Did the instructor engage newcomers?", lookFor: "Assess new member integration.", red: "No engagement.", amber: "Limited engagement.", green: "Strong engagement.", score: null },
        { id: "11.6", question: "Was the class energetic and organized?", lookFor: "Assess GX quality and structure.", red: "Poor structure.", amber: "Average.", green: "Highly professional.", score: null },
        { id: "11.7", question: "Would you attend another class?", lookFor: "Assess future class retention.", red: "No.", amber: "Maybe.", green: "Definitely.", score: null },
      ],
      comments: { bestObservation: "", weakestObservation: "", immediateAction: "" }
    },
  ],
  finalComments: "",
};
