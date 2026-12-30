const mongoose = require('mongoose');
const { config } = require('../config/db');
const LegalPage = require('../models/LegalPage');

const PAGES = [
  {
    slug: 'terms',
    title: 'Terms & Conditions',
    subtitle: 'Clear, transparent policies governing your Eagle Cabs rides, outstation bookings, and tour packages.',
    content: `
<p>Welcome to <strong>Eagle Cabs</strong>. By booking an outstation cab, local taxi, airport transfer, Tempo Traveller, or tour package through our website, phone, or WhatsApp dispatch desk, you agree to the following terms and conditions designed to keep every journey safe, punctual, and transparent.</p>

<h2>1. Booking &amp; Confirmation</h2>
<ul>
  <li>All reservations submitted online generate a unique <strong>Booking Reference ID</strong> (e.g., <code>EC-2026-XXXX</code>) which can be used anytime on our <strong>Track Booking</strong> page to check live approval status.</li>
  <li>A booking request is confirmed once our operations team reviews availability and assigns a verified chauffeur. You will receive chauffeur and vehicle details prior to pickup.</li>
  <li>Please ensure accurate pickup address, travel date, pickup time, passenger count, and mobile number during booking to prevent dispatch delays.</li>
</ul>

<h2>2. Kilometer &amp; Fare Calculation</h2>
<ul>
  <li><strong>One-Way &amp; Fixed Route Trips:</strong> Fares are calculated transparently based on route distance and selected vehicle category (Sedan, MPV, SUV, Tempo Traveller, or Luxury Coach).</li>
  <li><strong>Outstation Round Trips:</strong> A minimum billing average of <strong>250 km per calendar day</strong> applies unless booked under a fixed tour package. Distance is calculated from pickup to drop as quoted at confirmation.</li>
  <li><strong>Extra Hours / Kilometers:</strong> Additional distance or waiting hours beyond the agreed package will be billed at the standard per-km or per-hour rate for the chosen vehicle.</li>
</ul>

<h2>3. Tolls, State Permits &amp; Parking</h2>
<ul>
  <li>Unless a booking or tour package explicitly states <strong>“All-Inclusive”</strong>, FASTag highway tolls, inter-state border entry taxes, green tax, and airport/monument parking charges are payable at actuals by the customer.</li>
  <li>Driver bata / night allowance applies for outstation trips running between <strong>10:00 PM and 6:00 AM</strong> as disclosed in the quote.</li>
</ul>

<h2>4. Cancellation &amp; Rescheduling Policy</h2>
<ul>
  <li><strong>Free Cancellation:</strong> Permitted up to <strong>12 hours</strong> before scheduled pickup time with zero charges.</li>
  <li><strong>Late Cancellation:</strong> Cancellations made within 12 hours of pickup or after driver dispatch may attract a minimum dispatch convenience fee.</li>
  <li><strong>Rescheduling:</strong> Date or time changes are subject to vehicle availability. Reach our 24×7 support team early on call or WhatsApp for quick assistance.</li>
</ul>

<h2>5. Vehicle Safety, Luggage &amp; Conduct</h2>
<ul>
  <li>Passengers must wear seatbelts where provided and avoid carrying illegal, flammable, or hazardous items inside the vehicle.</li>
  <li>Smoking and alcohol consumption inside Eagle Cabs vehicles are strictly prohibited.</li>
  <li>Luggage capacity depends on the booked vehicle category (Sedan/MPV/SUV/Tempo Traveller). Inform us in advance if you require a roof carrier.</li>
</ul>

<h2>6. Hill Driving &amp; Air-Conditioning Policy</h2>
<p>For passenger safety and optimal engine performance on steep mountain climbs (such as Shimla, Manali, Mussoorie, Nainital, and Rishikesh routes), air-conditioning may be temporarily switched off during uphill stretches.</p>

<h2>7. Delays &amp; Force Majeure</h2>
<p>While Eagle Cabs maintains a strong on-time pickup record, we are not liable for delays caused by traffic congestion, roadblocks, weather conditions, strikes, government restrictions, or unforeseen mechanical incidents. In rare vehicle breakdown cases, our operations desk will arrange an equivalent replacement cab as quickly as possible.</p>

<h2>8. Contact &amp; Support</h2>
<p>For questions about these Terms &amp; Conditions, billing clarifications, or trip support, please contact our 24×7 support desk via our <strong>Contact Us</strong> page or email us at <a href="mailto:bookings@eaglecabs.in">bookings@eaglecabs.in</a>.</p>
    `.trim(),
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'How Eagle Cabs collects, protects, and responsibly uses your personal and trip information.',
    content: `
<p>At <strong>Eagle Cabs</strong>, your privacy and trust matter to us. This Privacy Policy explains what information we collect when you use our website or book a cab/tour package, how we use it, and the steps we take to safeguard it.</p>

<h2>1. Information We Collect</h2>
<p>When you submit a booking request, enquiry, review, or driver partner application, we may collect:</p>
<ul>
  <li><strong>Contact Details:</strong> Full name, mobile number, and email address.</li>
  <li><strong>Trip Details:</strong> Pickup location, drop destination, travel date &amp; time, passenger count, preferred vehicle, and special notes (such as flight numbers or luggage requests).</li>
  <li><strong>Driver Partner Documents:</strong> For drivers applying via <em>Drive With Us</em>, we collect applicant details along with uploaded driver and vehicle photos solely for onboarding verification.</li>
</ul>

<h2>2. How We Use Your Information</h2>
<ul>
  <li>To process, confirm, and track your cab or tour package bookings using your unique Booking ID.</li>
  <li>To coordinate pickup details and share chauffeur/vehicle assignments over phone, SMS, email, or WhatsApp.</li>
  <li>To prepare accurate fare quotes, GST-ready invoices, and customer support responses.</li>
  <li>To improve our fleet quality, route coverage, and website experience.</li>
</ul>

<h2>3. Data Sharing &amp; Confidentiality</h2>
<p><strong>We do not sell, rent, or trade your personal information to third-party marketers.</strong> Your contact and pickup details are shared only on a need-to-know basis with:</p>
<ul>
  <li>The assigned verified chauffeur and dispatch coordinator handling your trip.</li>
  <li>Legal or regulatory authorities only when strictly required by applicable Indian law.</li>
</ul>

<h2>4. Data Storage &amp; Security</h2>
<p>We use secure server infrastructure, encrypted authentication tokens for our admin panel, and restricted access controls to protect booking records, customer enquiries, and uploaded partner images against unauthorized access or misuse.</p>

<h2>5. Cookies &amp; Local Preferences</h2>
<p>Our website stores minimal local browser data (such as your recent Booking Reference IDs) so you can conveniently check your live ride status on the <strong>Track Booking</strong> page without re-entering codes every time.</p>

<h2>6. Third-Party Links (WhatsApp &amp; Maps)</h2>
<p>Our site includes optional shortcuts to WhatsApp and external map/navigation services. Clicking those links is governed by the respective platform’s privacy policy.</p>

<h2>7. Your Rights &amp; Data Requests</h2>
<p>You may request access to, correction of, or deletion of your personal contact or booking records at any time by writing to <a href="mailto:bookings@eaglecabs.in">bookings@eaglecabs.in</a> or reaching out through our <strong>Contact Us</strong> page.</p>

<h2>8. Policy Updates</h2>
<p>We may periodically update this Privacy Policy to reflect operational or legal improvements. The latest version will always be published directly on this page.</p>
    `.trim(),
  },
];

const run = async () => {
  await mongoose.connect(config.mongoUri);
  console.log('Connected to MongoDB');

  for (const page of PAGES) {
    // eslint-disable-next-line no-await-in-loop
    const saved = await LegalPage.findOneAndUpdate({ slug: page.slug }, page, {
      new: true,
      upsert: true,
      runValidators: true,
    });
    console.log(`Seeded /api/legal/${saved.slug} (${saved.title})`);
  }

  await mongoose.disconnect();
  console.log('Done seeding Legal Pages.');
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
